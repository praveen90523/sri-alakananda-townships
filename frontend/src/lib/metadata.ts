import type { Metadata } from "next";

import {
    DEFAULT_OG_IMAGE,
    DEFAULT_OG_IMAGE_ALT,
    LEGAL_NAME,
    absoluteImage,
    absoluteUrl,
} from "../data/site";
import { getRouteSeo } from "../data/seo";

/* ============================================================
   PAGE METADATA — the one function that writes a page's <head>.

   This is what <Seo> did in the Vite app, moved onto the Next.js
   Metadata API. The tags and their values are the same; the
   difference is that they are now rendered on the server, so the
   crawlers that never run JavaScript — WhatsApp, Facebook,
   LinkedIn, X, Slack — read the real title, description and image
   straight from the HTML. scripts/prerender-head.mjs existed only
   to fake that for a client-rendered SPA and has been retired.

   Pages almost never call pageMetadata() by hand. They call

       export const metadata = routeMetadata("/projects");

   which reads the route's entry out of src/data/seo.ts — the same
   table the sitemap is built from — and that is what keeps titles
   unique and canonicals consistent.
   ============================================================ */

export const DEFAULT_ROBOTS =
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

export interface PageMetaInput {
    title: string;
    description: string;
    /** App path the canonical is built from — never the live URL, so a
     *  filtered /projects?city=… view still canonicalises to /projects. */
    path?: string;
    image?: string | null;
    imageAlt?: string;
    /** "website" for listings and static pages, "article" for posts. */
    type?: "website" | "article";
    /** Pass "noindex, follow" for pages that must stay out of the index. */
    robots?: string;
    keywords?: string[];
}

export const pageMetadata = ({
    title,
    description,
    path = "/",
    image,
    imageAlt,
    type = "website",
    robots = DEFAULT_ROBOTS,
    keywords,
}: PageMetaInput): Metadata => {
    const canonical = absoluteUrl(path);
    /* absoluteImage(), not the raw value: a crawler resolving og:image
       has no page context, so a relative path yields no preview card. */
    const ogImage = absoluteImage(image) ?? DEFAULT_OG_IMAGE;
    const ogImageAlt = imageAlt ?? (image ? title : DEFAULT_OG_IMAGE_ALT);

    return {
        /* `absolute` bypasses the layout's title template — every title in
           src/data/seo.ts already carries the brand suffix. */
        title: { absolute: title },
        description,
        alternates: { canonical },
        robots,
        ...(keywords?.length ? { keywords } : {}),
        openGraph: {
            type,
            siteName: LEGAL_NAME,
            locale: "en_IN",
            title,
            description,
            url: canonical,
            images: [{ url: ogImage, alt: ogImageAlt }],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [{ url: ogImage, alt: ogImageAlt }],
        },
    };
};

/**
 * Metadata for a path registered in INDEXABLE_ROUTES. `overrides`
 * covers the few pages that declare their own share image.
 */
export const routeMetadata = (
    path: string,
    overrides: Partial<PageMetaInput> = {}
): Metadata => {
    const route = getRouteSeo(path);
    if (!route) {
        throw new Error(`routeMetadata: "${path}" is not in INDEXABLE_ROUTES (src/data/seo.ts)`);
    }
    return pageMetadata({
        title: route.title,
        description: route.description,
        path: route.path,
        image: route.image,
        imageAlt: route.imageAlt,
        ...overrides,
    });
};
