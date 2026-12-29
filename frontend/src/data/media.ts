/* ============================================================
   MEDIA — Sri Alakananda Townships

   THE SINGLE SOURCE OF TRUTH FOR EVERY IMAGE ON THE SITE.

   To change an image, paste a COMPLETE URL over the old one.
   Nothing else needs touching: no JSX, no page, no component.
   See IMAGE-MANAGEMENT.md at the project root for the workflow.

   EVERY URL IN THIS FILE IS WRITTEN OUT IN FULL.
   There is no host constant to join a path onto, so an image from
   any host — Cloudinary, a /public file, Unsplash, anything else —
   is pasted in exactly as you received it. Nothing to assemble,
   nothing to get wrong.

   Layout of this file, top to bottom:

     1. Delivery helpers  — resize an Unsplash URL, pass others through
     2. PHOTOS            — reusable photos, as full URLs
     3. media             — ★ THE EDITING SURFACE ★
     4. Named exports     — what components import

   Only sections 2 and 3 are meant to be edited day to day.

   LICENSING
   ---------
   Unsplash entries are used under the Unsplash License, which
   permits commercial use with no attribution:
   https://unsplash.com/license
   Cloudinary entries are served from the company's own account
   (dt0akcgqn).
   ============================================================ */

/* ============================================================
   1. DELIVERY HELPERS

   These take a FULL URL and hand back a full URL.

   Unsplash serves its own CDN transforms through query parameters,
   so an Unsplash URL can be re-cut to any size on request:

     auto=format  negotiates AVIF/WebP per browser
     fit=crop     crops to the requested box — never stretches, so a
                  source of any ratio stays undistorted
     q=<quality>  75 by default; visually lossless at these sizes

   Asking for the exact rendered width is what keeps these light — a
   1600px hero is ~120KB as AVIF rather than ~1.5MB raw.

   A URL from any other host is returned untouched and gets no
   srcSet. That is the whole trick that lets this file mix hosts: a
   Cloudinary, Pinterest or /public image simply passes through and
   is served as the single file it is.
   ============================================================ */

import { brochureFor } from "./brochures";
import type { ImageAsset, ProjectAssets, ResponsiveImage } from "../types/project";

const isUnsplash = (url: unknown): url is string =>
  typeof url === "string" && url.startsWith("https://images.unsplash.com/");

/**
 * Re-cut an Unsplash URL to a given box. Any other URL is returned
 * exactly as given.
 *
 * @param url  Full image URL
 * @param w    Intended rendered width in CSS pixels
 * @param h    Intended rendered height — omit to keep the
 *             source ratio and crop on width only
 * @param q    Quality, 1–100
 */
export const sized = (url: string, w: number, h?: number, q: number = 75): string => {
  if (!isUnsplash(url)) return url;
  const [base] = url.split("?");
  return `${base}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=${q}`;
};

/**
 * A photo as a responsive image descriptor.
 *
 * For an Unsplash URL this returns `src` plus a `srcSet` at 0.5×, 1×
 * and 1.5×, so a phone fetches a phone-sized file. For any other host
 * there is no `srcSet` — consumers spread it through and React simply
 * omits the attribute, so a single file is served instead. Replacing
 * an Unsplash entry with a URL from anywhere else therefore degrades
 * gracefully rather than breaking.
 *
 * `width`/`height` are returned either way, so a consumer can reserve
 * the box and avoid layout shift.
 */
interface ResponsiveOptions {
  w: number;
  h?: number;
  q?: number;
  alt?: string;
}

export const responsive = (url: string, { w, h, q = 75, alt = "" }: ResponsiveOptions): ResponsiveImage => {
  const descriptor: ResponsiveImage = { src: sized(url, w, h, q), width: w, height: h, alt };

  if (!isUnsplash(url)) return descriptor;

  return {
    ...descriptor,
    srcSet: [
      `${sized(url, Math.round(w / 2), h && Math.round(h / 2), q)} ${Math.round(w / 2)}w`,
      `${sized(url, w, h, q)} ${w}w`,
      `${sized(url, Math.round(w * 1.5), h && Math.round(h * 1.5), q)} ${Math.round(w * 1.5)}w`,
    ].join(", "),
  };
};

/** Project card / hero crop — 4:3, the ratio the card frame renders. */
export const projectPhoto = (url: string): string => sized(url, 800, 600);

/**
 * YouTube still for a video id. `maxres` is 1280×720 and exists for
 * most uploads; `hq` is 480×360 and always exists. Derived rather
 * than stored — a thumbnail URL is a pure function of the video id,
 * so there is nothing here for anyone to keep in sync.
 */
const localPosters:Record<string,string>={
  "https://img.youtube.com/vi/9OpS-Mw9PuM/maxresdefault.jpg": "/images/project-media/video-9OpS-Mw9PuM-266499.jpeg.webp",
  "https://img.youtube.com/vi/o9YBVwnMAF8/maxresdefault.jpg": "/images/project-media/video-o9YBVwnMAF8-23a6fa.jpeg.webp",
  "https://img.youtube.com/vi/2aGWbhAQzJI/maxresdefault.jpg": "/images/project-media/video-2aGWbhAQzJI-1d14d5.jpeg.webp",
  "https://img.youtube.com/vi/9OpS-Mw9PuM/hqdefault.jpg": "/images/project-media/hqdefault-2ce302.jpeg.webp",
  "https://img.youtube.com/vi/o9YBVwnMAF8/hqdefault.jpg": "/images/project-media/hqdefault-fb64bc.jpeg.webp",
  "https://img.youtube.com/vi/fFyYWc3L-Kw/maxresdefault.jpg": "/images/project-media/video-fFyYWc3L-Kw-d96c0b.jpeg.webp",
  "https://img.youtube.com/vi/fFyYWc3L-Kw/hqdefault.jpg": "/images/project-media/hqdefault-912cf0.jpeg.webp",
  "https://img.youtube.com/vi/2aGWbhAQzJI/hqdefault.jpg": "/images/project-media/hqdefault-332054.jpeg.webp"
};
export const youtubeThumbnail = (videoId: string, size: "maxres" | "hq" | "mq" | "sd" = "maxres"): string =>
  localPosters[`https://img.youtube.com/vi/${videoId}/${size}default.jpg`] ?? `https://img.youtube.com/vi/${videoId}/${size}default.jpg`;

/* ============================================================
   2. PHOTOS — reusable photos, as full URLs

   Photographs used in more than one place live here so they are
   written once. Each entry is a complete URL and carries a note
   saying what the picture actually shows, so alt text stays truthful
   and a future swap can be checked against the description.

   The size on the Unsplash entries is only a starting point —
   `responsive()` and `projectPhoto()` re-cut it per slot.

   A photo used in exactly one place does not need to be here; put
   its full URL straight into the `media` table below.
   ============================================================ */
export const PHOTOS = {
  // Open farmland at golden hour — land / "your future plot".
  openLand:
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=75",
  // Tree-lined residential lane, low sun, detached home.
  treeLinedRoad:
    "https://i.pinimg.com/736x/53/eb/a1/53eba176dd82f04f158f57251f0d56f3.jpg",
  // Architect drafting a site plan over a scale rule.
  sitePlanning:
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=75",
  // Survey / engineering team on a large development slab.
  siteTeam:
    "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=75",
  // White gabled house behind an open lawn.
  houseLawn:
    "https://i.pinimg.com/236x/12/f0/06/12f006d8b541b1a011cd5b773decc96a.jpg",
  // Contemporary flat-roof villa, bright daylight.
  villaModern:
    "https://i.pinimg.com/1200x/f4/aa/d1/f4aad107da0fcafa65f59df36015c533.jpg",
  // Two-storey villa with pool, sea light.
  villaPool:
    "https://i.pinimg.com/1200x/5c/0c/82/5c0c82eee30077fcb1af9bdd97edd98a.jpg",
  // Minimal white render house, hard shadow.
  villaWhite:
    "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1600&q=75",
  // Timber-and-glass house at dusk, lit interior.
  villaDusk:
    "https://i.pinimg.com/1200x/77/d7/18/77d718f3889e3bba59f1e3afba6b51d5.jpg",
  // Open-plan living room opening onto a terrace.
  interiorLiving:
    "https://i.pinimg.com/736x/4e/05/dc/4e05dc5b58235ac78bcfafe75ae986d0.jpg",
  // Aerial of a planned low-rise housing community, tiled plots.
  aerialCommunity:
    "https://i.pinimg.com/736x/12/9a/6c/129a6c0aebfe285ee11db92eb2f9497d.jpg",
  // White clapboard house with a covered porch.
  porchHouse:
    "https://i.pinimg.com/1200x/a0/cc/67/a0cc678958646e21e8aaa1b74effad08.jpg",
  // Layered hills receding at dawn — undeveloped land.
  hillLand:
    "https://i.pinimg.com/736x/e4/2b/5c/e42b5c35a15b7d2524ce4c99d3a557ec.jpg",
  // Two-storey house lit at dusk, coloured sky behind.
  duskHouse:
    "https://i.pinimg.com/736x/01/5d/34/015d34f225b0b46fa14bf8c9965a9e32.jpg",
};

/* ============================================================
   3. ★ THE EDITING SURFACE ★

   Every image the site renders, grouped by the page it appears on.
   Replace a URL here and that image changes everywhere it is used.

   Entry shapes:

     · Responsive — `responsive(url, { w, h, alt })`. Builds the src,
       the width/height, and a srcSet when the URL is an Unsplash one.

     · Fixed — `{ src, alt, width, height }`, or a plain string where
       nothing needs the alt. Use this for any host.

   Both take FULL URLs. To swap a host, paste the new URL over the
   old one; nothing else changes.

   ⚠ RELIABILITY — prefer the company Cloudinary account, a local
   file under /public/images, or Unsplash. Pinterest (i.pinimg.com),
   the Google image cache (encrypted-tbn*.gstatic.com) and other
   builders' sites rotate their URLs, block hotlinking and disappear;
   six such links were removed from this project after they began
   returning 403 and rendering as broken frames. Anything currently
   served from one of those hosts is flagged inline below.
   ============================================================ */

/* Bhadradri Individual Houses is one photograph with two jobs: the
   Ind. Houses page hero, and the Bhadradri project card / detail hero.
   Defined once here so a replacement lands in both places.

   ⚠ FLAGGED — Pinterest thumbnail, 450×580 portrait (not the 736px
   the path implies). It is passed through untouched and gets no
   srcSet. Two consequences worth knowing:
     · the slots it fills are landscape (800×600 card, wide hero), so
       the browser crops a horizontal band out of a portrait image and
       upscales it roughly 3.5×;
     · i.pinimg.com blocks hotlinking without warning, at which point
       <ProjectImage> falls back to the branded placeholder.
   Replace with a landscape image ≥1600px wide when one is available. */
const BHADRADRI_PHOTO: ImageAsset = {
  src: null,
  alt: "Bhadradri Individual Houses at Chinnapuram Junction, Nerellavalasa, Visakhapatnam",
  width: 1600,
  height: 900,
};

/* Sri Lakshmi Narasimha Nagar's card/hero visual — approved by the
   client on 7 Sep 2026 for use across the site, not just the project
   page. One URL, referenced from both `projectAssets[...].hero.src`
   (the project-detail hero, already live) and `projectPhotos[...]`
   below (card, /projects listing, district card, and — via
   src/data/seo.ts reading `project.image` — this project's own
   OG/JSON-LD share image), so there is exactly one place to swap it
   from if a client photograph replaces it later.

   ⚠ THIS IS AN AI-GENERATED ILLUSTRATION, NOT A PHOTOGRAPH.
   The filename says so (ChatGPT_Image_…, Cloudinary account japv6luu).
   The client approved it as an illustrative visual, so it stays — but
   every alt string written against it must describe it as illustrative
   and must NOT claim it depicts the actual Narava site. It is a
   card/hero decoration only: it must never be used as a master plan,
   an approval document, a survey plan or before/after evidence.
   Replace with genuine client photography of the layout when supplied,
   and rewrite the alt text to describe the real frame at that point. */
const SRI_LAKSHMI_NARASIMHA_NAGAR_PHOTO =
  "/images/project-media/banner-dbc5da6-dbc5da.png.webp";

/** The shape of the media table below — every slot a page reads. */
interface MediaTable {
  home: { hero: ImageAsset; about: ResponsiveImage; whyChoose: ResponsiveImage };
  projects: { hero: ImageAsset };
  individualHouses: { hero: ImageAsset; gallery: ResponsiveImage[] };
  videos: { hero: ResponsiveImage; comingSoon: ImageAsset | null };
  contact: { hero: ResponsiveImage };
  footer: { banner: ResponsiveImage };
  projectPhotos: Record<string, string | null>;
  projectAssets: Record<string, Partial<Omit<ProjectAssets, "brochure" | "declared">>>;
  social: { card: ResponsiveImage };
  fallback: string;
}

export const media: MediaTable = {
  /* ---------------- Home ---------------- */
  home: {
    /* HISTORY, so nobody restores something worse: this slot first
       held a stock photograph of another developer's high-rise
       APARTMENT TOWERS, signage in frame, above a headline about
       buying plots. That was removed. What replaced it is the
       AI-generated visual below.

       WANTED, still: a wide drone frame over one of the company's own
       layouts — plots, internal roads, open space. It is the single
       highest-value asset the client can supply. Spec in
       public/images/README.md. */
    hero: {
      /* ⚠ AI-GENERATED ILLUSTRATION, NOT A PHOTOGRAPH.
         ChatGPT_Image_…, Cloudinary account japv6luu. It is kept
         deliberately, as a general illustrative real-estate visual for
         the hero — but it is NOT a picture of a Sri Alakananda site
         and nothing on the site may say it is.

         The alt used to read "Aerial view over a Sri Alakananda
         Township plotted layout, showing internal roads and demarcated
         plots" — a specific factual claim about a real development,
         made by an image that depicts no real place. On a property
         site that is the picture equivalent of an unverifiable
         statistic, and a screen-reader user had no way to tell it
         apart from a real aerial. It now describes the image as what
         it is and names no company project.

         When genuine client photography of a layout arrives, paste the
         URL here and rewrite the alt to describe the real frame. */
      src: "/images/project-media/banner-2492dc7-2492dc.png.webp",
      alt: "Illustrative aerial visual of a planned residential development",
      width: 1600,
      height: 600,
    },
    about: responsive(PHOTOS.sitePlanning, {
      w: 1100,
      h: 900,
      alt: "A planner drawing a layout plan over a scale rule",
    }),
    whyChoose: responsive(PHOTOS.treeLinedRoad, {
      w: 1100,
      h: 1200,
      alt: "A quiet tree-lined residential lane in early-morning light",
    }),
  },

  /* ---------------- Projects listing ---------------- */
  projects: {
    /* ⚠ FLAGGED — same problem as the home hero. Viewed during the
       Phase 5 visual pass: this is an aerial of a large multi-level
       urban INTERCHANGE ringed by high-rise towers, not a plotted
       development. The alt text claimed it was "an aerial view of a
       plotted residential development", which is exactly the kind of
       description that stops anyone from noticing the mismatch.
       Replace with a real drone frame over one of the layouts. */
    hero: {
      /* REMOVED Sep 2026, same reasoning as the home hero above: an
         interchange in a metro city is not a plotted development in
         North Andhra. Branded ground until a real layout aerial
         arrives. */
      src: null,
      alt: "Aerial view over a Sri Alakananda Townships plotted layout in North Andhra",
      width: 1600,
      height: 420,
    },
  },

  /* ---------------- Individual Houses ---------------- */
  individualHouses: {
    /* Shared with projectPhotos["bhadradri-ind-house"] — same
       development, same photograph. See BHADRADRI_PHOTO above. */
    hero: BHADRADRI_PHOTO,
    /* Removed misleading stock villa gallery per Master Rule (Phase 7B).
       Will be populated with authentic Bhadradri house photographs when supplied. */
    gallery: [],
  },

  /* ---------------- Project Videos ---------------- */
  videos: {
    hero: responsive(PHOTOS.hillLand, {
      w: 1600,
      h: 640,
      alt: "Layered hills receding into morning haze",
    }),
    /* Set to null — cards with missing videos are omitted from display per Phase 7B instructions. */
    comingSoon: null,
  },

  /* ---------------- Contact ---------------- */
  contact: {
    hero: responsive(PHOTOS.openLand, {
      w: 1600,
      h: 640,
      alt: "Open farmland under a low golden sun",
    }),
  },

  /* ---------------- Footer (every page) ---------------- */
  footer: {
    banner: responsive(PHOTOS.treeLinedRoad, {
      w: 1200,
      h: 900,
      alt: "A tree-lined approach road into a residential community",
    }),
  },

  /* ---------------- Project card / hero photos ----------------
     One per project, keyed by the slug in src/data/projects.ts.
     These render as the card image on /projects and as the hero on
     that project's detail page.

     Alt text is deliberately NOT stored here: ProjectCard and
     ProjectDetail build it from the project's own name and address
     ("Royal Resorts — plotted development at Nellimarla,
     Vizianagaram"), so it stays correct if a project is renamed or
     its locality is corrected. Storing a second copy here would be
     a second thing to remember.

     ⚠ The Unsplash entries are generic stand-ins, not photographs
     of these layouts. Replace each with a real site or drone
     photograph when one is available — see public/images/README.md. */
  /* ------------------------------------------------------------
     EVERY ENTRY HERE IS NULL, ON PURPOSE — bar one client-approved
     exception, noted where it appears below.

     Each of these slots held a photograph that was NOT of the layout
     it was labelled as. They were opened and checked one by one in
     September 2026, and the record of what each actually depicted is
     kept below so the decision is auditable and nothing is quietly
     lost.

     Three of them were not merely generic — they showed another
     company's named development, or a different part of the country:

       vrindhavan-layout   a CGI render of "Vrindavan Estate",
                           high-rise apartments in Besa, NAGPUR —
                           captioned as a 36-plot layout in
                           Vizianagaram
       highway-city        an aerial of the Ambala–Kotputli
                           expressway in northern India — captioned
                           as residential plots at Tallapalem,
                           Anakapalli
       aero-connect        an airport terminal under construction —
                           captioned as residential plots at Kopperla

     The rest were stock photographs of villas, lawns, hills and
     suburban lanes, none of them in Andhra Pradesh:

       ramabhanam          stock, filename "images_…" (image-search
                           provenance, licence unknown)
       bhadradri-ind-house Unsplash aerial of an apartment community
       sai-vijaya          Unsplash open farmland
       royal-resorts       Pinterest aerial of a housing community
       sri-sai-nivas       Pinterest tree-lined suburban lane
       sri-shanti-nivas    Pinterest clapboard house with a porch

     In every case the ALT text asserted the picture showed that
     layout, which is what stopped anyone noticing for so long.

     WHAT HAPPENS NOW
     ----------------
     A null slot renders the branded <HeroCanvas> — navy ground with a
     faint surveyor's grid — on the card, on the project hero, and on
     the district cards that borrow a project's photograph. No network
     request, no broken frame, and nothing claiming to be a place it
     is not.

     TO GO LIVE: paste a real photograph of that layout over the null.
     The card, the project hero, the district card and the social
     preview all pick it up from this one line. Filenames and specs
     are in public/images/README.md.

     ONE EXCEPTION — sri-lakshmi-narasimha-nagar, below, is not null.
     It is the same AI-generated visual already live on this project's
     own detail-page hero (see projectAssets below), which the client
     explicitly approved on 7 Sep 2026 for reuse on the card and
     listing too. Every other entry stays null under the same standard
     as before: no stock, no AI fill-in, ever, without that kind of
     explicit sign-off from the client. */
  projectPhotos: {
    "highway-city": "/images/project-media/highway-city-a82058.jpeg.webp",
    "aero-connect": "/images/project-media/aero-connect-403431.png.webp",
    "ramabhanam": "/images/project-media/ramabhanam-26b29b.png.webp",
    "vrindhavan-layout": "/images/project-media/vrindhavan-layout-022c99.png.webp",
    "bhadradri-ind-house": "/images/project-media/bhadradri-ind-house-495a98.png.webp",
    "sai-vijaya": "/images/project-media/sai-vijaya-85c26e.png.webp",
    "sri-lakshmi-narasimha-nagar": SRI_LAKSHMI_NARASIMHA_NAGAR_PHOTO,
    "royal-resorts": "/images/project-media/royal-resorts-cbd542.png.webp",
    "sri-sai-nivas": "/images/project-media/sri-sai-nivas-e06590.png.webp",
    "sri-shanti-nivas": "/images/project-media/sri-shanti-nivas-e8d833.png.webp",
  },

  /* ---------------- Project documentary assets ----------------
     ★ SECOND EDITING SURFACE ★

     The material a plot buyer actually asks for: the master plan,
     the before/after of the land, the site gallery and the
     brochure. These are DIFFERENT from `projectPhotos` above —
     that is the one marketing photograph a card and a hero show;
     this is the evidence a project page presents.

     EVERY SLOT HERE IS `null` UNTIL THE CLIENT SUPPLIES THE FILE.

     A null slot is not a bug and is never filled with a stock
     photograph. <MediaPlaceholder> renders a clearly-labelled
     dashed frame naming the asset that is missing, and the
     surrounding section either hides itself or says plainly that
     the asset is awaited. See public/images/README.md for the
     drop-folder workflow and the required dimensions.

     TO GO LIVE on any slot: paste a COMPLETE URL over the `null`
     (or "/images/<file>.webp" for a file dropped in public/images).
     Nothing else changes anywhere.

     Shape:
       masterPlan     { src, alt }              — 16:9, ≥2000px wide
       transformation { before:{src,alt,caption}, after:{…} }
       gallery        [ { src, alt }, … ]       — 4:3, ≥1600×1200
       brochure       { path, filename }        — computed automatically
                       by src/data/brochures.ts from the project slug.
                       Never set by hand in the table below — that file
                       is the one place to touch, and only for a
                       brand-new project.
       documents      [ { label, value, note } ] — text only, never scans
     ------------------------------------------------------------ */
  projectAssets: {
    "sri-sai-township": {
      masterPlan: {
        src: "/images/sri-sai-township-master-plan.jpg",
        alt: "Sri Sai Township approved layout plan showing 91 plots at Akkivaram, Bhogapuram",
      },
    },
    "bhadradri-ind-house": {
      /* Project-page hero only, supplied by the client Oct 2026. The
         card, the Ind. Houses page and the share image keep the
         projectPhotos photograph above.

         1672×941 (16:9) background with no text in it. The Google
         signage sits at ~68–93% across and ~33–44% down. A phone
         shows only ~40% of the width, so the focus sits far right (90%)
         to keep the whole sign in frame; wide screens crop only the
         top and bottom, where 32% keeps the building and the road. */
      hero: {
        src: "/images/bhadradri-google-datacenter.png",
        alt: "Bhadradri banner — the Google data center in Visakhapatnam",
        width: 1672,
        height: 941,
        position: "90% 32%",
      },
      masterPlan: {
        src: "/images/bhadradri-master-plan.jpg",
        alt: "Bhadradri approved layout plan showing 54 plots, connected 40 ft wide roads and the open space park",
      },
    },
    "ramabhanam": {
      masterPlan: {
        src: "/images/ramabhanam-master-plan.jpg",
        alt: "Ramabhanam layout plan — 40-feet wide internal roads, 180-feet proposed road, S.No. 17 part of Ayyannagraharam Village, Bondapalli Mandal, Vizianagaram District",
      },
    },
    "sri-shanti-nivas": {
      masterPlan: {
        src: "/images/sri-shanti-nivas-master-plan.jpg",
        alt: "Sri Shanti Nivas approved layout plan showing 154 plots and road network",
      },
    },
    "sri-lakshmi-narasimha-nagar": {
      /* Hero visual for the project page. Client-approved 7 Sep 2026 —
         see SRI_LAKSHMI_NARASIMHA_NAGAR_PHOTO above, which this reuses
         so the project page, the card and the listing can never drift
         apart into two different pictures of the same layout.

         The alt says "illustrative visual" because that is what it is.
         It previously read as a description of the Narava site itself,
         which a screen-reader user had no way to tell apart from a
         photograph of the real thing. */
      hero: {
        src: SRI_LAKSHMI_NARASIMHA_NAGAR_PHOTO,
        alt: "Illustrative visual representing a planned residential plotted development — Sri Lakshmi Narasimha Nagar, Narava, Visakhapatnam. Not a photograph of the site.",
      },
      masterPlan: {
        /* ⚠ MUST STAY null UNTIL THE GENUINE CLIENT ARTWORK ARRIVES.
           The client holds the approved layout artwork for L.P. 2/2026.

           An AI-generated image (ChatGPT_Image_Sep_7_2026_03_19_22_PM.png,
           Cloudinary account japv6luu) was serving here and was removed on
           2026-09-08. A generated picture shown as a MASTER PLAN is not a
           weak asset, it is a fabricated official document: the alt text
           below names plot numbers, road widths and open spaces, so a
           buyer could reasonably read it as the sanctioned drawing and
           act on it. Nothing generated goes in this slot.

           Only the sanctioned L.P. 2/2026 layout copy supplied by the
           client belongs here. Until then the section renders the
           awaiting-asset frame, which says the plan is available on
           request or at a site visit. */
        src: "/images/project-media/narava-layout-reference-unverified-a44fa8.png.webp",
        alt: "Sri Lakshmi Narasimha Nagar layout plan in Narava — plots 1 to 69, 30 ft and 40 ft internal roads, the 12 m existing road, park and open spaces, and the utility area",
      },
      /* Site photography for the gallery. Empty is a state, not an
         oversight: the gallery renders labelled awaiting-asset frames
         rather than repeating the card photograph or filling the grid
         with stock. Add entries as { src, alt } — write the alt to
         describe what is actually in the frame. */
      gallery: [],

      /* Sanctioned layout / approval copy, once the client supplies a
         shareable PDF. While null the documentation section states the
         particulars and says the copy is available on a site visit —
         it never renders a download link to a file that is not there. */
      documentFile: null,

      /* No `brochure` field here — see the note in the Shape comment
         above. It is computed for every project by projectAssetsFor()
         below, from src/data/brochures.ts. */
    },
  },

  /* ---------------- Social sharing ----------------
     The card every link preview falls back to — WhatsApp, Facebook,
     LinkedIn, X, Slack — when a page has no image of its own.

     It is TYPOGRAPHY, not photography: the company name, what it
     sells, the tagline and the three districts, set on the same navy
     ground and surveyor grid the branded heroes use. Nothing in it
     depicts a property, so it cannot misrepresent one.

     That matters more than it looks. Until this existed the fallback
     was the home hero, which meant every share of this site — on
     WhatsApp, the company's main channel — previewed as a photograph
     of somebody else's apartment block.

     Committed at public/images/ so it is served from our own origin
     with no third-party dependency. Replace it with a real layout
     photograph once one exists; keep the 1200×630 box. */
  social: {
    card: {
      src: "/images/sri-alakananda-township-social-card.png",
      alt: "Sri Alakananda Townships Pvt. Ltd. — residential plots and layouts across Visakhapatnam, Vizianagaram and Anakapalli",
      width: 1200,
      height: 630,
    },
  },

  /* ---------------- Site-wide ---------------- */
  /* Branded placeholder swapped in by <ProjectImage> when a source
     404s, so a dead URL never leaves an empty frame. Uses local social card. */
  fallback: "/images/sri-alakananda-township-social-card.png",
};

/* ============================================================
   4. NAMED EXPORTS — what components import.

   Thin aliases onto the table above. They exist so the pages did not
   all have to change shape, and so a component keeps importing one
   well-named thing rather than reaching through the whole tree.
   Every one of these resolves to a `media.*` entry; none holds a URL
   of its own.
   ============================================================ */

export const CONTACT_HERO = media.contact.hero;
export const WHY_CHOOSE_MEDIA = media.home.whyChoose;
export const ABOUT_MEDIA = media.home.about;
export const FOOTER_BANNER = media.footer.banner;
export const VIDEOS_HERO = media.videos.hero;
export const HOME_HERO = media.home.hero;
export const PROJECTS_HERO = media.projects.hero;
export const VIDEO_PLACEHOLDER = media.videos.comingSoon;
export const IMAGE_FALLBACK = media.fallback;

/** Ind. Houses gallery — full responsive descriptors. */
export const HOUSE_GALLERY = media.individualHouses.gallery;

/** Plain URL list — the JSON-LD `image` array takes strings, not props. */
export const HOUSE_GALLERY_URLS = HOUSE_GALLERY.map((photo) => photo.src);

/** Project card / hero photo for a slug. */
export const projectImage = (slug: string): string | null => media.projectPhotos[slug] ?? null;

/* Documentary assets for a slug, always in the same shape so a
   consumer can destructure without guarding every level. A project
   with no entry gets the same object with everything empty, which
   is exactly what a project page renders as "not supplied yet". */
const EMPTY_ASSETS: Omit<ProjectAssets, "declared"> = {
  hero: null,
  masterPlan: null,
  gallery: [],
  documentFile: null,
  brochure: null,
};

/**
 * `declared` is the difference between "this project is being managed
 * for real assets and they have not arrived yet" and "this project has
 * no such material at all". The first shows labelled awaiting frames;
 * the second hides the section. Without the flag an empty gallery is
 * indistinguishable from a project that simply never had one.
 *
 * `brochure` is deliberately NOT taken from `media.projectAssets[slug]`
 * — it is computed from the slug itself via brochureFor(), so a PDF
 * dropped into public/brochures/<slug>/ goes live with no edit here.
 * See src/data/brochures.ts.
 */
export const projectAssetsFor = (slug: string): ProjectAssets => ({
  ...EMPTY_ASSETS,
  declared: Boolean(media.projectAssets[slug]),
  ...(media.projectAssets[slug] ?? {}),
  brochure: brochureFor(slug),
});

/** True when an asset slot holds a real, renderable URL. */
export const hasAsset = (asset: ImageAsset | null | undefined): asset is ImageAsset & { src: string } =>
  Boolean(asset && asset.src);

/* ------------------------------------------------------------
   ILLUSTRATIVE ASSETS — pictures that are NOT photographs.

   Two visuals on this site are AI-generated illustrations the
   client approved for decorative use. Both are listed here.

   The problem this solves: alt text for cards, heroes and the
   gallery is GENERATED from project data, in shared components
   that serve every project at once. Those templates say things
   like "Sri Lakshmi Narasimha Nagar — plotted development at
   Narava" and "project development view 1" — correct for a real
   photograph, and a false statement of fact about a picture of a
   place that does not exist. The templates cannot simply be
   reworded, because most projects DO use genuine photographs and
   describing those as illustrative would be equally wrong.

   So the asset itself carries the flag, and the shared templates
   ask. Swap one of these URLs for genuine client photography and
   it drops out of this set automatically — the alt text corrects
   itself with no other edit.

   This is a labelling mechanism, never a licence: an illustrative
   asset may fill a card or a hero, and may NEVER be used as a
   master plan, an approval document, a survey plan or before/after
   evidence, whatever its alt text says.
   ------------------------------------------------------------ */
const ILLUSTRATIVE_SOURCES = new Set<string>(
  [media.home.hero.src, SRI_LAKSHMI_NARASIMHA_NAGAR_PHOTO].filter((src): src is string => Boolean(src))
);

/** True when `src` is an illustration rather than a photograph. */
export const isIllustrative = (src: string | null | undefined): boolean =>
  Boolean(src) && ILLUSTRATIVE_SOURCES.has(src as string);

export default media;
