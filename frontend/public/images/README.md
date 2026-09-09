# Image drop folder — Ind. Houses & Resale Plots

Put the twelve photographs listed below in this folder, using **exactly these
filenames**. Nothing else needs doing — tell Claude the files are in and the
wiring happens in one pass. Files here are served straight from the site root,
so `public/images/ind-houses-hero.webp` becomes `/images/ind-houses-hero.webp`.

Partial deliveries are fine. Any slot without a file keeps its current image
until the file arrives, so you can send the hero first and the gallery later.

---

## What these replace

Twelve slots across two pages. Every dimension below was read off the
components that render them, not guessed — match the aspect ratio and nothing
will crop badly at any breakpoint.

### Page 1 — Ind. Houses (`/projects/independent-houses`)

| Filename | Renders as | Source size | Notes |
|---|---|---|---|
| `ind-houses-hero.webp` | Full-bleed hero, 320px tall on mobile / 400px desktop | **≥1920×1080**, 16:9 or wider (2560×1440 ideal) | The page headline sits over the **left third**. Keep the building right-of-centre and that left area visually quiet — sky, lawn, road. Do **not** darken the image or add any overlay; the site applies its own soft scrim. |
| `bhadradri-01.webp` … `bhadradri-06.webp` | Gallery, `4:3`, three-up desktop / two-up mobile | **1600×1200** each (served down to 800×600) | Six frames of the Bhadradri individual houses. Suggested coverage: entrance arch, a completed house exterior, a street of houses, the compound wall / internal road, landscaping or children's park, one interior if you have one. |

### Page 2 — Resale Plots (`/projects/resale-plots`)

| Filename | Renders as | Source size | Notes |
|---|---|---|---|
| `resale-hero.webp` | Full-bleed hero | **≥2560×1024**, **2.5:1** (wide letterbox) | Wide aerial of a plotted layout works best here — roads, demarcated plots, plantation. |
| `resale-sree-vanam.webp` | Card image, fixed 208px tall, `object-cover` | **1600×1200** (4:3) | Gudepuvalasa, Bhogapuram |
| `resale-sri-sai-township.webp` | ” | ” | Akkivaram, Bhogapuram |
| `resale-sai-vijaya.webp` | ” | ” | Nerallavalasa, Chinnapuram |
| `resale-sri-vasavi-nagar.webp` | ” | ” | Raghumanda, Vizianagaram |
| `resale-sri-sai-divya-residency.webp` | ” | ” | Thagarapuvalasa |

Because the cards crop to a wide-ish letterbox, keep the horizon and the
subject near the vertical centre of each resale photo.

---

## Format and quality

- **WebP preferred** (`.jpg` is fine too — just tell us, so the filenames match).
- Quality ~80. Aim for **under 400 KB** per gallery/card image, **under 700 KB**
  for the two heroes.
- Full colour, bright daylight, no baked-in text, logos, phone numbers,
  watermarks, borders or "VMRDA APPROVED" stamps. The site adds its own badges
  in HTML — anything burned into the pixels will collide with them.
- No layout-plan graphics. Those are already used elsewhere and are not
  photographs.

## Where the photos can come from

1. **Site photography** — a phone camera in good daylight beats stock. Shoot in
   the morning or late afternoon, avoid midday glare.
2. **Your existing drone footage.** The project walkthrough videos on the
   YouTube channel are real aerials of these layouts. Exporting frames at 1080p
   gives usable card images (they render at ~400px wide). Frames are too soft
   for the two heroes — shoot or buy those.
3. **Cloudinary.** The site already serves six images from the
   `dt0akcgqn` account. If you would rather upload there than drop files here,
   send the URLs instead and they get wired the same way, with Cloudinary's
   `f_auto,q_auto` transforms doing the format negotiation.

---

## One decision to make when the files land

Two of these assets are shared with pages outside this task:

- The **Ind. Houses hero** is currently the same image as the **Bhadradri card
  on `/projects`** and the **Bhadradri detail-page hero**.
- The **six gallery images** are also the **Bhadradri detail-page gallery**.

So there is a choice:

- **Update everywhere** (recommended) — Bhadradri looks the same wherever it
  appears, and the generic imagery is gone from the site entirely.
- **Fork them** — only these two pages change, and the Bhadradri card and
  detail page keep the current stock photographs.

Say which when you send the files. The default, absent instruction, is to keep
the change confined to the two pages named in the brief.

---

# Project 01 — Sri Lakshmi Narasimha Nagar, Narava

Added with the redesigned project page. These four slots are **already built
and already visible on the page** — each one currently renders a dashed
"awaiting asset" frame that names the file it is waiting for. Nothing generic
stands in for them, so a visitor is never shown a photograph of somewhere else.

Drop the files in this folder with these filenames, then paste the paths into
`frontend/src/data/media.js` under `media.projectAssets["sri-lakshmi-narasimha-nagar"]`.
That is the only file that changes.

**Filenames matter.** These are served straight from the site root, so the file
name is a URL Google Images indexes. Keep them exactly as written — descriptive
and hyphenated, never `IMG_1234.jpg` or `photo1.webp`.

| Filename | Where it appears | Source size | Notes |
|---|---|---|---|
| `sri-lakshmi-narasimha-nagar-hero.webp` | **Hero**, full-bleed, 460–620px tall | **≥2400×1350**, 16:9 or wider | The layout seen wide — the entrance, a formed road, or a drone frame over the plots. Headline and CTAs sit over the **lower left**, so keep that area visually quiet. Do not darken it; the site applies its own scrim. **Until this arrives the hero renders a branded navy ground, not a stock photograph.** |
| `sri-lakshmi-narasimha-nagar-layout-plan.webp` | **Master Plan** section, full width, rendered `object-contain` so nothing is cropped | **≥2000px wide**, 16:9 preferred | The sanctioned layout artwork for L.P. No. 2/2026. Plot numbers 1–69, the 30 ft internal roads, the 40 ft main road, the 12 m existing road, the park / open space and the utility area must all stay legible at 900px on screen. A clean export beats a photograph of a printed sheet. |
| `sri-lakshmi-narasimha-nagar-before.webp` | **Before → After**, left half of the comparison | **1920×1080** (16:9) | The site as acquired, before levelling and road formation. |
| `sri-lakshmi-narasimha-nagar-after.webp` | **Before → After**, right half | **1920×1080** (16:9), *same viewpoint as `…-before`* | The same view after the roads and plot boundaries went in. Matching the camera position is what makes the comparison work — the page renders these as a drag-to-compare slider, and two different angles read as two unrelated photographs. |
| `sri-lakshmi-narasimha-nagar-01.webp` … `sri-lakshmi-narasimha-nagar-06.webp` | **Gallery**, first frame large, rest in a 3-up grid | **1600×1200** (4:3) each | Suggested coverage: the entrance / arch, a formed road looking down the layout, demarcated plots with boundary stones, the park or open space, street lighting or drainage work, and one wide shot showing the surroundings. |
| `sri-lakshmi-narasimha-nagar-lp-2-2026.pdf` | **Approval & Documentation** — adds a `VIEW DOCUMENT` button | — | The sanctioned layout copy, if it is shareable. While absent the section states the particulars and says the original is shown on a site visit; it never links to a file that does not exist. |
| `sri-lakshmi-narasimha-nagar-brochure.pdf` | **Project Brochure** section | — | Until this exists the section shows a "Request Brochure" WhatsApp button instead, which is a working CTA rather than a dead one — so this is genuinely optional. |

### Wiring them up

In `frontend/src/data/media.js`:

```js
projectAssets: {
  "sri-lakshmi-narasimha-nagar": {
    hero: {
      src: "/images/sri-lakshmi-narasimha-nagar-hero.webp",
      alt: "…",                       // already written — leave it
    },
    masterPlan: {
      src: "/images/sri-lakshmi-narasimha-nagar-layout-plan.webp",
      alt: "…",                       // already written — leave it
    },
    transformation: {
      before: { src: "/images/sri-lakshmi-narasimha-nagar-before.webp", alt: "…", caption: "…" },
      after:  { src: "/images/sri-lakshmi-narasimha-nagar-after.webp",  alt: "…", caption: "…" },
    },
    gallery: [
      { src: "/images/sri-lakshmi-narasimha-nagar-01.webp", alt: "…" },
      // …
    ],
    documentFile: { url: "/documents/sri-lakshmi-narasimha-nagar-lp-2-2026.pdf" },
    brochure: { url: "/brochures/sri-lakshmi-narasimha-nagar-brochure.pdf", sizeLabel: "2.4 MB" },
  },
},
```

The `alt` text is already written for each slot and describes what the picture
is meant to show — check the delivered file against it rather than deleting it.

### The same slots exist for every other project

`projectAssets` is keyed by project slug. Any of the other nine layouts gets
the same four sections the moment an entry is added for it — no component or
page changes. Sri Lakshmi Narasimha Nagar is simply the first one wired up.

### Same rules as everything above

No baked-in text, phone numbers, logos, watermarks or "APPROVED" stamps in the
photographs — the site adds its own badges in HTML and anything burned into the
pixels collides with them. The master plan is the one exception: its own labels
and dimensions are the point of it.

---

# What is already in this folder

## `sri-alakananda-township-social-card.png` — 1200×630, committed

The branded card every link preview falls back to: WhatsApp, Facebook, LinkedIn,
X, Slack. It is **typography, not photography** — the company name, what it
sells, the tagline and the three districts on the brand navy. Nothing in it
depicts a property, so it cannot misrepresent one.

Before it existed the fallback was the home-page hero, which meant every share
of this site — including on WhatsApp, the company's main channel — previewed as
a stock photograph of *another developer's apartment towers*.

Replace it with a real layout photograph when one exists. Keep the 1200×630 box
and keep the file name, or the previews already cached by those platforms break.

---

# The two heroes that were REMOVED (Sep 2026)

Both were stock photographs that misrepresented the business, verified by
opening them:

| Slot | What the image actually showed |
|---|---|
| `media.home.hero` | High-rise apartment towers beside a highway — another developer's, with their signage in frame. The company sells plots. |
| `media.projects.hero` | A multi-level urban motorway interchange ringed by towers, in a metro city that is not Visakhapatnam. |

They are now `src: null`, which renders `<HeroCanvas>` — a branded navy ground
with a faint surveyor's grid. That is a deliberate holding state, not a bug.

**These two slots are the highest-value assets the client can supply.** One good
drone frame over a real layout fixes the home page, the projects page and the
social card in a single paste.

| Filename | Where it appears | Source size | Notes |
|---|---|---|---|
| `sri-alakananda-township-layout-aerial.webp` | **Home hero**, full-bleed, ~880px tall | **≥2400×1200**, 2:1 or wider | A drone frame over one of the company's own layouts: plots, internal roads, open space, boundary. Headline and CTAs sit over the **left 45%**, so keep that side visually quiet. Do not darken it — the site applies its own scrim. |
| `sri-alakananda-township-projects-aerial.webp` | **Projects hero**, full-bleed, ~420px tall | **≥2400×1000**, 2.4:1 | Can be the same layout from a different angle, or a second layout. Copy is centred here, so keep the middle uncluttered. |

Wire them in `src/data/media.js` at `media.home.hero.src` and
`media.projects.hero.src`. Write the `alt` to describe what the photograph
actually shows — the alt text on both of the removed images described something
other than the picture, which is how the mismatch went unnoticed for so long.
