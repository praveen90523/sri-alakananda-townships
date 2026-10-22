import { readFile, readdir } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
if (typeof process.loadEnvFile === "function") {
    try {
        process.loadEnvFile(join(ROOT, ".env"));
    } catch {
        // .env loaded by runner or not present
    }
}

import { INDEXABLE_ROUTES, fullGraphForPath } from "../src/data/seo";
import { SITE_URL, absoluteUrl } from "../src/data/site";
import { LEGACY_PROJECT_PATHS, PROJECTS } from "../src/data/projects";
/* This script runs in Node, never in the browser, so it is the one
   place that may read the client product-sheet record. The two checks
   it powers are the guard rails on that file: that the slice the site
   publishes still matches it, and that the rest of it is nowhere in the
   shipped bundle. */
import { PUBLISHABLE_PLOT_SIZES } from "../src/data/clientData";
import { PLOT_SIZE_EXAMPLES } from "../src/data/plotSizeExamples";
import sitemap from "../src/app/sitemap";
import nextConfig from "../next.config";
import type { JsonLdNode } from "../src/types/seo";

/* ============================================================
   SEO CHECK — `npm run seo:check`

   Turns the review checklist into assertions that fail loudly, so
   a regression shows up in a command rather than in Search Console
   six weeks later. Run it after `npm run build`; it reads both the
   source data and the emitted .next/ output.

   Ported from scripts/seo-check.mjs with the Next.js migration.
   The data checks are unchanged. The output checks now read what
   Next.js builds — prerendered HTML in .next/server/app, client
   chunks in .next/static — and call the real sitemap() and
   redirects() functions instead of reading files the Vite build
   generated (public/sitemap.xml, dist/_redirects).
   ============================================================ */

const NEXT = join(ROOT, ".next");

interface Result {
    name: string;
    ok: boolean;
    detail: string;
}

const results: Result[] = [];
const check = (name: string, ok: unknown, detail = "") =>
    results.push({ name, ok: Boolean(ok), detail });

const read = async (path: string): Promise<string | null> => {
    try {
        return await readFile(path, "utf8");
    } catch {
        return null;
    }
};

const listFiles = async (dir: string): Promise<string[]> => {
    const entries = await readdir(dir, { withFileTypes: true }).catch(() => []);
    const nested = await Promise.all(
        entries.map((entry) =>
            entry.isDirectory() ? listFiles(join(dir, entry.name)) : Promise.resolve([join(dir, entry.name)])
        )
    );
    return nested.flat();
};

const graphNodes = (path: string): JsonLdNode[] => {
    const nodes = fullGraphForPath(path)?.["@graph"];
    return Array.isArray(nodes) ? (nodes as JsonLdNode[]) : [];
};

/* Text as it appears inside a server-rendered <title> or attribute. */
const htmlEscape = (value: string) =>
    value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* Routes rendered per request — there is no prerendered file to read,
   so their head is checked through the same metadata function instead.
   /projects renders per request because its filters are in the URL. */
const PER_REQUEST_ROUTES = new Set(["/projects"]);

/* Real pages that are deliberately not in INDEXABLE_ROUTES (and so not
   in the sitemap) but are valid redirect targets. */
const UNLISTED_PAGES = new Set(["/privacy-policy", "/terms"]);

/* The URL forms a page's og:url may take. Next.js writes the home page
   as the bare origin, without the trailing slash absoluteUrl("/") has;
   for the root, an empty path and "/" are the same URL (RFC 3986 §6.2.3),
   so both are accepted there and only there. */
const ogUrlForms = (path: string) =>
    path === "/" ? [absoluteUrl("/"), SITE_URL] : [absoluteUrl(path)];

const run = async () => {
    /* ---------- Metadata uniqueness ---------- */
    const titles = INDEXABLE_ROUTES.map((r) => r.title);
    const descriptions = INDEXABLE_ROUTES.map((r) => r.description);
    const dupeTitles = titles.filter((t, i) => titles.indexOf(t) !== i);
    const dupeDescs = descriptions.filter((d, i) => descriptions.indexOf(d) !== i);

    check("Every route has a unique <title>", dupeTitles.length === 0, dupeTitles.join(" | "));
    check("Every route has a unique description", dupeDescs.length === 0, dupeDescs.join(" | "));
    check(
        "Every route has a non-empty title and description",
        INDEXABLE_ROUTES.every((r) => r.title?.trim() && r.description?.trim())
    );
    /* Filter states are UI, not pages.
       /projects?city=…&status=…&type=… is a view of one page, and the
       canonical it emits is built from the ROUTE ENTRY's path — see
       src/lib/metadata.ts — so every filtered view already collapses to
       /projects. Nothing guarded that, though: registering a route whose
       path carried a query string, or building the canonical from the
       live URL, would silently mint a duplicate landing page for every
       filter combination. This asserts the invariant instead of trusting
       it. */
    check(
        "No indexable route path carries a query string",
        INDEXABLE_ROUTES.every((r) => !r.path.includes("?")),
        INDEXABLE_ROUTES.filter((r) => r.path.includes("?")).map((r) => r.path).join(" | ")
    );
    check(
        "No title exceeds 65 characters",
        titles.every((t) => t.length <= 65),
        titles.filter((t) => t.length > 65).join(" | ")
    );
    /* Google truncates a description around 155-160 characters on desktop
       and less on mobile. A description that ends mid-clause reads as
       carelessness in the one place a searcher is deciding whether to
       click, so 165 is the ceiling and the build enforces it. */
    check(
        "No description exceeds 165 characters",
        descriptions.every((d) => d.length <= 165),
        descriptions
            .filter((d) => d.length > 165)
            .map((d) => `${d.length}: ${d.slice(0, 60)}…`)
            .join(" | ")
    );

    /* ---------- Canonical hygiene ---------- */
    check("Canonical origin uses https and www", /^https:\/\/www\./.test(SITE_URL));
    check(
        "No canonical carries a trailing slash except the home page",
        INDEXABLE_ROUTES.every((r) => {
            const url = absoluteUrl(r.path);
            return r.path === "/" ? url.endsWith("/") : !url.endsWith("/");
        })
    );
    check(
        "No route metadata mentions localhost or a preview host",
        !JSON.stringify(INDEXABLE_ROUTES).match(/localhost|127\.0\.0\.1|\.vercel\.app|\.netlify\.app/i)
    );

    /* ---------- Structured data ---------- */
    let graphsOk = true;
    let graphDetail = "";
    for (const route of INDEXABLE_ROUTES) {
        const graph = fullGraphForPath(route.path);
        const nodes = graph?.["@graph"];
        if (!graph || !Array.isArray(nodes) || nodes.length === 0) {
            graphsOk = false;
            graphDetail = route.path;
            break;
        }
        try {
            JSON.parse(JSON.stringify(graph));
        } catch {
            graphsOk = false;
            graphDetail = route.path;
            break;
        }
        const undefinedValue = JSON.stringify(graph).includes("undefined");
        if (undefinedValue) {
            graphsOk = false;
            graphDetail = `${route.path} contains an undefined value`;
            break;
        }
    }
    check("Every route emits valid, serialisable JSON-LD", graphsOk, graphDetail);

    check(
        "No fabricated review, rating or price properties in any graph",
        !INDEXABLE_ROUTES.some((r) =>
            /"(aggregateRating|review|ratingValue|priceRange|offers)"/.test(
                JSON.stringify(fullGraphForPath(r.path))
            )
        )
    );

    /* FAQ markup must correspond to FAQs the page actually renders. */
    check(
        "Every FAQPage node has at least two question/answer pairs",
        INDEXABLE_ROUTES.every((r) => {
            const faq = graphNodes(r.path).find((n) => n["@type"] === "FAQPage");
            return !faq || (Array.isArray(faq.mainEntity) && faq.mainEntity.length >= 2);
        })
    );

    /* ---------- Project data still intact ---------- */
    /* L.P. number and extent are required: every layout has both, from
       a source, and a project page without them is not worth publishing.

       Plot-size range is NOT required, and deliberately so. This check
       used to demand it, which is an assertion about our data-entry
       tidiness dressed up as an assertion about quality — and it pushed
       in exactly the wrong direction, because the way to satisfy it on a
       layout with no confirmed range is to publish an unconfirmed one.
       Sri Lakshmi Narasimha Nagar has no uniform plot size and no
       client-confirmed range, so it publishes none; the page answers the
       question in words instead. A missing field is a correct state.

       What IS still enforced is that a published range is never empty or
       malformed — a project may omit `size`, but it may not carry a
       broken one. */
    check(
        "Every project publishes an L.P. number and total extent",
        PROJECTS.every((p) => p.lpNo && p.extent),
        PROJECTS.filter((p) => !(p.lpNo && p.extent)).map((p) => p.slug).join(", ")
    );
    check(
        "Any published plot-size range is well formed",
        PROJECTS.every((p) => p.size === null || /\d/.test(p.size)),
        PROJECTS.filter((p) => p.size !== null && !/\d/.test(p.size)).map((p) => p.slug).join(", ")
    );
    check(
        "Every project carries its official survey numbers",
        PROJECTS.every((p) => p.surveyNumbers),
        PROJECTS.filter((p) => !p.surveyNumbers).map((p) => p.slug).join(", ")
    );

    /* ---------- Client product-sheet handling ----------
       src/data/clientData.ts records what the client's team supplied in
       September 2026. Exactly one slice of it is publishable, and it is
       mirrored by hand into src/data/plotSizeExamples.ts so that the app
       can import the slice without importing the record. Two things can
       go wrong with that arrangement, and both are checked here. */
    check(
        "Published plot-size examples match the client record",
        JSON.stringify(PLOT_SIZE_EXAMPLES) === JSON.stringify(PUBLISHABLE_PLOT_SIZES),
        `published: ${Object.keys(PLOT_SIZE_EXAMPLES).join(", ") || "none"} | ` +
            `record: ${Object.keys(PUBLISHABLE_PLOT_SIZES).join(", ") || "none"}`
    );

    /* ---------- Emitted files ---------- */

    /* Commercial and availability material the site deliberately does
       not publish must not be in the payload either. "Not rendered" is
       not the same as "not shipped": a derived export in clientData.js
       once kept the whole record alive and put booking amounts, named
       lenders and vacant counts into the browser bundle, where View
       Source finds them. This asserts they are gone and stay gone —
       across every client chunk Next.js emits. */
    const chunkFiles = (await listFiles(join(NEXT, "static"))).filter((f) => f.endsWith(".js"));
    let bundleText = "";
    for (const file of chunkFiles) bundleText += (await read(file)) ?? "";
    const LEAK_MARKERS = [
        "CIBIL",
        "Parimala",
        "Tata Capital",
        "bookingAmount",
        "govtValue",
        "vacantPlots",
        "Lakhs",
    ];
    const leaked = LEAK_MARKERS.filter((marker) => bundleText.includes(marker));
    check(
        "No unpublished commercial or availability data in the JS bundle",
        bundleText.length > 0 && leaked.length === 0,
        bundleText.length === 0 ? "bundle not found — run `npm run build` first" : leaked.join(", ")
    );

    check(
        "The client product-sheet record is not imported by the app",
        !bundleText.includes("client-supplied-needs-verification"),
        "clientData.ts reached the browser bundle"
    );

    const robots = await read(join(ROOT, "public", "robots.txt"));
    check("robots.txt is served", robots !== null);
    if (robots) {
        check("robots.txt points at the sitemap", robots.includes(`${SITE_URL}/sitemap.xml`));
        check("robots.txt does not block the JS/CSS bundles", !/Disallow:\s*\/(_next|assets)/i.test(robots));
        check("robots.txt has no blanket Disallow", !/Disallow:\s*\/\s*$/m.test(robots));
    }

    const locs = sitemap().map((entry) => entry.url);
    check(
        "Sitemap covers every indexable route",
        INDEXABLE_ROUTES.every((r) => locs.includes(absoluteUrl(r.path))),
        INDEXABLE_ROUTES.filter((r) => !locs.includes(absoluteUrl(r.path)))
            .map((r) => r.path)
            .join(", ")
    );
    check("Sitemap contains no duplicate URLs", new Set(locs).size === locs.length);
    check(
        "Sitemap contains no localhost, query-string or non-canonical URLs",
        locs.every((l) => l.startsWith(`${SITE_URL}/`) && !l.includes("?"))
    );
    check("Sitemap excludes the 404 route", !locs.some((l) => l.endsWith("/404")));

    /* ---------- Server-rendered heads ----------
       The point of the old prerender step, now done by Next.js: a crawler
       that never runs JavaScript must find the route's own title and
       og:url in the HTML. Every statically built route is read from
       .next/server/app. */
    let headsOk = true;
    let headsDetail = "";
    const appDir = join(NEXT, "server", "app");
    for (const route of INDEXABLE_ROUTES) {
        if (PER_REQUEST_ROUTES.has(route.path)) continue;
        const relative = route.path === "/" ? "index.html" : `${route.path.replace(/^\/+/, "")}.html`;
        const html = await read(join(appDir, relative));
        if (!html) {
            headsOk = false;
            headsDetail = `missing .next/server/app/${relative} — run \`npm run build\` first`;
            break;
        }
        if (!html.includes(`<title>${htmlEscape(route.title)}</title>`)) {
            headsOk = false;
            headsDetail = `${relative} has no server-rendered title`;
            break;
        }
        if (!ogUrlForms(route.path).some((url) => html.includes(`property="og:url" content="${url}"`))) {
            headsOk = false;
            headsDetail = `${relative} has no og:url`;
            break;
        }
    }
    check("Every static route has a server-rendered <head> for non-JS crawlers", headsOk, headsDetail);

    const notFound = await read(join(appDir, "_not-found.html"));
    check("The 404 page is emitted and noindex", notFound?.includes("noindex"));

    /* ---------- Redirects ---------- */
    const redirects = (await nextConfig.redirects?.()) ?? [];
    const permanent = redirects.filter((r) => "statusCode" in r && r.statusCode === 301);
    const sources = new Set(permanent.map((r) => r.source));

    check(
        "Every legacy project URL has a 301 to its canonical path",
        Object.keys(LEGACY_PROJECT_PATHS).every(
            (slug) =>
                INDEXABLE_ROUTES.some((r) => r.path === `/projects/${slug}`) ||
                sources.has(`/projects/${slug}`)
        )
    );
    check(
        "No redirect chains (a 301 target is never itself a source)",
        permanent.every((r) => !sources.has(r.destination)),
        permanent.filter((r) => sources.has(r.destination)).map((r) => r.source).join(", ")
    );
    const isRealPage = (path: string) =>
        UNLISTED_PAGES.has(path) || INDEXABLE_ROUTES.some((route) => route.path === path);
    check(
        "Every 301 target is a real page",
        permanent.every((r) => isRealPage(r.destination)),
        permanent
            .filter((r) => !isRealPage(r.destination))
            .map((r) => `${r.source} -> ${r.destination}`)
            .join(", ")
    );
    check(
        "No catch-all redirect that would answer typos with a real page",
        !redirects.some((r) => r.source === "/:path*" || r.source === "/(.*)")
    );

    /* ---------- Report ---------- */
    const failures = results.filter((r) => !r.ok);
    for (const r of results) {
        console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.name}${r.detail ? `  — ${r.detail}` : ""}`);
    }
    console.log(`\n${results.length - failures.length}/${results.length} checks passed`);
    if (failures.length) process.exit(1);
};

run().catch((error) => {
    console.error("seo:check crashed:", error);
    process.exit(1);
});
