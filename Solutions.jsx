import { Target, Layers, Users, Lightbulb } from "lucide-react";
import Reveal from "./Reveal";
import "./Solutions.css";

// NOTE: Idhu sample wording. Client kitta confirm pannunga.
const points = [
    {
        icon: Target,
        title: "Accurate Data",
        text: "High-precision surveys you can rely on.",
    },
    {
        icon: Layers,
        title: "Modern Technology",
        text: "Drone, LiDAR and GIS tools for every project.",
    },
    {
        icon: Users,
        title: "End-to-End Service",
        text: "From data collection to the final map.",
    },
    {
        icon: Lightbulb,
        title: "Custom Outputs",
        text: "Maps and 3D models made for your needs.",
    },
];

function Solutions() {
    return (
        <section id="solutions" className="solutions">
            <div className="container">
                <Reveal>
                    <div className="solutions-head">
                        <p className="solutions-label">WHY SHINI</p>
                        <h2>Technology + Location Intelligence</h2>
                        <p>
                            We combine modern survey technology with GIS expertise to solve
                            real-world mapping challenges.
                        </p>
                    </div>
                </Reveal>

                <div className="why-grid">
                    {points.map(({ icon: Icon, title, text }, i) => (
                        <Reveal key={title} delay={i * 110} fill>
                            <div className="why-item">
                                <Icon size={36} />
                                <h3>{title}</h3>
                                <p>{text}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Solutions;