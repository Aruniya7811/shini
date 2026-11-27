import { MessageCircle } from "lucide-react";
import "./WhatsAppButton.css";

// NOTE: Idhu WhatsApp number-a nu client kitta confirm pannunga.
const NUMBER = "918056921961";
const MESSAGE = "Hello Shini Mapping Solutions, I would like to know more about your services.";

function WhatsAppButton() {
    const href = `https://wa.me/${NUMBER}?text=${encodeURIComponent(MESSAGE)}`;

    return (
        <a
            className="whatsapp"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
        >
            <span className="whatsapp-label">Chat on WhatsApp</span>
            <span className="whatsapp-icon">
                <MessageCircle size={28} />
            </span>
        </a>
    );
}

export default WhatsAppButton;