import { ArrowRight, Eye, Target, Globe, MapPin, Award } from "lucide-react";
import Reveal from "./Reveal";
import "./Identity.css";

function Identity() {
    return (
        <section id="identity" className="identity">
            <div className="container identity-inner">
                <Reveal>
                    <div className="identity-visual" aria-hidden="true">
                        <div className="visual-card">
                            <div className="grid-lines"></div>
                            <Globe className="visual-globe" size={110} />
                            <MapPin className="visual-pin" size={46} />
                        </div>
                    </div>
                </Reveal>

                <Reveal delay={120}>
                    <div className="identity-text">
                        <p className="section-label">
                            <span></span> Our Identity
                        </p>
                        <h2>Who We Are</h2>
                        <p>
                            Shini Mapping Solutions is a mapping and survey company
                            delivering GIS mapping, LiDAR, drone survey and topographic
                            &amp; 3D modeling services. We turn location data into clear,
                            accurate maps that support planning and decision-making.
                        </p>

                        <div className="founder">
                            <strong>T. Karthika M.E.</strong>
                            <span>Founder</span>
                        </div>

                        <p className="udyam">
                            <Award size={16} /> UDYAM-TN-32-0026416
                        </p>

                        <a href="#services" className="btn btn-dark">
                            Our Services <ArrowRight size={18} />
                        </a>
                    </div>
                </Reveal>

                <Reveal delay={240}>
                    <div className="identity-points">
                        <div className="point">
                            <Eye size={40} />
                            <div>
                                <h3>Our Vision</h3>
                                <p>To map a smarter future with accurate and modern survey solutions.</p>
                            </div>
                        </div>
                        <div className="point">
                            <Target size={40} />
                            <div>
                                <h3>Our Mission</h3>
                                <p>
                                    To deliver reliable, high-quality mapping services that help
                                    our clients plan with confidence.
                                </p>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

export default Identity;