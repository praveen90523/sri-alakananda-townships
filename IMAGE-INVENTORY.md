# Image inventory & placement map

**Phase 7A — audit only. No code was changed.**
Every slot below was found by scanning `frontend/src`, `frontend/public` and
`frontend/scripts`, and the current state of each was confirmed by rendering the
site in Chrome and looking at it.

---

## 0. Two things to know before reading

**1. No client assets are present in the project.** `frontend/public/images/`
contains only `README.md` and the branded social card that was generated in
Phase 6. You mentioned "the AI-generated aerial image I supplied" — **it is not
in this workspace.** Nothing was received. If you sent it somewhere, it did not
reach the repo.

**2. One live defect was found during this audit** — see IMG-040. It is a
regression from Phase 6 and it is currently visible to visitors.

### Status key

| | Meaning |
|---|---|
| 🟢 | Real client asset, correct |
| 🟡 | Intentional branded placeholder — correct holding state |
| 🔴 | Wrong / misleading asset — depicts something it is not |
| ⚪ | Empty / broken / missing |
| 🔵 | External video thumbnail (YouTube) |
| 🟣 | Brand / decorative — makes no claim about a project |

### Removed-asset check — all clear

| Asset | In source | In `dist/` |
|---|---|---|
| `ambala-kotputli` | 0 | 0 |
| `besa-nagpur` | 0 | 0 |
| home hero `c3219c49…` | 0 | 0 |
| projects hero `b06bbfe5…` | 0 | 0 |

**`placehold.co` — still present, 2 references.** Not restored; these predate the
removals and are genuine fallbacks: `media.fallback` (never reached in practice
now) and `media.videos.comingSoon`, which **does render** on the Videos page for
Royal Resorts. It happens to look on-brand (navy/gold "Video Coming Soon") so it
does not look broken, but it is a third-party request.

---

## A. Master image inventory

| ID | Page | Component | Section | Current asset | State | Required asset | Cat | Pri |
|---|---|---|---|---|---|---|---|---|
| IMG-001 | All | `Logo.jsx` | Header + footer mark | Cloudinary PNG emblem | 🟢 | — (real logo in use) | L | — |
| IMG-002 | All | `Seo.jsx` / `media.social.card` | og:image fallback | Generated typographic card | 🟣 | Optional: real layout aerial card | N | P1 |
| IMG-003 | All | `public/favicon.svg` | Tab icon | Inline SVG | 🟣 | — | L | — |
| IMG-004 | — | `media.fallback` | Broken-image fallback | placehold.co | ⚪ | Self-hosted or removal | O | P2 |
| IMG-010 | Home | `Home.jsx` | Hero | `null` → `HeroCanvas` | 🟡 | **Wide township/layout aerial** | A | **P0** |
| IMG-011 | Home | `Home.jsx` | About / "Who We Are" | Unsplash — planner over a scale rule | 🟣 | Real team/office/planning photo | M | P2 |
| IMG-012 | Home | `Home.jsx` | Why Invest | Pinterest — tree-lined lane | 🟣 | Real developed layout road | M | P2 |
| IMG-013 | Home | `Home.jsx` | District cards ×3 | `null` → `HeroCanvas` | 🟡 | One aerial per district | F | P1 |
| IMG-014 | Home | `ProjectCard` ×6 | Featured projects | `null` → `HeroCanvas` | 🟡 | Real project photo, per project | B | **P0** |
| IMG-015 | Home | `MediaPlaceholder` | Progress — Before | Labelled placeholder | 🟡 | Real before photo | D | P1 |
| IMG-016 | Home | `MediaPlaceholder` | Progress — After | Labelled placeholder | 🟡 | Real current photo | D | P1 |
| IMG-017 | Home | iframe | Office map | Google Maps embed | 🟢 | — | F | — |
| IMG-018 | All | `Footer.jsx` | Footer CTA banner | Pinterest — tree-lined lane | 🟣 | Real layout approach road | M | P2 |
| IMG-020 | Projects | `Projects.jsx` | Hero | `null` → `HeroCanvas` | 🟡 | **Wide layout aerial** | A | **P0** |
| IMG-021 | Projects | `ProjectCard` ×10 | Project grid | `null` → `HeroCanvas` | 🟡 | Real photo per project | B | **P0** |
| IMG-022 | Projects | iframe | Regional footprint | Google Maps embed | 🟢 | — | F | — |
| IMG-030 | Locations | `Locations.jsx` | District cards ×3 | `null` → `HeroCanvas` | 🟡 | One aerial per district | F | P1 |
| IMG-031 | Locations | `ProjectCard` ×10 | Per-district rails | `null` → `HeroCanvas` | 🟡 | Same as IMG-021 | B | **P0** |
| IMG-040 | Ind. Houses | `IndHouses.jsx` | Hero | **`null` → broken `<img>`** | ⚪ | **Real Bhadradri photo** | J | **P0 — DEFECT** |
| IMG-041 | Ind. Houses | `IndHouses.jsx` | Gallery ×6 | Stock villas (Unsplash/Pinterest) | 🔴 | Real Bhadradri house photos | J | **P0** |
| IMG-050 | Resale | `ResalePlots.jsx` | Hero | Pinterest — **night resort with pool** | 🔴 | Real resale-layout photo | K | P1 |
| IMG-051 | Resale | `ResalePlots.jsx` | Listing cards ×5 | Stock — high-rise, skyline, wheat field | 🔴 | Real photo per listing | K | P1 |
| IMG-060 | Videos | `ProjectVideos.jsx` | Hero | Pinterest — hills in haze | 🟣 | Real layout aerial | M | P2 |
| IMG-061 | Videos | `ProjectVideos.jsx` | Thumbnails ×4 | YouTube `maxresdefault` | 🔵 | — (authentic, your own channel) | H | — |
| IMG-062 | Videos | `ProjectVideos.jsx` | Royal Resorts card | placehold.co "Video Coming Soon" | ⚪ | Royal Resorts video | H | P2 |
| IMG-070 | Contact | `Contact.jsx` | Hero | Unsplash — open farmland | 🟣 | Real office or layout photo | M | P2 |
| IMG-071 | Contact | iframe | Office map | Google Maps embed | 🟢 | — | F | — |

### The live defect — IMG-040

`IndHouses.jsx:40` does `const HERO_IMAGE_URL = BHADRADRI.image` and renders it
directly in an `<img>`. When all project photos were set to `null` in Phase 6,
`ProjectCard`, `Home` and `Locations` were guarded to fall back to `HeroCanvas`
— **this page was not.** The hero now renders an image with no `src`, so the
browser paints the alt string as raw text across the top-left of the page:

> `Bhadradri Individual Houses at Chinnapuram Junction, Nerellavalasa, Visakhapatnam`

Confirmed visually at 1440×900. This is a one-line fix of the same shape already
applied in three other files; it is not done here only because this phase is
audit-only. **Recommend fixing before anything else.**

---

## B. Project-by-project map

The detail template renders every slot from data, so a project only has the
slots its data declares. `assets declared` means it has an entry in
`media.projectAssets`.

### PROJECT 01 — Sri Lakshmi Narasimha Nagar `sri-lakshmi-narasimha-nagar`
*The benchmark. The only project with a full declared asset set.*

| Slot | Current | State | Required |
|---|---|---|---|
| Hero | `null` → `HeroCanvas` + "Project photography awaiting" | 🟡 | Wide site/drone photo |
| Card thumbnail | `null` → `HeroCanvas` | 🟡 | 4:3 site photo |
| **Master plan** | Labelled placeholder | 🟡 | **Sanctioned layout artwork, L.P. 2/2026** |
| Before | Labelled placeholder | 🟡 | Site as acquired |
| After / current | Labelled placeholder | 🟡 | Same viewpoint, roads formed |
| Gallery ×3 | 3 labelled placeholders (entrance / roads & plots / park) | 🟡 | 3–6 site photos |
| Video | *no `youtubeId`* — section hidden | — | Optional |
| Document | `documentFile: null` — "shown on site visit" | 🟡 | Sanctioned layout copy (PDF) |
| Brochure | `null` → "Request Brochure" WhatsApp CTA | 🟡 | Brochure PDF |
| Location | Google Maps embed | 🟢 | — |
| OG image | Falls back to branded card | 🟣 | Auto-fixes once hero lands |

### PROJECT 02 — Royal Resorts `royal-resorts`
| Slot | Current | State |
|---|---|---|
| Hero | `null` → `HeroCanvas` | 🟡 |
| Card | `null` → `HeroCanvas` | 🟡 |
| Gallery | **empty → section hidden** | ⚪ |
| Video | `youtubeId: null` → placehold.co card on Videos page | ⚪ |
| Master plan / before / after / document / brochure | *not declared — sections hidden* | — |

*Amenity data names a club house, swimming pool, children's park and green house
— none of it photographed. High-value gallery subject.*

### PROJECT 03 — Bhadradri `bhadradri-ind-house`
| Slot | Current | State |
|---|---|---|
| Hero (project page) | `null` → `HeroCanvas` | 🟡 |
| Hero (Ind. Houses page) | **broken `<img>`** | ⚪ **DEFECT** |
| Card | `null` → `HeroCanvas` | 🟡 |
| Gallery ×6 | Stock villas — explicit `gallery: HOUSE_GALLERY_URLS` | 🔴 |
| Master plan / before / after / video | *not declared — hidden* | — |

### PROJECT 04 — AERO Connect `aero-connect`
Hero 🟡 · Card 🟡 · Gallery **empty → hidden** ⚪ · no video · no declared assets.

### PROJECT 05 — Alakananda Highway City `highway-city`
Hero 🟡 · Card 🟡 · Gallery **empty → hidden** ⚪ · no video · no declared assets.

### PROJECT 06 — Vrindhavan Gunupuru Layout `vrindhavan-layout`
Hero 🟡 · Card 🟡 · Gallery **empty → hidden** ⚪ · no video · no declared assets.

### Remaining four layouts (same template, already live)
| Project | Hero | Card | Gallery | Video |
|---|---|---|---|---|
| Ramabhanam | 🟡 | 🟡 | 1 × YouTube still 🔵 | `o9YBVwnMAF8` 🔵 |
| Sai Vijaya Phase-3 | 🟡 | 🟡 | 1 × YouTube still 🔵 | `9OpS-Mw9PuM` 🔵 |
| Sri Sai Nivas | 🟡 | 🟡 | 1 × YouTube still 🔵 | `2aGWbhAQzJI` 🔵 |
| Sri Shanti Nivas | 🟡 | 🟡 | 1 × YouTube still 🔵 | `fFyYWc3L-Kw` 🔵 |

*Those four galleries currently contain exactly one image — the YouTube title
card. Authentic, but a title card, not site photography.*

---

## C. Home page map
IMG-010 hero (P0) · IMG-014 six featured cards (P0) · IMG-013 three district
cards (P1) · IMG-015/016 before-after pair (P1) · IMG-011/012/018 decorative
(P2) · IMG-017 map (fine).

## D. Independent Houses map
IMG-040 hero (**broken — P0**) · IMG-041 six gallery frames (stock — P0).
Wants: entrance/arch, a completed house, a street of houses, compound wall,
children's park, one interior.

## E. Resale Plots map
IMG-050 hero (night resort — P1) · IMG-051 five listing cards (P1):
Sree Vanam (Gudepuvalasa) · Sri Sai Township (Akkivaram) · Sai Vijaya
(Nerallavalasa) · Sri Vasavi Nagar (Raghumanda) · Sri Sai Divya Residency
(Thagarapuvalasa).

---

## F. Client asset request checklist

### PROJECT 01 — Sri Lakshmi Narasimha Nagar (Narava)
- ☐ **P0** Wide aerial / drone photograph of the layout
- ☐ **P0** Approved master plan (L.P. 2/2026) — highest resolution available
- ☐ **P1** Before photograph — site as acquired
- ☐ **P1** After / current photograph — *same viewpoint as the before*
- ☐ **P1** Site progress photographs ×3–6 (entrance, formed road, demarcated plots, park)
- ☐ P2 Brochure PDF
- ☐ P2 Sanctioned layout copy (PDF) — enables the VIEW DOCUMENT button
- ☐ P2 Project video

### PROJECT 02 — Royal Resorts (Nellimarla)
- ☐ **P0** Hero / aerial · ☐ **P0** Card photo
- ☐ **P1** Gallery — club house, swimming pool, children's park, green house, arch
- ☐ P2 Master plan · ☐ P2 Project video

### PROJECT 03 — Bhadradri (Chinnapuram Junction)
- ☐ **P0** Hero / aerial — *also fixes the Ind. Houses page*
- ☐ **P0** Real house photographs ×6 — replaces the stock villa gallery
- ☐ P2 Master plan · ☐ P2 Brochure

### PROJECT 04 — AERO Connect (Kopperla, Bhogapuram)
- ☐ **P0** Hero / aerial · ☐ **P0** Card photo
- ☐ **P1** Gallery — arch, blacktop roads, landscape park
- ☐ P2 Master plan

### PROJECT 05 — Alakananda Highway City (Tallapalem)
- ☐ **P0** Hero / aerial — ideally showing the NH-16 frontage
- ☐ **P0** Card photo · ☐ **P1** Gallery · ☐ P2 Master plan

### PROJECT 06 — Vrindhavan (Gunupuru, Denkada)
- ☐ **P0** Hero / aerial — ideally showing the Ring Road adjacency
- ☐ **P0** Card photo · ☐ **P1** Gallery · ☐ P2 Master plan

### Remaining four (Ramabhanam · Sai Vijaya · Sri Sai Nivas · Sri Shanti Nivas)
- ☐ **P1** One good photograph each (hero + card)
- ☐ P2 Gallery ×3 each

### Resale listings ×5
- ☐ **P1** One photograph per listing
- ☐ **P1** Resale page hero

### Company / brand
- ☐ **P1** Home hero — the single most valuable asset (see Top 10)
- ☐ P2 Office / team photograph (Home "Who We Are", Contact hero)
- ☐ P2 Royal Resorts video, to retire the "Video Coming Soon" card

---

## G. Dimension & aspect-ratio guide

| Slot | Ratio | Minimum | Preferred | Notes |
|---|---|---|---|---|
| Home hero | 21:9 – 16:7 | 2400 × 1100 | 3000px+ wide | Copy sits over the **left 45%** — keep that side quiet. Do not darken; the site applies its own scrim. |
| Projects / Locations hero | ~2.4:1 | 2400 × 1000 | 3000px+ | Copy is **centred** — keep the middle uncluttered. |
| Project hero | 21:9 – 16:9 | 2400 × 1200 | 3000px+ | Copy over the lower-left. |
| Project card | **4:3** | 1200 × 900 | 1600 × 1200 | Cropped `object-cover`; keep the subject centred. |
| District card | **3:2** | 1200 × 800 | 1600 × 1067 | |
| Master plan | **native** | ≥2000px wide | Original export / PDF | **Do not crop.** Rendered `object-contain` with zoom. A clean export beats a photo of a printed sheet. Plot numbers 1–69 must stay legible at 900px. |
| Before / After | **16:9, identical** | 1920 × 1080 | 2400 × 1350 | **Must match ratio and viewpoint** — they render as a drag-to-compare slider. |
| Gallery | 4:3 or 3:2 | 1600 × 1200 | — | First frame renders large; shoot one wide "feature" frame. |
| Ind. Houses gallery | 4:3 | 1600 × 1200 | — | |
| Resale card | 4:3 | 1200 × 900 | — | |
| Video poster | 16:9 | 1280 × 720 | 1920 × 1080 | Only if not using the YouTube still. |
| Social / OG | **1.91:1** | 1200 × 630 | exact | Keep the 1200×630 box. |

**Mobile crop:** not required. Every hero is `object-cover` with the copy on a
scrim, and it was verified at 390/375/360px. Shoot wide with a quiet copy zone
and one file serves all breakpoints.

**Format:** WebP preferred (JPEG fine). Quality ~80. Under 400 KB for
gallery/cards, under 700 KB for heroes. **No baked-in text, logos, phone
numbers, watermarks or "VMRDA APPROVED" stamps** — the site adds its own badges
in HTML and burned-in graphics collide with them. The master plan is the one
exception: its own labels are the point.

**Filenames:** descriptive and hyphenated — they become indexable URLs.
`sri-lakshmi-narasimha-nagar-narava-aerial.webp`, not `IMG_1234.jpg`.

---

## H. What to provide first

**P0 — blocks first impression and conversion**
Home hero · Projects hero · one card photo for each of the six named projects ·
Project 01 master plan · Bhadradri hero + house photos (also clears the defect).

**P1 — depth and trust**
Project 01 before/after + gallery · district aerials · Royal Resorts amenity
gallery · resale listing photos · Project 01 sanctioned layout copy.

**P2 — polish**
Brochures · videos · office/team · decorative editorial images.

---

## I. Slots needing clarification

1. **The AI-generated aerial you mentioned — not received.** Nothing arrived in
   the repo. Also note: per your own policy it could only ever be a temporary
   design reference, never presented as project photography. Confirm whether you
   want it used that way at all.
2. **IMG-011 / IMG-012 / IMG-018 / IMG-070 (decorative).** These are stock but
   their alt text is honest and they claim nothing about a project. Keep, replace
   with real photography, or remove? — **NEEDS CONFIRMATION**
3. **IMG-050 / IMG-051 (Resale).** The resale layouts were developed by the
   company earlier. Do photographs of them exist? — **NEEDS CONFIRMATION**
4. **Sri Sai Township** is published as a resale listing but your Sep 2026 sheet
   describes it as an own development with L.P. 45/2012. Its imagery need depends
   on that unresolved classification (see `CLIENT-DATA-VERIFICATION.md`).
5. **IMG-062** — is a Royal Resorts video planned, or should that card be
   removed? — **NEEDS CONFIRMATION**
6. **`Logo.jsx` comment is stale** — it describes an inline SVG, but the file now
   serves a Cloudinary PNG. Cosmetic only; the logo itself is correct.

---

## TOP 10 IMAGES TO COLLECT FIRST

1. **Wide drone aerial over any one completed layout** — fixes the Home hero, the
   Projects hero and the social card in a single file. Highest value on the site.
2. **Sri Lakshmi Narasimha Nagar — approved master plan** (L.P. 2/2026, high-res).
3. **Sri Lakshmi Narasimha Nagar — site photograph** (entrance or a formed road).
4. **Bhadradri — one good photograph** — clears the live broken hero.
5. **Bhadradri — three real house photographs** — replaces the stock villa gallery.
6. **Alakananda Highway City — aerial or site photograph.**
7. **Royal Resorts — aerial or club house / pool photograph.**
8. **AERO Connect — site photograph.**
9. **Vrindhavan — site photograph.**
10. **Sri Lakshmi Narasimha Nagar — before + after pair**, same viewpoint,
    matching ratio.

Numbers 1 and 4 are the two that change the site the most for the least effort.
