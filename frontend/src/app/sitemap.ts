import type { MetadataRoute } from "next";

import { INDEXABLE_ROUTES } from "../data/seo";
import { absoluteUrl } from "../data/site";

/* ============================================================
   SITEMAP — /sitemap.xml, generated at build time.

   This replaced scripts/generate-sitemap.mjs, which wrote
   public/sitemap.xml before every Vite build. Same source, same
   rules: it reads INDEXABLE_ROUTES from src/data/seo.ts — the list
   the pages' metadata is built from — so adding a project to
   src/data/projects.ts puts it in the sitemap automatically.

   What deliberately never reaches it:
     · non-canonical hosts (everything is built from SITE_URL)
     · localhost or preview URLs
     · query-string variants
     · the 404 page, which is noindex
     · draft articles (INDEXABLE_ROUTES holds published ones only)
     · legacy redirect paths — a sitemap lists destinations, not
       the old URLs that bounce to them

   Blog posts are listed by the backend's own /sitemap.xml, which
   reads them from the database (see backend/server.js).
   ============================================================ */

/* Build date, not request time — a lastmod that changes whether or not
   the page changed trains crawlers to ignore it. */
const lastModified = new Date().toISOString().slice(0, 10);

export default function sitemap(): MetadataRoute.Sitemap {
    const seen = new Set<string>();

    return [...INDEXABLE_ROUTES, {path:"/gallery",changefreq:"monthly" as const, priority:0.6}].flatMap((route) => {
        const url = absoluteUrl(route.path);
        if (seen.has(url)) return [];
        seen.add(url);
        return [
            {
                url,
                lastModified,
                changeFrequency: route.changefreq ?? "monthly",
                priority: Number(route.priority ?? "0.5"),
            },
        ];
    });
}
