import logo from "../assets/images/logo.jpg";
import "./Footer.css";

const quickLinks = [
    { id: "discover", label: "Discover" },
    { id: "identity", label: "Our Identity" },
    { id: "services", label: "What We Do" },
    { id: "solutions", label: "Why Shini" },
    { id: "contact", label: "Connect With Us" },
];

function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-inner">
                <div className="footer-brand">
                    <span className="footer-logo">
                        <img src={logo} alt="Shini Mapping Solutions logo" />
                    </span>
                    <div>
                        <strong>Shini</strong>
                        <small>Mapping Solutions</small>
                        <em>Mapping a Smarter Future</em>
                    </div>
                </div>

                <div className="footer-links">
                    <h4>Quick Links</h4>
                    <ul>
                        {quickLinks.map(({ id, label }) => (
                            <li key={id}>
                                <a href={`#${id}`}>{label}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="footer-contact">
                    <h4>Contact</h4>
                    <p>
                        <a href="tel:+918056921961">+91 80569 21961</a>
                    </p>
                    <p>
                        <a href="mailto:info@shinimappingsolutions.in">
                            info@shinimappingsolutions.in
                        </a>
                    </p>
                </div>
            </div>

            <div className="footer-bottom">
                <p>
                    © 2026 Shini Mapping Solutions. All Rights Reserved. &nbsp;|&nbsp;
                    UDYAM-TN-32-0026416
                </p>
            </div>
        </footer>
    );
}

export default Footer;