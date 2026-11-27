import dns from "dns";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import contactRoutes from "./routes/contactRoutes.js";

// Sila networks la Atlas (SRV) address resolve aagaadhu.
// Adhukku Google / Cloudflare DNS use pannuvom.
dns.setServers(["8.8.8.8", "1.1.1.1"]);

dotenv.config();

const app = express();

// Render proxy pinnaadi irukku, so real visitor IP edukka
app.set("trust proxy", 1);

// CLIENT_URL la comma vechi neraya URLs podalaam
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
    .split(",")
    .map((url) => url.trim());

app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }
            return callback(new Error("Not allowed by CORS"));
        },
    })
);
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Shini Mapping Solutions API is running ✅");
});

app.use("/api/contact", contactRoutes);

const PORT = process.env.PORT || 5000;

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected ✅");
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error("MongoDB connection failed ❌:", err.message);
    });