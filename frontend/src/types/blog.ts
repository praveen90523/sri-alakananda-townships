/* ============================================================
   BLOG TYPES — the contract with backend/server.js.

   `Blog` is one row of the `blogs` table as the API returns it:
   GET /api/blogs, GET /api/admin/blogs and GET /api/blog/:slug.
   The backend parses the stored `seoData` JSON column into `seo`
   (null for posts saved before the SEO studio existed) and never
   sends the raw string.

   `BlogSeo` mirrors the object documented next to `parseSeoData`
   in backend/server.js and built by BlogSeoStudio/defaults.ts.
   Every key is optional on a stored post — older rows carry only
   what existed when they were saved — so readers go through
   withSeoDefaults() or optional chaining.
   ============================================================ */

export type BlogStatus = "draft" | "published" | string;

export interface Blog {
    id: number;
    title: string;
    permalink: string;
    metaDescription?: string | null;
    description?: string | null;
    category?: string | null;
    image?: string | null;
    keywords?: string | null;
    status?: BlogStatus | null;
    createdAt?: string | null;
    updatedAt?: string | null;
    seo?: Partial<BlogSeo> | null;
}

export interface FaqItem {
    id: string;
    q: string;
    a: string;
}

export interface KeyFact {
    id: string;
    label: string;
    value: string;
}

export interface InternalLink {
    id: string;
    anchor: string;
    url: string;
    type: string;
}

export interface ExternalLink {
    id: string;
    anchor: string;
    url: string;
    source: string;
    description: string;
    rel: string;
}

export interface BlogSeo {
    seo: {
        seoTitle: string;
        focusKeyword: string;
        secondaryKeywords: string[];
        longTailKeywords: string[];
        canonicalUrl: string;
        robots: string;
    };
    aeo: {
        primaryQuestion: string;
        shortAnswer: string;
        faqs: FaqItem[];
    };
    geo: {
        entity: string;
        locations: string[];
        topics: string[];
        keyFacts: KeyFact[];
    };
    author: {
        name: string;
        role: string;
        bio: string;
        image: string;
        reviewerName: string;
        reviewerRole: string;
        publishedDate: string;
        updatedDate: string;
        reviewDate: string;
    };
    localSeo: {
        primaryLocation: string;
        secondaryLocations: string[];
        nearbyLocations: string[];
        localKeywords: string[];
    };
    links: {
        internal: InternalLink[];
        external: ExternalLink[];
    };
    image: {
        alt: string;
        title: string;
        caption: string;
        description: string;
    };
    social: {
        ogTitle: string;
        ogDescription: string;
        ogImage: string;
        twitterTitle: string;
        twitterDescription: string;
        twitterImage: string;
        twitterCard: string;
    };
    intent: {
        searchIntent: string;
        audience: string[];
    };
    schema: {
        generateFaqSchema: boolean;
        generateBreadcrumbSchema: boolean;
    };
}

export type BlogSeoSection = keyof BlogSeo;

/** How an SEO studio section reports an edit: a partial patch of its
 *  own slice, merged into `seo[section]` by BlogSeoStudio. */
export type SeoPatch<K extends BlogSeoSection> = (patch: Partial<BlogSeo[K]>) => void;

/** Response body of POST /api/login. */
export interface LoginResponse {
    success: boolean;
    token?: string;
    message?: string;
}

/** Response body of the create / update / delete blog endpoints. */
export interface MutationResponse {
    success: boolean;
    message?: string;
    error?: string;
}

/** The basic post fields the SEO studio reads from the admin form —
 *  sections 1 and 2 of the Create Post page. `image` is the preview
 *  URL (a blob: URL for a fresh upload) or "" when there is none. */
export interface BlogCoreFields {
    title: string;
    permalink: string;
    metaDescription: string;
    description: string;
    category: string;
    keywords: string;
    image: string;
}
