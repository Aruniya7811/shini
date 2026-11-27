import { useState } from "react";
import { Phone, Mail, MapPin, Building2, Send } from "lucide-react";
import Reveal from "./Reveal";
import "./Contact.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const details = [
    {
        icon: Phone,
        label: "Phone",
        value: "+91 80569 21961",
        href: "tel:+918056921961",
    },
    {
        icon: Mail,
        label: "Email",
        value: "info@shinimappingsolutions.in",
        href: "mailto:info@shinimappingsolutions.in",
    },
    {
        icon: MapPin,
        label: "Office Address",
        value: "Shanthi Complex, Madurai Main Rd, Krishnan Koil, Tamil Nadu 626126",
    },
    {
        icon: Building2,
        label: "Registered Address",
        value: "5/548A, 6th Street, Transport Nagar, Kunnur, Krishnan Koil - 626138",
    },
];

function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });
    const [loading, setLoading] = useState(false);
    const [shake, setShake] = useState(false);
    const [status, setStatus] = useState({ type: "", text: "" });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // Fields thappaa irundha form kulungum
    const handleSendClick = (e) => {
        if (!e.currentTarget.form.checkValidity()) {
            setShake(true);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: "", text: "" });

        try {
            const res = await fetch(`${API_URL}/api/contact`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            const data = await res.json();

            if (res.ok && data.success) {
                setStatus({ type: "success", text: data.message });
                setForm({ name: "", email: "", phone: "", message: "" });
            } else {
                setStatus({
                    type: "error",
                    text: data.message || "Something went wrong. Please try again.",
                });
                setShake(true);
            }
        } catch (error) {
            setStatus({
                type: "error",
                text: "Could not connect to the server. Please try again later.",
            });
            setShake(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="contact" className="contact">
            <div className="container contact-inner">
                <Reveal>
                    <div className="contact-info">
                        <p className="section-label">
                            <span></span> Connect With Us
                        </p>
                        <h2>Ready to Map a Smarter Future?</h2>
                        <p className="contact-desc">
                            Tell us about your project and we will get back to you soon.
                        </p>

                        <div className="contact-list">
                            {details.map(({ icon: Icon, label, value, href }) => (
                                <div className="contact-item" key={label}>
                                    <span className="contact-icon">
                                        <Icon size={22} />
                                    </span>
                                    <div>
                                        <small>{label}</small>
                                        {href ? <a href={href}>{value}</a> : <p>{value}</p>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Reveal>

                <Reveal delay={150}>
                    <form
                        className={`contact-form ${shake ? "shake" : ""}`}
                        onSubmit={handleSubmit}
                        onAnimationEnd={() => setShake(false)}
                    >
                        <h3>Get in Touch</h3>

                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            value={form.phone}
                            onChange={handleChange}
                        />
                        <textarea
                            name="message"
                            rows="5"
                            placeholder="How can we help you?"
                            value={form.message}
                            onChange={handleChange}
                            required
                        ></textarea>

                        <button
                            type="submit"
                            className="btn btn-dark"
                            disabled={loading}
                            onClick={handleSendClick}
                            style={loading ? { opacity: 0.6, cursor: "not-allowed" } : undefined}
                        >
                            {loading ? "Sending..." : "Send Message"} <Send size={18} />
                        </button>

                        {status.text && (
                            <p
                                className="form-success"
                                style={
                                    status.type === "error"
                                        ? { background: "#fdecea", color: "#b3261e" }
                                        : undefined
                                }
                            >
                                {status.text}
                            </p>
                        )}
                    </form>
                </Reveal>
            </div>
        </section>
    );
}

export default Contact;