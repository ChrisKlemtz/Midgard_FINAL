const express = require("express");
const router = express.Router();
const fs = require("fs");
const upload = require("../middleware/upload");
const cloudinary = require("../config/cloudinary");
const ContactRequest = require("../models/ContactRequest");

// Einfaches Rate-Limit pro IP: max. 5 Anfragen pro 10 Minuten
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map();
function rateLimit(req, res, next) {
  const now = Date.now();
  const ip = req.headers["x-forwarded-for"]?.split(",")[0].trim() || req.ip;
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    return res.status(429).json({ message: "Zu viele Anfragen, bitte später erneut versuchen." });
  }
  recent.push(now);
  hits.set(ip, recent);
  next();
}

// POST /api/contact/send
// Speichert die Anfrage in der Datenbank (sichtbar im Admin-Bereich unter "Anfragen").
router.post("/send", rateLimit, upload.single("file"), async (req, res) => {
  const file = req.file;
  try {
    const name = String(req.body.name || "").trim();
    const message = String(req.body.message || "").trim();
    if (name.length < 2 || message.length < 10) {
      return res.status(400).json({ message: "Name oder Nachricht fehlt." });
    }

    let fileUrl, cloudinaryId;
    if (file) {
      const result = await cloudinary.uploader.upload(file.path, {
        folder: "midgard/anfragen",
        resource_type: "auto",
      });
      fileUrl = result.secure_url;
      cloudinaryId = result.public_id;
    }

    await ContactRequest.create({ name, message, fileUrl, cloudinaryId });
    res.json({ ok: true });
  } catch (e) {
    console.error("Kontaktanfrage fehlgeschlagen:", e);
    res.status(500).json({ message: "Anfrage konnte nicht gespeichert werden." });
  } finally {
    if (file) fs.promises.unlink(file.path).catch(() => {});
  }
});

module.exports = router;
