# Sri Alakananda Townships — Website

See [Township tour](TOUR.md) for the 3D pilot, setup, asset inventory and browser checks.

Public marketing website for **Sri Alakananda Townships Pvt. Ltd.**, a
residential plotted-layout developer operating across Visakhapatnam,
Vizianagaram and Anakapalli districts in Andhra Pradesh.

The site publishes the company's approved layouts — each with its layout
permission (L.P.) number, total extent, plot count, survey schedule and
amenities — alongside a property-guide article section, district
location pages and a blog managed from an admin panel.

> **Data integrity rule.** Every project figure on this site was verified
> field by field against the company's official project pages. Nothing is
> inferred, rounded or filled in to make a page look complete. Where a
> figure is not published by the source, the field is omitted and the UI
> hides that block. Unresolved discrepancies are recorded in
> `CLIENT-DATA-VERIFICATION.md` at the repository root and must not be
> settled in code.

---

## Stack

| | |
|---|---|
| Framework | Next.js 16.3 (App Router), React 19.2 |
| Language | TypeScript 5.9, `strict` mode |
| Styling | Tailwind CSS 3.4 + PostCSS + Autoprefixer |
| Fonts | Playfair Display + Inter, self-hosted by `next/font` |
| Images | `next/image` for project photography; see `next.config.ts` |
| Icons | lucide-react, react-icons |
| Blog editor | Tiptap 3 |
| Linting | ESLint 9 with `eslint-config-next` (core-web-vitals + typescript) |
| Backend | The separate Express + MySQL API in `../backend` (blogs, admin login) |
| Deployment | A Node.js server: `npm run build` then `npm start` |

Enquiry forms are handed to WhatsApp with a `mailto:` fallback — they do
not go through the backend. The backend serves the blog and the admin
login only.

This app was migrated from a Vite + React Router SPA in October 2026.
URLs, page content, styling and behaviour are unchanged; what changed is
that every page is now rendered on the server.

---

## Getting started

```bash
cd frontend
npm install
# Configuration is managed in frontend/.env
npm run dev                       # http://localhost:5173
```

The blog pages and the admin panel need the backend running as well:

```bash
cd backend
npm install
npm start                         # http://localhost:5000
```

The dev and production servers use **port 5173** on purpose: the
backend's CORS allow-list (`allowedOrigins` in `backend/server.js`)
accepts `http://localhost:5173`, so the admin panel works locally with
no backend change. Add your production origin to that list before
deploying.

| Command | What it does |
|---|---|
| `npm run dev` | Development server with fast refresh, on :5173 |
| `npm run build` | Production build into `.next/` |
| `npm start` | Serve the production build, on :5173 |
| `npm run lint` | ESLint across the project |
| `npm run typecheck` | Generate route types, then `tsc --noEmit` |
| `npm run seo:check` | **32 SEO assertions against `.next/` — run after every build** |

### Validating a change

```bash
npm run typecheck && npm run lint && npm run build && npm run seo:check
```

`seo:check` must report **32/32**. It asserts unique titles and
descriptions, canonical correctness, valid JSON-LD, sitemap coverage,
a server-rendered `<head>` on every static route, every legacy 301 and
the absence of redirect chains, and that no unpublished commercial data
reached the JavaScript bundle. Treat a failure as a blocker.

### How pages render

| Routes | Rendering |
|---|---|
| Home, About, Locations, Property Guide, Contact, legal pages, every project page, every location and article page | **Static** — built once by `npm run build` |
| `/projects` | Per request — its filters live in the query string, so the HTML a shared link returns is the filtered list |
| `/blogs`, `/blog/[...slug]` | Per request, reading the Express API; responses cached for 60 s (`src/lib/blogs.ts`) |
| `/admin`, `/admin/blogs` | Rendered on the server, then fully interactive in the browser; never indexed |

The Vite build needed `scripts/prerender-head.mjs` to fake per-route
`<head>` tags for crawlers that do not run JavaScript (WhatsApp,
Facebook, LinkedIn, X, Slack). That is no longer needed: every page's
title, description, Open Graph tags and JSON-LD are in the HTML the
server sends. Blog posts gained the same — the SPA fetched them in the
browser, so link previews of a post never showed its own title.

An unknown project, location, article or blog permalink answers a real
**404**, not a 200 with an empty template.

---

## Directory structure

```
frontend/
├── public/
│   ├── brochures/<project-slug>/   Project brochure PDFs. Drop a PDF in
│   │                              using the filename in that folder's
│   │                              README.txt — it goes live with no
│   │                              code change and no rebuild.
│   ├── images/                    Client photography and master plans.
│   │   └── README.md              Required filenames and dimensions.
│   └── robots.txt
├── scripts/
│   └── seo-check.ts               npm run seo:check
├── next.config.ts                 Image hosts and every legacy 301 redirect
└── src/
    ├── app/                       ★ the routes (Next.js App Router)
    │   ├── layout.tsx             Header, footer, quick-contact bars, fonts
    │   ├── page.tsx               /
    │   ├── projects/…             /projects, /projects/[city]/[slug], videos, Ind. Houses
    │   ├── locations/…            /locations, /locations/[slug]
    │   ├── property-guide/…       /property-guide, /property-guide/[slug]
    │   ├── blogs/, blog/[...slug] Blog listing and posts (from the API)
    │   ├── admin/…                Admin login and blog management
    │   ├── not-found.tsx          The 404 page
    │   ├── error.tsx              Shown when a page cannot render (API down)
    │   ├── sitemap.ts             /sitemap.xml, from INDEXABLE_ROUTES
    │   └── globals.css            Tailwind layers and design tokens
    ├── views/                     The page bodies the routes render
    ├── components/                Shared components (+ BlogSeoStudio/)
    ├── hooks/
    ├── lib/                       API origin, blog fetching, metadata, dates
    ├── types/                     Project, article, blog and SEO types
    └── data/                      ★ the source of truth
        ├── projects.ts            Project records — verified, do not edit casually
        ├── articles.ts            Property-guide articles
        ├── locations.ts           District pages (figures derived from projects.ts)
        ├── seo.ts                 SEO registry: titles, descriptions, JSON-LD
        ├── site.ts                Company identity, NAP, Organization schema
        ├── media.ts               ★ every image URL on the site
        ├── brochures.ts           Brochure paths by project slug
        └── clientData.ts          Client product sheets + conflict register
```

A route file in `src/app/` declares the page's metadata and JSON-LD and
renders a view from `src/views/`. Views and components are **Server
Components** unless they need the browser; the ones that do — the header
and its menus, the projects filter bar, the project detail page (lightbox,
master-plan viewer, brochure check), the video player, the enquiry form,
the blog's interactive parts and the admin panel — start with
`"use client"`.

### Working with the data layer

- **To change an image**, edit `src/data/media.ts` only — paste a complete
  URL over the old one. A URL from a host that is not yet listed in
  `images.remotePatterns` in `next.config.ts` must be added there too. The
  workflow is documented in `IMAGE-MANAGEMENT.md` at the repository root.
- **To add or change a project**, edit `src/data/projects.ts`. The page,
  the sitemap, the metadata, the district pages, the mega-menu and the
  internal linking all follow automatically. The types in
  `src/types/project.ts` say which fields an entry may carry.
- **`src/data/clientData.ts` is deliberately never imported by the app.** It
  holds commercially live material — government values, booking amounts,
  vacant counts, named lenders — that must not reach the browser bundle.
  `scripts/seo-check.ts` asserts on every build that it has not leaked. Do
  not import it into anything under `src/` that the app reaches.

---

## Environment variables

The frontend uses a single authoritative configuration file: **`frontend/.env`**.

Next.js automatically loads `frontend/.env` on startup.

| Category | Key | Description |
|---|---|---|
| **Backend API** | `NEXT_PUBLIC_API_URL` | Browser calls to Express API (admin login, blog editor, keyword search) |
| | `API_URL` | Server-side origin for fetching blog data |
| **Site Identity** | `NEXT_PUBLIC_SITE_URL` | Canonical origin (https://www.srialakanandatownship.in) |
| | `NEXT_PUBLIC_SITE_NAME` | Public brand name |
| | `NEXT_PUBLIC_LEGAL_NAME` | Registered corporate name |
| | `NEXT_PUBLIC_TAGLINE` | Brand tagline |
| **Contact** | `NEXT_PUBLIC_PHONE` | Primary telephone number |
| | `NEXT_PUBLIC_PHONE_TEL` | RFC 3966 `tel:` URI format |
| | `NEXT_PUBLIC_PHONE_DISPLAY` | Human-formatted phone string |
| | `NEXT_PUBLIC_EMAIL` | Official enquiry email address |
| | `NEXT_PUBLIC_WHATSAPP_URL` | WhatsApp direct contact link |
| **Office & Maps** | `NEXT_PUBLIC_OFFICE_ADDRESS` | Registered office street address |
| | `NEXT_PUBLIC_MAP_EMBED_URL` | Google Maps iframe embed URL |
| | `NEXT_PUBLIC_MAP_DIRECTIONS_URL` | Google Maps direct navigation URL |
| **Social Media** | `NEXT_PUBLIC_SOCIAL_INSTAGRAM` | Official Instagram profile |
| | `NEXT_PUBLIC_SOCIAL_FACEBOOK` | Official Facebook page |
| | `NEXT_PUBLIC_SOCIAL_YOUTUBE` | Official YouTube channel |
| | `NEXT_PUBLIC_SOCIAL_LINKEDIN` | Official LinkedIn company profile |

- **Security Note:** Any variable prefixed with `NEXT_PUBLIC_` is inlined into the client-side bundle. Never place database passwords, private keys, or server secrets in `frontend/.env`.
- `frontend/.env` is git-ignored to prevent accidental commits of local configuration changes.

---

## Deployment

`npm run build` produces a Node.js server, not a folder of static files:

```bash
NEXT_PUBLIC_API_URL=https://api.example.com npm run build
npm start                      # or: npx next start --port <port>
```

Any host that runs Node 20.9+ works (a VPS behind nginx, Vercel, Render,
Railway…). The old `dist/` upload to a static host, and its generated
`_redirects` file, no longer apply — the redirects are answered by the
server from `next.config.ts`.

---

## Conventions

- Do not add a claim the source data cannot substantiate — no distances,
  prices, availability, approvals or statistics that are not published.
- Existing project URLs are indexed. Changing a slug requires a 301 in
  `LEGACY_PROJECT_PATHS` or `LEGACY_PROJECT_CITY_PATHS` in `projects.ts`;
  `next.config.ts` turns those into redirects and `seo-check.ts` verifies
  every redirect resolves and that none chain.
- Admin or internal routes must stay out of `INDEXABLE_ROUTES` so they can
  never enter the sitemap.
- No `any`, `@ts-ignore` or `@ts-nocheck`: `npm run typecheck` runs in
  strict mode and should stay clean.
