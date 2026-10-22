/* ============================================================
   ARTICLE TYPES — the Property Guide registry (src/data/articles.ts).
   ============================================================ */

export interface ArticleAuthor {
    name: string;
    type: string;
    id: string;
}

/* "subheading" and "list" are rendered by the article template but no
   published article uses them yet. */
export type ArticleBlock =
    | { type: "paragraph"; text: string }
    | { type: "heading"; text: string }
    | { type: "subheading"; text: string }
    | { type: "list"; items: string[] }
    | { type: "callout"; text: string };

export interface Article {
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    author: ArticleAuthor;
    publishedAt: string;
    updatedAt?: string;
    status: "published" | "draft";
    featured: boolean;
    heroImage: string | null;
    seoTitle?: string;
    metaDescription?: string;
    canonical?: string;
    readingTime: string;
    tags: string[];
    relatedProjects: string[];
    relatedLocations: string[];
    relatedArticles: string[];
    content: ArticleBlock[];
}

/* ============================================================
   LOCATION TYPES — the hubs under /locations (src/data/locations.ts).
   ============================================================ */

export interface StateLocation {
    slug: string;
    name: string;
    type: "state";
    path: string;
}

export interface CityLocation {
    slug: string;
    name: string;
    type: "city";
    state: string;
    path: string;
    lede: string;
    body: string[];
}

export type Location = StateLocation | CityLocation;
