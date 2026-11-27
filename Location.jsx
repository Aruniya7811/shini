import { MapPin, Building2, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import "./Location.css";

const OFFICE = "Shanthi Complex, Madurai Main Rd, Krishnan Koil, Tamil Nadu 626126";
const REGISTERED = "5/548A, 6th Street, Transport Nagar, Kunnur, Krishnan Koil - 626138";

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(OFFICE)}&output=embed`;
const directions = (place) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place)}`;

function Location() {
  return (
    <section id="location" className="location">
      <div className="container location-inner">
        <Reveal>
          <div className="location-info">
            <p className="section-label">
              <span></span> Find Us
            </p>
            <h2>Visit Our Office</h2>

            <div className="place">
              <span className="place-icon">
                <MapPin size={22} />
              </span>
              <div>
                <h3>Office Address</h3>
                <p>{OFFICE}</p>
                <a
                  className="btn btn-dark"
                  href={directions(OFFICE)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions <ArrowRight size={16} />
                </a>
              </div>
            </div>

            <div className="place">
              <span className="place-icon">
                <Building2 size={22} />
              </span>
              <div>
                <h3>Registered Address</h3>
                <p>{REGISTERED}</p>
                <a
                  className="place-link"
                  href={directions(REGISTERED)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="map-wrap">
            <iframe
              title="Shini Mapping Solutions office location"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Location;