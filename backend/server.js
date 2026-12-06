require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");

const auth = require("./middleware/auth");
const authRoutes = require("./routes/auth");
const galleryRoutes = require("./routes/gallery");
const contactRoutes = require("./routes/contact");
const adminRoutes = require("./routes/admin");
const eventsRoutes = require("./routes/events");
const certificatesRoutes = require("./routes/certificates");
const faqsRoutes = require("./routes/faqs");
const offersRoutes = require("./routes/offers");

// Pflicht-Variablen prüfen, damit Fehler beim Start sofort sichtbar sind
for (const key of ["MONGODB_URI", "JWT_SECRET"]) {
  if (!process.env[key]) {
    console.error(`Fehlende Umgebungsvariable: ${key}`);
    process.exit(1);
  }
}

const app = express();

// CORS: erlaubte Domains kommasepariert in CORS_ORIGINS, sonst alle (nur für Entwicklung)
const allowedOrigins = (process.env.CORS_ORIGINS || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);
app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.length === 0) return cb(null, true);
      const ok = allowedOrigins.some((allowed) =>
        allowed.startsWith("*.")
          ? origin.endsWith(allowed.slice(1))
          : origin === allowed
      );
      cb(null, ok);
    },
  })
);
app.use(express.json({ limit: "1mb" }));

// statische Datei-Serves (z.B. falls Uploads in /uploads)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// health (vor Auth, damit Render den Dienst prüfen kann)
app.get("/api/health", (req, res) => res.json({ ok: true }));

// Schutz: Admin-Bereich komplett, sonst alle schreibenden Anfragen.
// Öffentlich bleiben Lesen, Login und das Kontaktformular.
app.use("/api", (req, res, next) => {
  if (req.path.startsWith("/auth") || req.path.startsWith("/contact")) return next();
  if (req.path.startsWith("/admin") || req.method !== "GET") return auth(req, res, next);
  next();
});

// routes
app.use("/api/auth", authRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/events", eventsRoutes);
app.use("/api/certificates", certificatesRoutes);
app.use("/api/faqs", faqsRoutes);
app.use("/api/offers", offersRoutes);

const port = process.env.PORT || 4000;
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(port, () => console.log("Server läuft auf", port));
  })
  .catch((err) => {
    console.error("MongoDB-Verbindungsfehler:", err.message);
    process.exit(1);
  });
