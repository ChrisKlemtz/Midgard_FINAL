// Zentrale Studio-Angaben. Hier ändern, dann gilt es überall auf der Seite.
// Felder mit null werden auf der Seite automatisch ausgeblendet,
// bis sie ausgefüllt sind.

const WHATSAPP_NUMBER = "4917624752736";

export const studio = {
  name: "Midgard Tattoo",
  // TODO: vom Kunden bestätigen lassen (abgeleitet aus dem Instagram-Namen)
  city: "Stralsund",

  whatsappNumber: WHATSAPP_NUMBER,
  instagramUrl: "https://www.instagram.com/midgard_tattoo_stralsund/",

  // TODO: echte Adresse eintragen, z. B. { street: "…", zip: "18439", city: "Stralsund" }
  address: null,
  // TODO: z. B. [{ days: "Di – Fr", time: "11 – 19 Uhr" }, { days: "Sa", time: "nach Vereinbarung" }]
  openingHours: null,
  // TODO: nur echte Bewertungen mit Erlaubnis, z. B. { text: "…", author: "Anna K.", source: "Google" }
  reviews: [],
};

export function whatsappLink(text) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
