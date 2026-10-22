import { LEGAL_NAME, AREAS_SERVED } from "../../data/site";
import type { BlogSeo, BlogSeoSection } from "../../types/blog";

/* ============================================================
   BlogSeoStudio / defaults.ts — the shape of `blog.seoData`.

   Mirrors the JSON documented in backend/server.js next to
   `parseSeoData`. Every field starts empty/false — nothing here
   invents a fact about the company or a project (see item #23 of
   the brief: no auto-claimed approvals, RERA, returns, etc.). The
   one exception is `geo.entity`, defaulted to the company's own
   legal name from data/site.ts, which is not a claim about a
   project — it is just "who wrote this", already established
   site-wide.
   ============================================================ */

export const ROBOTS_OPTIONS = [
    "index, follow",
    "noindex, follow",
    "index, nofollow",
    "noindex, nofollow",
];

export const SEARCH_INTENT_OPTIONS = [
    "Informational",
    "Commercial Investigation",
    "Transactional",
    "Navigational",
    "Local",
];

export const AUDIENCE_SUGGESTIONS = [
    "First-time plot buyers",
    "Home buyers",
    "Real estate investors",
    "NRIs",
    "Local buyers",
];

export const LOCATION_OPTIONS = [...AREAS_SERVED, "Andhra Pradesh"];

export const TWITTER_CARD_OPTIONS = ["summary_large_image", "summary"];

export const LINK_TYPE_OPTIONS = ["contextual", "related", "call-to-action", "resource"];

export const REL_OPTIONS = ["follow", "nofollow", "sponsored", "ugc"];

export const uid = () =>
    (typeof crypto !== "undefined" && crypto.randomUUID)
        ? crypto.randomUUID()
        : `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export const defaultSeoState = (): BlogSeo => ({
    seo: {
        seoTitle: "",
        focusKeyword: "",
        secondaryKeywords: [],
        longTailKeywords: [],
        canonicalUrl: "",
        robots: "index, follow",
    },
    aeo: {
        primaryQuestion: "",
        shortAnswer: "",
        faqs: [],
    },
    geo: {
        entity: LEGAL_NAME,
        locations: [],
        topics: [],
        keyFacts: [],
    },
    author: {
        name: "",
        role: "",
        bio: "",
        image: "",
        reviewerName: "",
        reviewerRole: "",
        publishedDate: "",
        updatedDate: "",
        reviewDate: "",
    },
    localSeo: {
        primaryLocation: "",
        secondaryLocations: [],
        nearbyLocations: [],
        localKeywords: [],
    },
    links: {
        internal: [],
        external: [],
    },
    image: {
        alt: "",
        title: "",
        caption: "",
        description: "",
    },
    social: {
        ogTitle: "",
        ogDescription: "",
        ogImage: "",
        twitterTitle: "",
        twitterDescription: "",
        twitterImage: "",
        twitterCard: "summary_large_image",
    },
    intent: {
        searchIntent: "Informational",
        audience: [],
    },
    schema: {
        generateFaqSchema: true,
        generateBreadcrumbSchema: true,
    },
});

/** Merge a possibly-partial/older seo object (or null, for posts saved
 *  before this feature existed) over the current defaults, one level
 *  deep per section — so a post missing e.g. `intent` entirely still
 *  gets a safe default there without losing whatever `aeo` it does have. */
export const withSeoDefaults = (stored: Partial<BlogSeo> | null | undefined): BlogSeo => {
    const base = defaultSeoState();
    if (!stored || typeof stored !== "object") return base;
    const merged: BlogSeo = { ...base };
    /* One section at a time, typed by its own key, so each section can
       only ever be merged with a stored value of the same shape. */
    const mergeSection = <K extends BlogSeoSection>(key: K) => {
        const value = stored[key];
        if (value && typeof value === "object" && !Array.isArray(value)) {
            merged[key] = { ...base[key], ...value };
        }
    };
    (Object.keys(base) as BlogSeoSection[]).forEach(mergeSection);
    return merged;
};
