import type { FaqEntry } from "./project";
import type { Article } from "./article";

/* ============================================================
   SEO TYPES — route metadata and JSON-LD.
   ============================================================ */

export interface Crumb {
    name: string;
    path?: string;
}

/** One entry in INDEXABLE_ROUTES (src/data/seo.ts). */
export interface RouteSeo {
    path: string;
    title: string;
    description: string;
    breadcrumb?: Crumb[];
    image?: string | null;
    imageAlt?: string;
    heroImage?: string | null;
    priority?: string;
    changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
    faqs?: FaqEntry[] | null;
    article?: Article;
}

/** A schema.org node. JSON-LD is open-ended by design, so values are
 *  any JSON — but never `undefined`-only objects or functions. */
export type JsonLdValue =
    | string
    | number
    | boolean
    | null
    | undefined
    | JsonLdValue[]
    | { [key: string]: JsonLdValue };

export type JsonLdNode = { [key: string]: JsonLdValue };
