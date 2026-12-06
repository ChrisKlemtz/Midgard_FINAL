// Legt einen Admin an oder setzt sein Passwort neu.
// Aufruf: node createAdmin.js <benutzername> <passwort>
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("./models/Admin");

(async () => {
  const [username, password] = process.argv.slice(2);
  if (!username || !password || password.length < 10) {
    console.error("Aufruf: node createAdmin.js <benutzername> <passwort (mind. 10 Zeichen)>");
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI);
  const passwordHash = await bcrypt.hash(password, 12);
  await Admin.findOneAndUpdate(
    { username },
    { username, passwordHash },
    { upsert: true, new: true }
  );
  console.log(`Admin "${username}" gespeichert.`);
  await mongoose.disconnect();
})().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
