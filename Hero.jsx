import { ArrowRight, Mail, Globe, Target, Layers, Lightbulb } from "lucide-react";
import logo from "../assets/images/logo.jpg";
import ContourBg from "./ContourBg";
import "./Hero.css";

const features = [
    { icon: Globe, text: "Data-Driven Planning" },
    { icon: Target, text: "Accurate & Reliable" },
    { icon: Layers, text: "Drone & LiDAR Survey" },
    { icon: Lightbulb, text: "Customized Solutions" },
];

function Hero() {
    return (
        <>
            <section id="discover" className="hero">
                <ContourBg />

                <div className="container hero-inner">
                    <div className="hero-text">
                        <p className="hero-tags">
                            GIS <span>|</span> LIDAR <span>|</span> DRONE SURVEY <span>|</span> 3D MODELING
                        </p>
                        <h1>
                            Mapping a <em>Smarter Future</em>
                        </h1>
                        <p className="hero-desc">
                            Shini Mapping Solutions delivers GIS mapping, LiDAR, drone survey
                            and topographic &amp; 3D modeling services for accurate planning
                            and better decisions.
                        </p>
                        <div className="hero-buttons">
                            <a href="#services" className="btn btn-primary">
                                Our Services <ArrowRight size={18} />
                            </a>
                            <a href="#contact" className="btn btn-outline">
                                Get in Touch <Mail size={18} />
                            </a>
                        </div>
                    </div>

                    <div className="hero-visual">
                        <div className="logo-card">
                            <img src={logo} alt="Shini Mapping Solutions emblem" />
                        </div>
                    </div>
                </div>
            </section>

            <div className="container features-wrap">
                <div className="features">
                    {features.map(({ icon: Icon, text }) => (
                        <div className="feature" key={text}>
                            <Icon size={30} />
                            <span>{text}</span>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export default Hero;