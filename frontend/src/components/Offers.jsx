import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import Icon from "./Icon";
import { whatsappLink } from "../config/studio";
import "../styles/offers.scss";

// Symbol passend zur Kategorie (ersetzt die früheren Emojis)
function iconForOffer(offer) {
  const text = `${offer.category || ""} ${offer.title || ""}`.toLowerCase();
  if (text.includes("piercing")) return "gem";
  if (text.includes("beratung")) return "chat";
  if (text.includes("cover")) return "refresh";
  if (text.includes("fine")) return "feather";
  if (text.includes("flash")) return "bolt";
  return "pen";
}

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
const inView = { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.15 } };

export default function Offers() {
  const [offers, setOffers] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Alle");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 1024 : false
  );

  useEffect(() => {
    loadOffers();

    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 1024);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Reset slide when category changes
  useEffect(() => {
    setCurrentSlide(0);
  }, [selectedCategory]);

  async function loadOffers() {
    try {
      const res = await axios.get(import.meta.env.VITE_API_URL + "/offers");
      setOffers(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Fehler beim Laden der Angebote:", error);
    }
  }

  const categories = [
    "Alle",
    ...new Set(offers.map((o) => o.category).filter(Boolean)),
  ];
  const filteredOffers =
    selectedCategory === "Alle"
      ? offers.filter((o) => o.active)
      : offers.filter((o) => o.category === selectedCategory && o.active);

  // Fallback-Angebote falls keine aus der DB geladen wurden
  const defaultOffers = [
    {
      _id: "1",
      title: "Custom Tattoo",
      description:
        "Dein individuelles Design, maßgeschneidert nach deinen Wünschen. Von der ersten Skizze bis zum fertigen Kunstwerk.",
      category: "Tattoo",
    },
    {
      _id: "2",
      title: "Cover-up",
      description:
        "Verwandle alte oder ungeliebte Tattoos in neue Meisterwerke. Unsere Spezialität!",
      category: "Cover-up",
    },
    {
      _id: "3",
      title: "Fine Line Tattoo",
      description:
        "Filigrane, minimalistische Designs mit höchster Präzision gestochen.",
      category: "Tattoo",
    },
    {
      _id: "5",
      title: "Flash Tattoos",
      description:
        "Vorgezeichnete Designs zu speziellen Preisen. Perfekt für spontane Entscheidungen!",
      category: "Tattoo",
    },
    {
      _id: "4",
      title: "Beratungsgespräch",
      description:
        "Kostenlose Erstberatung für dein Tattoo-Projekt. Wir besprechen Design, Platzierung und alle Details.",
      category: "Beratung",
    },
    {
      _id: "6",
      title: "Piercing Service",
      description:
        "Professionelles Piercing auf Anfrage mit höchsten Hygienestandards.",
      category: "Piercing",
    },
  ];

  const displayOffers =
    filteredOffers.length > 0 ? filteredOffers : defaultOffers;

  // currentSlide ist eine fortlaufende Position (kann beliebig groß/negativ werden).
  // So weiß jede Karte immer, ob sie links oder rechts liegt, und das Karussell
  // dreht sich ohne Rücksprung stets in die geklickte Richtung.
  const nextSlide = () => setCurrentSlide((prev) => prev + 1);
  const prevSlide = () => setCurrentSlide((prev) => prev - 1);

  const offerAt = (pos) => {
    const n = displayOffers.length;
    return displayOffers[((pos % n) + n) % n];
  };

  // Wischgesten auf dem Handy
  const touchStartX = useRef(null);
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (dx < -50) nextSlide();
    else if (dx > 50) prevSlide();
  };

  // Karten von Position -2 bis +2 rendern; ±2 sind unsichtbar und dienen als
  // "Warteposition", damit neue Karten von außen hereingleiten.
  const SIDE_OFFSET = 180;
  const slotStyle = (offset) => {
    const abs = Math.abs(offset);
    return {
      opacity: abs === 0 ? 1 : abs === 1 ? 0.3 : 0,
      scale: abs === 0 ? 1 : 0.75,
      x: "-50%",
      y: "-50%",
      translateX: offset * SIDE_OFFSET,
      zIndex: 5 - abs * 2,
    };
  };
  const visibleRange = displayOffers.length > 1 ? [-2, -1, 0, 1, 2] : [0];

  const renderOfferCard = (offer, interactive = true) => (
    <article className="offer-card">
      {offer.imageUrl ? (
        <img className="offer-image" src={offer.imageUrl} alt={offer.title} loading="lazy" />
      ) : (
        <span className="icon-badge offer-icon">
          <Icon name={iconForOffer(offer)} size={24} />
        </span>
      )}

      {offer.category && <span className="offer-category">{offer.category}</span>}
      <h3>{offer.title}</h3>
      <p>{offer.description}</p>

      <a
        className="btn btn-ghost offer-cta"
        href={whatsappLink(`Hallo, ich interessiere mich für: ${offer.title}`)}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={interactive ? undefined : -1}
      >
        Anfragen
        <Icon name="arrowRight" size={16} />
      </a>
    </article>
  );

  return (
    <section className="section offers-section" aria-labelledby="offers-title">
      <div className="section-inner">
        <motion.div className="section-head" variants={reveal} {...inView}>
          <span className="eyebrow">Leistungen</span>
          <h2 id="offers-title" className="section-title">Was wir für dich machen</h2>
          <p className="section-lead">
            Von individuellen Custom-Designs bis zu professionellen Cover-ups:
            Tattoo- und Piercing-Services aus einer Hand.
          </p>
        </motion.div>

        {/* Kategorie-Filter */}
        {categories.length > 1 && (
          <div className="offer-filter" role="group" aria-label="Leistungen filtern">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`chip ${selectedCategory === cat ? "active" : ""}`}
                aria-pressed={selectedCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Desktop: Raster */}
        {!isMobile && (
          <div className="offer-grid">
            {displayOffers.map((offer, i) => (
              <motion.div
                key={offer._id}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: (i % 3) * 0.06 }}
              >
                {renderOfferCard(offer)}
              </motion.div>
            ))}
          </div>
        )}

        {/* Handy/Tablet: Karussell */}
        {isMobile && displayOffers.length > 0 && (
          <div className="offers-carousel-stack">
            <div
              className="carousel-stack-container"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {visibleRange.map((offset) => {
                const pos = currentSlide + offset;
                return (
                  <motion.div
                    // Der Schlüssel ist die feste Position im Karussell:
                    // dieselbe Karte bleibt erhalten und gleitet nur weiter.
                    key={pos}
                    className={`carousel-card ${
                      offset === 0 ? "carousel-card-current" : "carousel-card-prev"
                    }`}
                    initial={false}
                    animate={slotStyle(offset)}
                    transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
                    aria-hidden={offset !== 0}
                  >
                    {renderOfferCard(offerAt(pos), offset === 0)}
                  </motion.div>
                );
              })}
            </div>

            {displayOffers.length > 1 && (
              <>
                <button
                  type="button"
                  className="carousel-btn carousel-btn-prev"
                  onClick={prevSlide}
                  aria-label="Vorherige Leistung"
                >
                  <Icon name="arrowRight" size={20} style={{ transform: "rotate(180deg)" }} />
                </button>
                <button
                  type="button"
                  className="carousel-btn carousel-btn-next"
                  onClick={nextSlide}
                  aria-label="Nächste Leistung"
                >
                  <Icon name="arrowRight" size={20} />
                </button>
              </>
            )}
          </div>
        )}

        {/* Hinweis zu Beratung & Preisen */}
        <motion.aside className="offer-note" variants={reveal} {...inView}>
          <span className="icon-badge"><Icon name="chat" size={22} /></span>
          <div>
            <h3>Beratung &amp; Preise</h3>
            <p>
              Jedes Tattoo ist einzigartig. Deshalb bekommst du nach einem kostenlosen
              Beratungsgespräch ein individuelles Angebot. Der Preis richtet sich nach
              Größe, Komplexität und Zeitaufwand deines Projekts.
            </p>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
