import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo/midgard_logo_main.svg";
import { WhatsAppIcon } from "./Icon";
import { whatsappLink } from "../config/studio";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/galerie", label: "Galerie" },
  { to: "/about", label: "Über uns" },
  { to: "/events", label: "Events" },
  { to: "/faq", label: "FAQ" },
  { to: "/certificates", label: "Zertifikate" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Schließe Mobile-Menü bei Route-Wechsel
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  // Verhindere Seiten-Scroll wenn Mobile-Menü offen ist
  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      root.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Menü mit Escape schließen
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMobileMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileMenuOpen]);

  const isActive = (to) => location.pathname === to;
  const bookingHref = whatsappLink("Hallo, ich möchte einen Termin anfragen.");

  return (
    <header className={`header ${mobileMenuOpen ? "menu-open" : ""}`}>
      <div className="logo">
        <Link to="/" aria-label="Midgard Tattoo – Startseite">
          <img src={logo} alt="Midgard Tattoo" />
        </Link>
      </div>

      {/* Desktop Navigation */}
      <nav className="desktop-nav" aria-label="Hauptnavigation">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`nav-link ${isActive(item.to) ? "active" : ""}`}
            aria-current={isActive(item.to) ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
        <a href={bookingHref} className="btn" target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={18} />
          Termin anfragen
        </a>
      </nav>

      {/* Hamburger Button */}
      <button
        className={`hamburger ${mobileMenuOpen ? "open" : ""}`}
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label={mobileMenuOpen ? "Menü schließen" : "Menü öffnen"}
        aria-expanded={mobileMenuOpen}
        aria-controls="mobile-nav"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Mobile Navigation */}
      <nav
        id="mobile-nav"
        className={`mobile-nav ${mobileMenuOpen ? "open" : ""}`}
        aria-label="Mobile Navigation"
        inert={!mobileMenuOpen}
      >
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={isActive(item.to) ? "active" : ""}
            aria-current={isActive(item.to) ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
        <a
          href={bookingHref}
          className="btn"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMobileMenuOpen(false)}
        >
          <WhatsAppIcon size={18} />
          Termin anfragen
        </a>
      </nav>

      {/* Overlay */}
      {mobileMenuOpen && (
        <div
          className="mobile-nav-overlay"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </header>
  );
}
