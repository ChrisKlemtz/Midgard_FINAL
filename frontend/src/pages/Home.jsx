import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";
import Offers from "../components/Offers";
import SectionDivider from "../components/SectionDivider";
import Icon, { WhatsAppIcon } from "../components/Icon";
import { studio, whatsappLink } from "../config/studio";
import logo from "../assets/logo/midgard_single_logo_main.svg";
import heroBg from "../assets/images/faq_hero_bg.png";
import mariaPortrait from "../assets/images/team/maria_portrait_small.png";
import robertPortrait from "../assets/images/team/robert_portrait_small.png";
import "../styles/home.scss";

// Sanftes Einblenden beim Scrollen (wird bei "weniger Bewegung" automatisch abgeschaltet)
const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
const revealGroup = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const inView = { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.2 } };

const ARTISTS = [
  {
    name: "Robert",
    role: "Tattoo Artist",
    image: robertPortrait,
    focus: "Nordische Motive, Traditional, New School und Cover-ups",
    instagram: "https://www.instagram.com/midgard_tattoo_stralsund/",
  },
  {
    name: "Maria",
    role: "Tattoo Artist",
    image: mariaPortrait,
    focus: "Fine Line, Realismus, Portraits und florale Motive",
    instagram: "https://www.instagram.com/maria_post_tattoo/",
  },
];

const STYLES = [
  { name: "Fine Line", text: "Hauchdünne Linien für dezente, elegante Motive." },
  { name: "Realismus", text: "Fotorealistische Motive mit feinen Schattierungen." },
  { name: "Cover-ups", text: "Alte Tattoos kunstvoll in neue Designs verwandeln." },
  { name: "Traditional", text: "Kräftige Linien und satte Farben im Old-School-Stil." },
  { name: "New School", text: "Comic-hafte Proportionen und leuchtende Farben." },
  { name: "Geometric", text: "Präzise Formen, Linien und Symmetrie." },
  { name: "Mandala", text: "Ornamentale, symmetrische Muster mit vielen Details." },
  { name: "Portraits", text: "Lebensechte Porträts von Menschen und Tieren." },
];

const STEPS = [
  {
    icon: "chat",
    title: "Anfrage senden",
    text: "Schreib uns per WhatsApp: Motividee, Körperstelle, ungefähre Größe und gern Referenzbilder.",
  },
  {
    icon: "pen",
    title: "Kostenlose Beratung",
    text: "Wir besprechen Design, Platzierung und Aufwand und machen dir ein individuelles Angebot.",
  },
  {
    icon: "calendar",
    title: "Dein Termin",
    text: "Dein Artist zeichnet den Entwurf, ihr stimmt ihn ab und dann wird gestochen, unter höchsten Hygienestandards.",
  },
  {
    icon: "droplet",
    title: "Pflege & Nachsorge",
    text: "Du bekommst eine klare Pflegeanleitung und wir sind für Fragen während der Heilung da.",
  },
];

const TRUST = [
  { icon: "pen", title: "Individuelle Designs", text: "Jedes Motiv wird für dich entworfen." },
  { icon: "award", title: "Erfahrene Artists", text: "Über 15 Jahre kombinierte Erfahrung." },
  { icon: "shield", title: "Zertifizierte Hygiene", text: "Einwegmaterial und medizinische Standards." },
  { icon: "chat", title: "Beratung inklusive", text: "Die Erstberatung ist kostenlos." },
];

function WorkPreview() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
    axios
      .get(apiUrl + "/gallery")
      .then((res) => setImages(Array.isArray(res.data) ? res.data.slice(0, 6) : []))
      .catch(() => setImages([]));
  }, []);

  // Ohne Bilder wird der Bereich ausgeblendet statt "keine Bilder" anzuzeigen
  if (images.length < 3) return null;

  return (
    <section className="section" aria-labelledby="work-title">
      <div className="section-inner">
        <motion.div className="section-head" variants={reveal} {...inView}>
          <span className="eyebrow">Portfolio</span>
          <h2 id="work-title" className="section-title">Aktuelle Arbeiten</h2>
          <p className="section-lead">Ein Ausschnitt aus dem, was zuletzt bei uns entstanden ist.</p>
        </motion.div>

        <motion.div className="work-grid" variants={revealGroup} {...inView}>
          {images.map((img) => (
            <motion.figure key={img._id} className="work-item" variants={reveal}>
              <img src={img.url} alt={img.title || `Tattoo von ${img.artist || "Midgard Tattoo"}`} loading="lazy" />
              {img.artist && <figcaption>by {img.artist}</figcaption>}
            </motion.figure>
          ))}
        </motion.div>

        <div className="center-cta">
          <Link to="/galerie" className="link-arrow">
            Komplette Galerie ansehen <Icon name="arrowRight" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const bookingHref = whatsappLink("Hallo, ich möchte einen Termin anfragen.");

  return (
    <main className="home-page">
      {/* ---------- Hero ---------- */}
      <section className="home-hero grain" style={{ "--hero-bg": `url(${heroBg})` }}>
        <motion.div
          className="home-hero-inner"
          initial="hidden"
          animate="visible"
          variants={revealGroup}
        >
          <motion.span className="eyebrow" variants={reveal}>
            Tattoo &amp; Piercing{studio.city ? ` · ${studio.city}` : ""}
          </motion.span>
          <motion.h1 variants={reveal} className="home-hero-logo">
            <img src={logo} alt="" aria-hidden="true" />
            <span className="sr-only">
              Midgard Tattoo – Tattoo-Studio{studio.city ? ` in ${studio.city}` : ""}
            </span>
          </motion.h1>
          <motion.p className="home-hero-lead" variants={reveal}>
            Von nordischen Motiven bis Fine Line: individuelle Tattoos und Cover-ups,
            mit Zeit für deine Idee und höchsten Hygienestandards.
          </motion.p>
          <motion.div className="home-hero-actions" variants={reveal}>
            <a href={bookingHref} className="btn btn-lg" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={20} />
              Termin anfragen
            </a>
            <Link to="/galerie" className="btn btn-ghost btn-lg">
              Arbeiten ansehen
            </Link>
          </motion.div>
          <motion.ul className="home-hero-facts" variants={reveal}>
            <li><Icon name="chat" size={16} /> Kostenlose Beratung</li>
            <li><Icon name="shield" size={16} /> Zertifizierte Hygiene</li>
            <li><Icon name="pen" size={16} /> Eigene Designs</li>
          </motion.ul>
        </motion.div>
      </section>

      {/* ---------- Arbeiten (nur wenn Bilder vorhanden) ---------- */}
      <WorkPreview />

      {/* ---------- Artists ---------- */}
      <section className="section" aria-labelledby="artists-title">
        <div className="section-inner">
          <motion.div className="section-head" variants={reveal} {...inView}>
            <span className="eyebrow">Das Team</span>
            <h2 id="artists-title" className="section-title">Finde deinen Artist</h2>
            <p className="section-lead">
              Jeder Artist hat seine eigene Handschrift. Schau dir die Arbeiten an und
              frag direkt bei der Person an, deren Stil zu deiner Idee passt.
            </p>
          </motion.div>

          <motion.div className="artist-grid" variants={revealGroup} {...inView}>
            {ARTISTS.map((a) => (
              <motion.article key={a.name} className="artist-card" variants={reveal}>
                <div className="artist-photo">
                  <img src={a.image} alt={`${a.name} bei der Arbeit`} loading="lazy" />
                </div>
                <div className="artist-body">
                  <span className="artist-role">{a.role}</span>
                  <h3>{a.name}</h3>
                  <p>{a.focus}</p>
                  <div className="artist-actions">
                    <a
                      href={whatsappLink(`Hallo ${a.name}, ich habe eine Tattoo-Idee und würde gern einen Termin anfragen.`)}
                      className="btn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Bei {a.name} anfragen
                    </a>
                    <a href={a.instagram} className="btn btn-ghost" target="_blank" rel="noopener noreferrer" aria-label={`${a.name} auf Instagram`}>
                      <Icon name="instagram" size={18} />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>

          <div className="center-cta">
            <Link to="/about" className="link-arrow">
              Das ganze Team kennenlernen <Icon name="arrowRight" size={18} />
            </Link>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ---------- Leistungen ---------- */}
      <Offers />

      {/* ---------- Stilrichtungen ---------- */}
      <section className="section" aria-labelledby="styles-title">
        <div className="section-inner">
          <motion.div className="section-head" variants={reveal} {...inView}>
            <span className="eyebrow">Stilrichtungen</span>
            <h2 id="styles-title" className="section-title">Von Fine Line bis Realismus</h2>
            <p className="section-lead">
              Unsicher, welcher Stil zu deiner Idee passt? Genau dafür ist die Beratung da.
            </p>
          </motion.div>

          <motion.ul className="style-grid" variants={revealGroup} {...inView}>
            {STYLES.map((s) => (
              <motion.li key={s.name} className="style-item" variants={reveal}>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* ---------- Ablauf ---------- */}
      <section className="section section-wine grain" aria-labelledby="steps-title">
        <div className="section-inner">
          <motion.div className="section-head" variants={reveal} {...inView}>
            <span className="eyebrow">So läuft es ab</span>
            <h2 id="steps-title" className="section-title">In vier Schritten zu deinem Tattoo</h2>
          </motion.div>

          <motion.ol className="steps" variants={revealGroup} {...inView}>
            {STEPS.map((step, i) => (
              <motion.li key={step.title} className="step" variants={reveal}>
                <span className="step-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="icon-badge"><Icon name={step.icon} size={22} /></span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </motion.li>
            ))}
          </motion.ol>

          <div className="center-cta">
            <a href={bookingHref} className="btn btn-lg" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={20} />
              Jetzt Anfrage senden
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Warum Midgard ---------- */}
      <section className="section tight" aria-labelledby="trust-title">
        <div className="section-inner">
          <h2 id="trust-title" className="sr-only">Warum Midgard Tattoo</h2>
          <motion.ul className="trust-grid" variants={revealGroup} {...inView}>
            {TRUST.map((t) => (
              <motion.li key={t.title} className="trust-item" variants={reveal}>
                <span className="icon-badge"><Icon name={t.icon} size={22} /></span>
                <div>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* ---------- Bewertungen (nur wenn eingetragen) ---------- */}
      {studio.reviews.length > 0 && (
        <section className="section" aria-labelledby="reviews-title">
          <div className="section-inner">
            <div className="section-head">
              <span className="eyebrow">Stimmen</span>
              <h2 id="reviews-title" className="section-title">Was unsere Kunden sagen</h2>
            </div>
            <ul className="review-grid">
              {studio.reviews.map((r) => (
                <li key={r.author} className="review surface-card">
                  <Icon name="quote" size={22} />
                  <blockquote>{r.text}</blockquote>
                  <cite>{r.author}{r.source ? ` · ${r.source}` : ""}</cite>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ---------- Abschluss-CTA (+ Standort, wenn eingetragen) ---------- */}
      <section className="section tight" aria-labelledby="cta-title">
        <div className="section-inner">
          <motion.div
            className={`final-cta surface-card ${studio.address || studio.openingHours ? "" : "no-info"}`}
            variants={reveal}
            {...inView}
          >
            <div className="final-cta-text">
              <span className="eyebrow">Bereit?</span>
              <h2 id="cta-title" className="section-title">Erzähl uns von deiner Idee</h2>
              <p className="section-lead">
                Eine kurze Nachricht reicht. Wir melden uns und finden gemeinsam
                den passenden Artist und Termin.
              </p>
              <div className="home-hero-actions left">
                <a href={bookingHref} className="btn btn-lg" target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={20} />
                  Termin anfragen
                </a>
                <Link to="/faq" className="btn btn-ghost btn-lg">Häufige Fragen</Link>
              </div>
            </div>

            {(studio.address || studio.openingHours) && (
              <div className="final-cta-info">
                {studio.address && (
                  <p>
                    <Icon name="pin" size={18} />
                    <span>{studio.address.street}<br />{studio.address.zip} {studio.address.city}</span>
                  </p>
                )}
                {studio.openingHours && (
                  <p>
                    <Icon name="clock" size={18} />
                    <span>
                      {studio.openingHours.map((h) => (
                        <React.Fragment key={h.days}>{h.days}: {h.time}<br /></React.Fragment>
                      ))}
                    </span>
                  </p>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
