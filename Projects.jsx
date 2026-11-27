import { ArrowRight, Building2, Sprout, Leaf, Route } from "lucide-react";
import "./Projects.css";

const projects = [
    { icon: Building2, title: "Urban Planning GIS", cls: "p1" },
    { icon: Sprout, title: "Land Resource Mapping", cls: "p2" },
    { icon: Leaf, title: "Environmental Monitoring", cls: "p3" },
    { icon: Route, title: "Infrastructure Planning", cls: "p4" },
];

function Projects() {
    return (
        <section id="projects" className="projects">
            <div className="container">
                <div className="projects-head">
                    <div>
                        <p className="section-label">
                            <span></span> OUR FOOTPRINTS
                        </p>
                        <h2>Featured Projects</h2>
                    </div>
                    <a href="#contact" className="btn btn-ghost">
                        View All Projects <ArrowRight size={16} />
                    </a>
                </div>

                <div className="projects-grid">
                    {projects.map(({ icon: Icon, title, cls }) => (
                        <div className={`project-card ${cls}`} key={title}>
                            <Icon className="bg-icon" size={120} />
                            <div className="project-title">
                                <Icon size={26} />
                                <span>{title}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;