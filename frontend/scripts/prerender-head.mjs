import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { INDEXABLE_ROUTES, fullGraphForPath } from "../src/data/seo.js";
import {
    DEFAULT_OG_IMAGE,
    DEFAULT_OG_IMAGE_ALT,
    LEGAL_NAME,
    absoluteImage,
    absoluteUrl,
} from "../src/data/site.js";
import {
    LEGACY_PROJECT_CITY_PATHS,
    LEGACY_PROJECT_PATHS,
} from "../src/data/projects.js";

/* ============================================================
   HEAD PRERENDER

   THE PROBLEM
   -----------
   This is a client-rendered SPA. React 19 hoists the <title> and
   <meta> tags that <Seo> renders, which is fine for Googlebot and
   Bingbot — they execute JavaScript. The crawlers that build link
   previews do not:

     WhatsApp, Facebook, LinkedIn, X, Slack, Telegram, Pinterest,
     iMessage, Discord…

   They fetch the HTML, read the <head>, and stop. On an untouched
   Vite build every one of them sees the same generic index.html,
   so every page shared anywhere previews with the same title, the
   same description and the same image. For a business whose
   enquiries arrive over WhatsApp, that is the single highest-value
   SEO fix available here.

   THE APPROACH
   ------------
   After `vite build`, take dist/index.html and write one copy per
   route with a real <head> baked in:

     dist/index.html                        →  /
     dist/projects/index.html               →  /projects
     dist/projects/anakapalli/highway-city/index.html

   The <body> is untouched, so React still boots and takes over
   exactly as before. Nothing about the runtime app changes.

   No headless browser, no puppeteer, no SSR refactor, no new
   dependency — the head is a pure function of the route data.

   AVOIDING DUPLICATE TAGS
   -----------------------
   Every tag written here carries `data-prerendered-seo`. main.jsx
   removes those nodes before React mounts, so a browser ends up
   with exactly one title, one canonical and one JSON-LD block —
   React's. A crawler that never runs JavaScript keeps the static
   ones. Both see identical values, because both are built from
   src/data/seo.js.

   DEPLOYMENT NOTE
   ---------------
   These are real files, so any static host serves them without
   configuration. The host should still be set to:
     · serve dist/404.html (or the SPA shell) with a real 404 status
       for unknown paths, and
     · rewrite unmatched routes to the SPA shell rather than 404-ing
       paths this script did not generate.
   ============================================================ */

const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(HERE, "../dist");

const escapeAttr = (value) =>
    String(value)
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

/**
 * The image a route should preview with.
 *
 * This MUST resolve exactly as <Seo> does, or a crawler and a browser
 * end up looking at different previews of the same page. It had drifted
 * once already: this function derived the alt text from the project
 * itself even when `route.image` was absent, so a layout with no
 * photography of its own fell back to the site-wide default image while
 * still captioning it as that layout — a WhatsApp preview showing a
 * photograph of a highway labelled "Sri Lakshmi Narasimha Nagar".
 *
 * So it now reads the SAME `image` / `imageAlt` the route entry carries
 * — the ones src/data/seo.js only sets when the project actually has a
 * photograph — and falls back to the default pair together, never
 * half-and-half. The PROJECTS lookup is gone entirely; the route entry
 * is the single source.
 */
const imageForRoute = (route) => ({
    url: absoluteImage(route.image) ?? DEFAULT_OG_IMAGE,
    alt: route.imageAlt ?? (route.image ? route.title : DEFAULT_OG_IMAGE_ALT),
});

const buildHead = (route) => {
    const canonical = absoluteUrl(route.path);
    const image = imageForRoute(route);
    const graph = fullGraphForPath(route.path);

    const meta = [
        ["name", "description", route.description],
        ["name", "robots", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"],
        ["property", "og:type", "website"],
        ["property", "og:site_name", LEGAL_NAME],
        ["property", "og:locale", "en_IN"],
        ["property", "og:title", route.title],
        ["property", "og:description", route.description],
        ["property", "og:url", canonical],
        ["property", "og:image", image.url],
        ["property", "og:image:alt", image.alt],
        ["name", "twitter:card", "summary_large_image"],
        ["name", "twitter:title", route.title],
        ["name", "twitter:description", route.description],
        ["name", "twitter:image", image.url],
        ["name", "twitter:image:alt", image.alt],
    ];

    /* Preload the hero so it starts downloading from the HTML rather
       than waiting for React to mount and insert the <img>. This is the
       LCP element on every one of these routes. */
    /* Only preload a hero that exists. A route whose photography has
       not been supplied renders the branded <HeroCanvas>, which is CSS
       — preloading the social card there would fetch an image the page
       never paints and compete with the real LCP element. */
    const preload = route.heroImage
        ? `<link rel="preload" as="image" href="${escapeAttr(absoluteImage(route.heroImage))}" fetchpriority="high" data-prerendered-seo />`
        : "";

    return [
        `<title data-prerendered-seo>${escapeAttr(route.title)}</title>`,
        preload,
        `<link rel="canonical" href="${escapeAttr(canonical)}" data-prerendered-seo />`,
        ...meta.map(
            ([attr, key, value]) =>
                `<meta ${attr}="${key}" content="${escapeAttr(value)}" data-prerendered-seo />`
        ),
        graph
            ? `<script type="application/ld+json" data-prerendered-seo>${JSON.stringify(
                  graph
              ).replace(/</g, "\\u003c")}</script>`
            : "",
    ]
        .filter(Boolean)
        .map((line) => `    ${line}`)
        .join("\n");
};

const run = async () => {
    const shellPath = join(DIST, "index.html");
    let shell;
    try {
        shell = await readFile(shellPath, "utf8");
    } catch {
        console.error("prerender: dist/index.html not found — run `vite build` first.");
        process.exit(1);
    }

    /* Strip the build's static <title> and <meta name="description">.
       They are the generic fallback; each route supplies its own. */
    const stripped = shell
        .replace(/\s*<title>[\s\S]*?<\/title>/i, "")
        .replace(/\s*<meta\s+name="description"[\s\S]*?\/?>/i, "")
        .replace(/\s*<meta\s+name="robots"[\s\S]*?\/?>/i, "");

    for (const route of INDEXABLE_ROUTES) {
        const html = stripped.replace(
            /<\/head>/i,
            `${buildHead(route)}\n  </head>`
        );

        const outDir =
            route.path === "/" ? DIST : join(DIST, route.path.replace(/^\/+/, ""));
        await mkdir(outDir, { recursive: true });
        await writeFile(join(outDir, "index.html"), html, "utf8");
    }

    /* 404.html — the shell with a noindex head, which most static
       hosts (Netlify, GitHub Pages, S3, Firebase) serve automatically
       for unmatched paths, with a real 404 status. */
    const notFoundHead = [
        `<title data-prerendered-seo>Page Not Found | Sri Alakananda Township</title>`,
        `<meta name="robots" content="noindex, follow" data-prerendered-seo />`,
    ]
        .map((line) => `    ${line}`)
        .join("\n");
    await writeFile(
        join(DIST, "404.html"),
        stripped.replace(/<\/head>/i, `${notFoundHead}\n  </head>`),
        "utf8"
    );

    /* ---------- _redirects ----------
       Netlify / Cloudflare Pages read this file. Two jobs:

       1. Real 301s for the old project URLs. React Router already
          redirects them client-side, but a client-side redirect
          returns 200 on a URL that no longer exists and passes no
          link equity. A 301 at the edge does both properly.
       2. A last-resort SPA rewrite. Static files are matched first,
          so this only catches paths with no prerendered file.

       Generated from the same legacy maps App.jsx routes with, so a
       redirect cannot exist in one and not the other. */
    const legacyPairs = [
        ...Object.entries(LEGACY_PROJECT_PATHS).map(([slug, to]) => [`/projects/${slug}`, to]),
        ...Object.entries(LEGACY_PROJECT_CITY_PATHS),
    ]
        // A path that is itself a real page must never be redirected away.
        .filter(([from, to]) => from !== to && !INDEXABLE_ROUTES.some((r) => r.path === from));

    /* Routes that legitimately have a sub-slug (a deep link that scrolls
       to one card) share their parent's page and prerendered head, so
       each gets a narrow rewrite rather than a site-wide catch-all. */
    const SUBSLUG_PARENTS = [
        "/projects/videos",
        "/projects/independent-houses",
    ];

    /* Old top-level aliases App.jsx redirects client-side. */
    /* Resale Plots was removed from the site on 2026-09-08. Both its old
       URLs point at /projects rather than at each other — a redirect whose
       target is itself redirected is a chain, and the SEO check fails on
       those. */
    const ALIAS_REDIRECTS = [
        ["/project-videos", "/projects/videos"],
        ["/ind-houses", "/projects/independent-houses"],
        ["/resale-plots", "/projects"],
        ["/projects/resale-plots", "/projects"],
        ["/resources", "/property-guide"],
    ];

    const redirects = [
        "# Generated by scripts/prerender-head.mjs - do not edit by hand.",
        "",
        "# Old project URLs -> canonical /projects/:city/:slug",
        ...legacyPairs.map(([from, to]) => `${from}    ${to}    301!`),
        "",
        "# Old top-level aliases",
        ...ALIAS_REDIRECTS.map(([from, to]) => `${from}    ${to}    301!`),
        "",
        "# Deep links into a listing page share that page's prerendered head.",
        ...SUBSLUG_PARENTS.map((parent) => `${parent}/*    ${parent}/index.html    200`),
        "",
        "# Deliberately NO catch-all rewrite. Every real route is prerendered",
        "# as its own file, so anything left over is genuinely missing and",
        "# must return 404.html with a 404 status. A blanket",
        "#   /*  /index.html  200",
        "# would answer every typo with the home page at 200 and let junk",
        "# URLs into the index.",
        "",
    ].join("\n");

    await writeFile(join(DIST, "_redirects"), redirects, "utf8");

    console.log(
        `prerender: ${INDEXABLE_ROUTES.length} route heads + 404.html + ` +
            `${legacyPairs.length} legacy 301s written to dist/`
    );
};

run().catch((error) => {
    console.error("prerender failed:", error);
    process.exit(1);
});
