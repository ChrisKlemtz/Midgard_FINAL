# Midgard – Betrieb und Deployment

| Teil | Technik | Hosting |
|---|---|---|
| `frontend/` | React + Vite | Vercel |
| `backend/` | Express + MongoDB | Render (Blueprint: `render.yaml`) |
| Bilder | Cloudinary | – |
| Datenbank | MongoDB Atlas | – |

## Lokal starten

```bash
# Backend: backend/.env nach Vorlage .env.example anlegen
cd backend && npm install && npm run dev

# Frontend: frontend/.env.local mit VITE_API_URL=http://localhost:4000/api
cd frontend && npm install && npm run dev
```

Admin anlegen oder Passwort neu setzen:

```bash
cd backend && node createAdmin.js <benutzername> <passwort>
```

## Backend auf Render

1. Render → **New → Blueprint** → Repo `Midgard_FINAL` wählen.
2. Abgefragte Werte eintragen:
   - `MONGODB_URI` – Verbindungs-String aus MongoDB Atlas
   - `CORS_ORIGINS` – Frontend-Domain(s), z. B. `https://midgard.vercel.app,*.vercel.app`
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
   - `JWT_SECRET` erzeugt Render automatisch.
3. Nach dem Deploy prüfen: `https://<dienst>.onrender.com/api/health` → `{"ok":true}`
4. In MongoDB Atlas unter **Network Access** `0.0.0.0/0` erlauben (Render hat keine feste IP im Free-Plan).

Hinweis Free-Plan: Der Dienst schläft nach 15 Minuten ohne Aufruf ein. Der erste Aufruf danach dauert bis zu einer Minute.

## Frontend auf Vercel

1. Vercel → **Add New → Project** → Repo `Midgard_FINAL` importieren.
2. **Root Directory:** `frontend` (Framework wird als Vite erkannt).
3. **Environment Variable:** `VITE_API_URL` = `https://<dienst>.onrender.com/api`
4. Deploy. Die `vercel.json` leitet alle Pfade auf `index.html` um (für `/admin`, `/galerie` usw.).

## Admin-Bereich

`/admin` → Login mit dem per `createAdmin.js` angelegten Konto. Unter **Anfragen** landen alle Nachrichten aus dem Kontaktformular.
