import { useEffect, useState } from "react";
import { Home, Users, Layers, Lightbulb, Mail, Menu, X } from "lucide-react";
import logo from "../assets/images/logo.jpg";
import "./Navbar.css";

const links = [
    { id: "discover", label: "Discover", icon: Home },
    { id: "identity", label: "Our Identity", icon: Users },
    { id: "services", label: "What We Do", icon: Layers },
    { id: "solutions", label: "Why Shini", icon: Lightbulb },
    { id: "contact", label: "Connect With Us", icon: Mail },
];

function Navbar() {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState("discover");
    const [scrolled, setScrolled] = useState(false);

    // Scroll panna navbar chinnadhaagi shadow varum
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 30);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const handleClick = (id) => {
        setActive(id);
        setOpen(false);
    };

    return (
        <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
            <div className="container nav-inner">
                <a href="#discover" className="logo" onClick={() => handleClick("discover")}>
                    <span className="logo-img-wrap">
                        <img src={logo} alt="Shini Mapping Solutions logo" />
                    </span>
                    <span className="logo-text">
                        <strong>Shini</strong>
                        <small>Mapping Solutions</small>
                    </span>
                </a>

                <nav className={`nav-links ${open ? "open" : ""}`}>
                    {links.map(({ id, label, icon: Icon }) => (
                        <a
                            key={id}
                            href={`#${id}`}
                            className={active === id ? "active" : ""}
                            onClick={() => handleClick(id)}
                        >
                            <Icon size={17} />
                            {label}
                        </a>
                    ))}
                </nav>

                <button
                    className="menu-btn"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
                >
                    {open ? <X size={26} /> : <Menu size={26} />}
                </button>
            </div>
        </header>
    );
}

export default Navbar;