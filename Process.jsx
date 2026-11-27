import { Users, MapPin, Layers, Award } from "lucide-react";
import Reveal from "./Reveal";
import "./Process.css";

// NOTE: Idhu sample wording. Client kitta confirm pannunga.
const steps = [
    {
        icon: Users,
        title: "Requirement Discussion",
        text: "We understand your project, area and the deliverables you need.",
    },
    {
        icon: MapPin,
        title: "Survey & Data Collection",
        text: "Drone, LiDAR and ground survey as required for your site.",
    },
    {
        icon: Layers,
        title: "Processing & Mapping",
        text: "Collected data is processed into accurate maps and 3D models.",
    },
    {
        icon: Award,
        title: "Delivery & Support",
        text: "Final maps, reports and files delivered with follow-up support.",
    },
];

function Process() {
    return (
        <section id="process" className="process">
            <div className="container">
                <Reveal>
                    <div className="process-head">
                        <p className="section-label center">How We Work</p>
                        <h2>From Survey to Final Map</h2>
                        <p>A simple, clear process so you always know what happens next.</p>
                    </div>
                </Reveal>

                <div className="process-steps">
                    {steps.map(({ icon: Icon, title, text }, i) => (
                        <Reveal key={title} delay={i * 120}>
                            <div className="step">
                                <div className="step-icon">
                                    <Icon size={28} />
                                    <span className="step-no">{i + 1}</span>
                                </div>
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

export default Process;