const jwt = require("jsonwebtoken");

// Prüft das JWT aus dem Authorization-Header ("Bearer <token>").
module.exports = function auth(req, res, next) {
  const header = req.header("Authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: "Nicht angemeldet" });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    res.status(401).json({ message: "Sitzung abgelaufen, bitte neu anmelden" });
  }
};
