# Sri Alakananda Townships

Two separate applications:

| Folder | What it is | Start it with |
|---|---|---|
| [`frontend/`](frontend/README.md) | The public website and admin panel — Next.js 16 (App Router) + TypeScript | `cd frontend && npm install && npm run dev` |
| `backend/` | The blog API and admin login — Express 5 + MySQL | `cd backend && npm install && npm start` |

The frontend runs on **http://localhost:5173** and the backend on
**http://localhost:5000**. Every page except the blog and the admin panel
works without the backend.

## First-time setup

```bash
# Frontend
cd frontend
npm install
# Configuration is managed in frontend/.env
npm run dev

# Backend (separate terminal)
cd backend
npm install
# backend/.env needs DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, JWT_SECRET and optionally PORT
npm start
```

## Production

```bash
cd frontend
NEXT_PUBLIC_API_URL=https://<your-api-origin> npm run build
npm start

cd backend
npm start
```

The backend only accepts browser requests from the origins in
`allowedOrigins` in `backend/server.js` — add the production website origin
there before deploying.

Full frontend documentation — rendering, data layer, environment variables,
SEO checks and deployment — is in [`frontend/README.md`](frontend/README.md).
Image editing is documented in [`IMAGE-MANAGEMENT.md`](IMAGE-MANAGEMENT.md);
outstanding client-data questions are in
[`CLIENT-DATA-VERIFICATION.md`](CLIENT-DATA-VERIFICATION.md).
