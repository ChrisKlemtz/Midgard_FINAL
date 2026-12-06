import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo/midgard_logo_main.svg";
import Icon, { WhatsAppIcon } from "./Icon";
import { studio, whatsappLink } from "../config/studio";

export default function Footer() {
  const { address, openingHours } = studio;

  return (
    <footer className="site-footer">
      <div className="section-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src={logo} alt="Midgard Tattoo" />
            <p>
              Tattoo-Studio{studio.city ? ` in ${studio.city}` : ""}. Individuelle Designs,
              ehrliche Beratung und höchste Hygienestandards.
            </p>
          </div>

          <div>
            <h3>Entdecken</h3>
            <ul>
              <li><Link to="/galerie">Galerie</Link></li>
              <li><Link to="/about">Über uns</Link></li>
              <li><Link to="/events">Events</Link></li>
              <li><Link to="/faq">Häufige Fragen</Link></li>
              <li><Link to="/certificates">Zertifikate &amp; Hygiene</Link></li>
            </ul>
          </div>

          <div>
            <h3>Kontakt</h3>
            <ul>
              <li>
                <a href={whatsappLink("Hallo, ich habe eine Frage.")} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={16} /> WhatsApp
                </a>
              </li>
              <li>
                <a href={studio.instagramUrl} target="_blank" rel="noopener noreferrer">
                  <Icon name="instagram" size={16} /> Instagram
                </a>
              </li>
              {address && (
                <li>
                  <span style={{ display: "inline-flex", gap: 8, paddingTop: 10 }}>
                    <Icon name="pin" size={16} />
                    <span>{address.street}<br />{address.zip} {address.city}</span>
                  </span>
                </li>
              )}
              {openingHours && openingHours.map((h) => (
                <li key={h.days} style={{ paddingTop: 6 }}>{h.days}: {h.time}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Midgard Tattoo</span>
          <span>
            <Link to="/impressum">Impressum</Link>
            <Link to="/certificates">Zertifikate</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
