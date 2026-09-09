# Sri Alakananda Townships — Website

Public marketing website for **Sri Alakananda Townships Pvt. Ltd.**, a
residential plotted-layout developer operating across Visakhapatnam,
Vizianagaram and Anakapalli districts in Andhra Pradesh.

The site publishes the company's approved layouts — each with its layout
permission (L.P.) number, total extent, plot count, survey schedule and
amenities — alongside a property-guide article section and district
location pages.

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
| Framework | React 19.2 |
| Build tool | Vite 8.2 |
| Routing | React Router 7.18 (client-side SPA) |
| Styling | Tailwind CSS 3.4 + PostCSS + Autoprefixer |
| Icons | lucide-react, react-icons |
| Linting | ESLint 10 (flat config) |
| Deployment | Static hosting — build output is plain files |

There is no backend, database or server runtime. Enquiries are handed to
WhatsApp with a `mailto:` fallback.

---

## Getting started

All commands run from the `frontend/` directory — it is the only npm
package in this repository.

```bash
cd frontend
npm install
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server with HMR |
| `npm run build` | Production build (see the pipeline below) |
| `npm run preview` | Serve the built output with Vite |
| `npm run preview:static` | Serve `dist/` as a plain static host would, so redirects and 404 behaviour match production |
| `npm run lint` | ESLint across the project |
| `npm run seo:check` | **34 SEO assertions against `dist/` — run after every build** |

### The build pipeline

`npm run build` runs three stages automatically:

```
prebuild    node scripts/generate-sitemap.mjs   -> public/sitemap.xml
build       vite build                          -> dist/
postbuild   node scripts/prerender-head.mjs     -> 28 route heads, 404.html, _redirects
```

**Why the prerender step exists.** This is a client-rendered SPA, so
`<title>`, `<meta>` and JSON-LD only exist after JavaScript runs. Googlebot
executes JS; the crawlers that build link previews — WhatsApp, Facebook,
LinkedIn, X, Slack — do not. `prerender-head.mjs` bakes a real `<head>` into
one static HTML file per route so those crawlers see correct titles,
descriptions, images and structured data. For a business whose enquiries
arrive over WhatsApp this is load-bearing, not cosmetic.

### Validating a change

```bash
npm run lint && npm run build && npm run seo:check
```

`seo:check` must report **34/34**. It asserts unique titles and
descriptions, canonical correctness, valid JSON-LD, sitemap coverage,
every legacy 301, and that no unpublished commercial data reached the
JavaScript bundle. Treat a failure as a blocker.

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
│   ├── robots.txt
│   └── sitemap.xml                Generated — never edit by hand.
├── scripts/
│   ├── generate-sitemap.mjs       prebuild
│   ├── prerender-head.mjs         postbuild
│   ├── seo-check.mjs              npm run seo:check
│   └── serve-static.mjs           npm run preview:static
└── src/
    ├── Components/                22 shared components
    ├── Pages/                     12 route-level pages
    ├── hooks/
    ├── data/                      ★ the source of truth
    │   ├── projects.js            Project records — verified, do not edit casually
    │   ├── articles.js            Property-guide articles
    │   ├── locations.js           District pages (figures derived from projects.js)
    │   ├── seo.js                 SEO registry: titles, descriptions, JSON-LD
    │   ├── site.js                Company identity, NAP, Organization schema
    │   ├── media.js               ★ every image URL on the site
    │   ├── brochures.js           Brochure paths by project slug
    │   └── clientData.js          Client product sheets + conflict register
    ├── App.jsx                    Routes and redirects
    ├── main.jsx                   Entry point
    └── index.css                  Tailwind layers and design tokens
```

### Working with the data layer

- **To change an image**, edit `src/data/media.js` only — paste a complete
  URL over the old one. No JSX or component needs touching. The workflow is
  documented in `IMAGE-MANAGEMENT.md` at the repository root.
- **To add or change a project**, edit `src/data/projects.js`. The sitemap,
  the prerendered head, the district pages, the mega-menu and the internal
  linking all follow automatically.
- **`src/data/clientData.js` is deliberately never imported by the app.** It
  holds commercially live material — government values, booking amounts,
  vacant counts, named lenders — that must not reach the browser bundle.
  `seo-check.mjs` asserts on every build that it has not leaked. Do not
  import it into anything under `src/` that the app reaches.

---

## Environment variables

Copy the example file and fill in real values locally:

```bash
cp ../.env.example ../.env.local
```

- **`.env.local` must never be committed.** It is git-ignored, and so is
  every `.env*` file except `.env.example`.
- `.env.example` carries **variable names only** — never paste a real key
  into it.
- Any variable prefixed `VITE_` is **inlined into the public JavaScript
  bundle** and readable by anyone who views source. Never put a server
  secret, service-role key or database credential behind a `VITE_` prefix.
- If a secret is ever committed by accident, rotate it — removing the file
  in a later commit does not remove it from history.

---

## Conventions

- Do not add a claim the source data cannot substantiate — no distances,
  prices, availability, approvals or statistics that are not published.
- Existing project URLs are indexed. Changing a slug requires a 301 in
  `LEGACY_PROJECT_PATHS` or `LEGACY_PROJECT_CITY_PATHS` in `projects.js`;
  `seo-check.mjs` verifies every redirect resolves and that none chain.
- Admin or internal routes must stay out of `INDEXABLE_ROUTES` so they can
  never enter the sitemap.
