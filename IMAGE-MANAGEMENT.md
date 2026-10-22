# Image management

Every image on the site is declared in **one file**:

```
frontend/src/data/media.ts
```

Nothing outside that file holds an image URL. To change any picture on the
site you edit one line there — you never need to open a page or a component.

---

## The workflow

1. Open `frontend/src/data/media.ts`
2. Scroll to **section 3, "THE EDITING SURFACE"** — the `media` object
3. Find the page you want, then the image (`hero`, `gallery`, …)
4. Replace the URL
5. Save
6. `npm run dev` and look at the page
7. `npm run build` when you are happy, then deploy

The table is grouped by page, so finding the right line is a matter of
reading down: `home`, `projects`, `individualHouses`, `resalePlots`,
`videos`, `contact`, `footer`, `projectPhotos`.

---

## The two entry shapes

**Responsive** — used for Unsplash photos. One call builds the `src`, the
`srcSet` at three widths, and the `width`/`height`:

```js
hero: responsive(PHOTOS.aerialCommunity, {
    w: 1600,
    h: 640,
    alt: "Aerial view of a planned low-rise residential community",
}),
```

**Fixed URL** — used for Cloudinary, `/public` files, and anything else:

```js
hero: {
    src: "https://res.cloudinary.com/dt0akcgqn/image/upload/v1787224150/hero.png",
    alt: "Aerial view of a highway through a green landscape",
    width: 1600,
    height: 600,
},
```

Swapping between the two shapes is safe. Consumers read `.src`, `.alt`,
`.width` and `.height`, and pass `.srcSet` through only when it exists — so
replacing a responsive entry with a fixed URL degrades to a single file
rather than breaking.

Keep the `alt` accurate to the new picture. It is what a screen reader
announces and what search engines read, and a stale description is worse
than a plain one.

---

## Examples

### Individual Houses — replace the hero

The Ind. Houses hero is the same photograph as the Bhadradri project card
and detail hero, so it is defined once, just above the `media` table:

```js
const BHADRADRI_PHOTO = {
    src: projectPhoto(PHOTOS.suburbanHome),   // ← replace this line
    alt: "Single-storey home with a lawn and a paved walk",
    width: 800,
    height: 600,
};
```

With a client-supplied image:

```js
const BHADRADRI_PHOTO = {
    src: "/images/ind-houses-hero.webp",
    alt: "Bhadradri individual houses at Chinnapuram Junction, Visakhapatnam",
    width: 1920,
    height: 1080,
};
```

That one edit updates the Ind. Houses hero, the Bhadradri card on
`/projects`, the Bhadradri detail-page hero, and the page's social-sharing
image.

### Individual Houses — replace the gallery

```js
individualHouses: {
    hero: BHADRADRI_PHOTO,
    gallery: [
        { src: "/images/bhadradri-01.webp", alt: "Entrance arch at Bhadradri", width: 1600, height: 1200 },
        { src: "/images/bhadradri-02.webp", alt: "Completed house on a 167 sq yd plot", width: 1600, height: 1200 },
        // … six entries in total
    ],
},
```

The gallery renders in a 4:3 grid, so supply 4:3 sources. Six images is what
the layout is built around; more or fewer will still render.

### Resale Plots — replace the hero

```js
resalePlots: {
    hero: {
        src: "/images/resale-hero.webp",
        alt: "Aerial view of a plotted layout with internal roads",
        width: 2560,
        height: 1024,
    },
    …
}
```

This hero is a wide 2.5:1 letterbox, not 16:9.

### Resale Plots — replace a listing photo

The gallery is keyed by listing slug, not an array index, so a photo can
never end up on the wrong card:

```js
resalePlots: {
    gallery: {
        "sree-vanam": {
            src: "/images/resale-sree-vanam.webp",
            alt: "Sree Vanam plotted layout at Gudepuvalasa, Bhogapuram",
            width: 800,
            height: 600,
        },
        // "sri-sai-township", "sai-vijaya", "sri-vasavi-nagar",
        // "sri-sai-divya-residency"
    },
}
```

The keys must match `frontend/src/data/resalePlots.js`.

### A project card / detail hero

Keyed by project slug, from `frontend/src/data/projects.ts`:

```js
projectPhotos: {
    "highway-city": "https://res.cloudinary.com/…/highway-city.jpg",
    "royal-resorts": "/images/royal-resorts-drone.webp",
    …
}
```

These are plain URL strings. Alt text is deliberately **not** stored here —
`ProjectCard` and `ProjectDetail` build it from the project's own name and
address, so it stays correct if a project is renamed or its locality is
corrected.

---

## Using your own image files

Put the file in `frontend/public/images/` and reference it by its path from
the site root:

```js
src: "/images/my-new-hero.webp"
```

Files in `public/` are served as-is — no import, no config.
`frontend/public/images/README.md` lists the filenames and dimensions each
slot expects.

### A new image host needs one more line

Project photographs, heroes and district cards are rendered through
`next/image`, which resizes and re-encodes them on the way to the browser.
It only does that for hosts it has been told about, in
`images.remotePatterns` in `frontend/next.config.ts`. The hosts listed
there today are `res.cloudinary.com`, `images.unsplash.com` and
`img.youtube.com`. **If you paste a URL from any other host, add that host
there too**, or the image will not render. Local files under
`/public/images` need no entry.

---

## Where images may come from

| Source | Use it? |
|---|---|
| Company Cloudinary (`res.cloudinary.com/dt0akcgqn`) | Yes — the company's own account |
| Local files under `/public/images` | Yes — most reliable |
| Unsplash (`images.unsplash.com`) | Yes — licensed for commercial use, no attribution |
| **Pinterest (`i.pinimg.com`)** | **No** — hotlinks 403, URLs rotate, thumbnails are low-res |
| Google image cache (`encrypted-tbn*.gstatic.com`) | No — unlicensed, low resolution |
| Another builder's or a property portal's site | No — their copyrighted marketing assets |

Six such hotlinks were already removed from this project after they started
returning 403 and rendering as broken frames.

---

## After editing

```bash
cd frontend
npm run lint
npm run build
npm start                   # serves the production build on :5173
```

`npm run seo:check` also verifies that every page still has its sharing
image and that nothing points at a preview or localhost URL.

---

## The second editing surface — `media.projectAssets`

Everything above covers **`media.projectPhotos`**: the one marketing photograph
a project card and a project hero show. There is now a second table below it,
**`media.projectAssets`**, for the documentary material a project page presents:

| Slot | Renders as |
|---|---|
| `hero` | the project page **hero**. Declared-and-null renders a branded navy ground, never a stock photograph |
| `masterPlan` | the **Master Plan** section, full width, `object-contain`, with a zoom lightbox — the drawing is never cropped |
| `transformation` | the **Before → After** section — a drag-to-compare slider once both photographs exist |
| `gallery` | the project's photo grid (this overrides the default gallery, which is just the card photo plus the video still) |
| `documentFile` | the **VIEW DOCUMENT** button in Approval & Documentation |
| `brochure` | the **Project Brochure** download button |

It is keyed by project slug, exactly like `projectPhotos`:

```js
projectAssets: {
  "sri-lakshmi-narasimha-nagar": {
    masterPlan:     { src: "/images/sri-lakshmi-narasimha-nagar-layout-plan.webp", alt: "…" },
    transformation: {
      before: { src: "/images/sri-lakshmi-narasimha-nagar-before.webp", alt: "…", caption: "Before — the land as acquired" },
      after:  { src: "/images/sri-lakshmi-narasimha-nagar-after.webp",  alt: "…", caption: "After — roads formed, plots demarcated" },
    },
    gallery:  [{ src: "/images/sri-lakshmi-narasimha-nagar-01.webp", alt: "…" }],
    brochure: { url: "/brochures/sri-lakshmi-narasimha-nagar-brochure.pdf", sizeLabel: "2.4 MB" },
  },
},
```

### Every slot ships as `null`, and that is not a bug

A `null` slot renders a dashed, labelled "awaiting asset" frame naming the file
that is missing — never a stock photograph standing in for a real master plan
or a real before/after. A project with **no entry at all** simply hides those
sections; nothing empty is ever shown.

So the sections are already built and already on the page. Delivering a file
means pasting one URL over one `null`. No component, page or route changes.

**Full spec for the Sri Lakshmi Narasimha Nagar slots — filenames, dimensions
and what each photograph needs to show — is in
`frontend/public/images/README.md`.**
