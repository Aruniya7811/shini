import gisImg from "../assets/images/gis-mapping.jpg";
import lidarImg from "../assets/images/lidar.jpg";
import droneImg from "../assets/images/drone-survey.jpg";
import topoImg from "../assets/images/topographic-3d.jpg";
import Reveal from "./Reveal";
import "./Services.css";

// NOTE: Descriptions sample wording dhaan. Client kitta confirm pannunga.
const services = [
    {
        image: gisImg,
        title: "GIS Mapping",
        text: "Digital maps and spatial analysis that turn location data into clear, usable insights.",
    },
    {
        image: lidarImg,
        title: "LiDAR",
        text: "High-density laser scanning for precise terrain and structure measurements.",
    },
    {
        image: droneImg,
        title: "Drone Survey",
        text: "Aerial surveys and imagery for fast, accurate mapping of large areas.",
    },
    {
        image: topoImg,
        title: "Topographic & 3D Modeling",
        text: "Detailed terrain mapping and 3D models for planning and design.",
    },
];

function Services() {
    return (
        <section id="services" className="services">
            <div className="container">
                <Reveal>
                    <div className="services-head">
                        <p className="section-label center">What We Do</p>
                        <h2>Our Services</h2>
                    </div>
                </Reveal>

                <div className="services-grid">
                    {services.map(({ image, title, text }, i) => (
                        <Reveal key={title} delay={i * 110} fill>
                            <div className="service-card">
                                <div className="service-img">
                                    <img src={image} alt={title} />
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

export default Services;