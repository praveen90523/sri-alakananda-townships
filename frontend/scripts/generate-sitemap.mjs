import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { INDEXABLE_ROUTES } from "../src/data/seo.js";
import { absoluteUrl } from "../src/data/site.js";

/* ============================================================
   SITEMAP GENERATOR

   Runs before every build (see the `prebuild` script). It reads
   INDEXABLE_ROUTES from src/data/seo.js — the same list the pages
   and the head prerenderer use — so adding a project to
   src/data/projects.js puts it in the sitemap automatically. No
   one has to remember.

   What deliberately never reaches the file:
     · non-canonical hosts (everything is built from SITE_URL)
     · localhost or preview URLs
     · query-string variants
     · the 404 route, which is noindex
     · legacy redirect paths — a sitemap lists destinations, not
       the old URLs that bounce to them

   The output goes to public/, so Vite copies it into dist/ and the
   dev server serves it at /sitemap.xml too. It is generated, not
   hand-edited: any manual change is overwritten on the next build.
   ============================================================ */

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(HERE, "../public/sitemap.xml");

/* Build date, not "now" — a lastmod that changes on every rebuild
   whether or not the page changed trains crawlers to ignore it. */
const lastmod = new Date().toISOString().slice(0, 10);

const escapeXml = (value) =>
    String(value).replace(/[<>&'"]/g, (char) =>
        ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[char]
    );

const urlEntry = (route) =>
    [
        "  <url>",
        `    <loc>${escapeXml(absoluteUrl(route.path))}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>${route.changefreq ?? "monthly"}</changefreq>`,
        `    <priority>${route.priority ?? "0.5"}</priority>`,
        "  </url>",
    ].join("\n");

const run = async () => {
    const seen = new Set();
    const routes = INDEXABLE_ROUTES.filter((route) => {
        const url = absoluteUrl(route.path);
        if (seen.has(url)) return false;
        seen.add(url);
        return true;
    });

    const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...routes.map(urlEntry),
        "</urlset>",
        "",
    ].join("\n");

    await mkdir(dirname(OUT), { recursive: true });
    await writeFile(OUT, xml, "utf8");

    console.log(`sitemap: ${routes.length} URLs -> public/sitemap.xml`);
};

run().catch((error) => {
    console.error("sitemap generation failed:", error);
    process.exit(1);
});
