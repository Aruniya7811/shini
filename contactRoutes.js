import express from "express";
import Contact from "../models/Contact.js";
import { sendEnquiryEmails } from "../utils/mailer.js";

const router = express.Router();

// Simple rate limit: oru IP ku 15 minutes la max 5 messages
const WINDOW_MS = 15 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map();

setInterval(() => {
    const now = Date.now();
    for (const [ip, times] of hits) {
        const recent = times.filter((t) => now - t < WINDOW_MS);
        if (recent.length === 0) hits.delete(ip);
        else hits.set(ip, recent);
    }
}, WINDOW_MS).unref();

function rateLimit(req, res, next) {
    const ip = req.ip;
    const now = Date.now();
    const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);

    if (recent.length >= MAX_HITS) {
        return res.status(429).json({
            success: false,
            message: "Too many messages. Please try again after some time.",
        });
    }

    recent.push(now);
    hits.set(ip, recent);
    next();
}

// POST /api/contact  -> form message save pannum + email anuppum
router.post("/", rateLimit, async (req, res) => {
    try {
        const { name, email, phone, message } = req.body;

        if (!name || !email || !message) {
            return res
                .status(400)
                .json({ success: false, message: "Name, email and message are required." });
        }

        const emailOk = /^\S+@\S+\.\S+$/.test(email);
        if (!emailOk) {
            return res
                .status(400)
                .json({ success: false, message: "Please enter a valid email." });
        }

        const saved = await Contact.create({ name, email, phone, message });

        // Email fail aanaalum form success dhaan (database la save aagiduchu)
        sendEnquiryEmails(saved).catch((err) =>
            console.error("Email send error:", err.message)
        );

        res
            .status(201)
            .json({ success: true, message: "Thank you! We have received your message." });
    } catch (error) {
        console.error("Contact save error:", error.message);
        res
            .status(500)
            .json({ success: false, message: "Something went wrong. Please try again." });
    }
});

export default router;