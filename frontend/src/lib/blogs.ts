import sanitizeHtml from "sanitize-html";

import { serverApiUrl } from "./api";
import type { Blog } from "../types/blog";

/* ============================================================
   BLOG DATA — server-side reads from the Express API.

   Used by the /blogs and /blog/[...slug] pages, which render on the
   server so a post's title, description, image and article body are
   in the HTML a crawler or a WhatsApp link preview receives. The
   Vite SPA fetched these in the browser, so only crawlers that run
   JavaScript ever saw them.

   Responses are cached for REVALIDATE_SECONDS: a post saved in the
   admin panel appears within a minute, and a burst of traffic does
   not become a burst of database queries.

   Endpoints and payloads are exactly the ones the SPA used —
   GET /api/blogs and GET /api/blog/:slug — and nothing here writes.
   ============================================================ */

const REVALIDATE_SECONDS = 60;

export class BlogApiError extends Error {}

const isBlog = (value: unknown): value is Blog =>
    typeof value === "object" &&
    value !== null &&
    typeof (value as Blog).title === "string" &&
    typeof (value as Blog).permalink === "string";

/** Strip any leading slash or "blog/" prefix an admin typed into a permalink. */
export const cleanSlug = (raw: string | null | undefined): string =>
    raw ? raw.replace(/^\/+/, "").replace(/^blog\//, "") : "";

const getJson = async (path: string): Promise<{ status: number; body: unknown }> => {
    let res: Response;
    try {
        res = await fetch(`${serverApiUrl()}${path}`, {
            next: { revalidate: REVALIDATE_SECONDS },
        });
    } catch (cause) {
        throw new BlogApiError(`Blog API unreachable at ${serverApiUrl()}`, { cause });
    }
    if (res.status === 404) return { status: 404, body: null };
    if (!res.ok) throw new BlogApiError(`Blog API ${path} answered ${res.status}`);
    try {
        return { status: res.status, body: await res.json() };
    } catch (cause) {
        throw new BlogApiError(`Blog API ${path} returned invalid JSON`, { cause });
    }
};

const byNewest = (a: Blog, b: Blog) =>
    new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime();

/** Every published post, newest first. Throws BlogApiError when the API is down. */
export const fetchPublishedBlogs = async (): Promise<Blog[]> => {
    const { body } = await getJson("/api/blogs");
    return Array.isArray(body)
        ? body.filter(isBlog).filter((blog) => blog.status === "published").sort(byNewest)
        : [];
};

/** One post by permalink, or null when it does not exist. */
export const fetchBlog = async (slug: string): Promise<Blog | null> => {
    const safeSlug = cleanSlug(slug);
    if (!safeSlug) return null;
    const { status, body } = await getJson(`/api/blog/${encodeURI(safeSlug)}`);
    return status === 404 || !isBlog(body) ? null : body;
};

/* The same allow-list backend/server.js applies when a post is saved
   (sanitizeBlogHtml), applied again before the HTML is rendered. The
   SPA did this second pass with DOMPurify, which needs a browser DOM
   and so cannot run during server rendering; sanitize-html is the
   library the backend already uses, so the two passes agree exactly. */
export const sanitizeBlogHtml = (html: string | null | undefined): string =>
    sanitizeHtml(String(html || ""), {
        allowedTags: [
            "h1", "h2", "h3", "p", "br", "hr",
            "strong", "b", "em", "i", "u", "s", "strike", "del", "mark", "code", "pre",
            "ul", "ol", "li", "blockquote", "a", "img",
            "table", "thead", "tbody", "tr", "th", "td", "span",
        ],
        allowedAttributes: {
            a: ["href", "target", "rel"],
            img: ["src", "alt", "title", "width", "height", "loading"],
            span: ["style"],
            p: ["style"],
            h1: ["style"], h2: ["style"], h3: ["style"],
            "*": ["class"],
        },
        allowedStyles: {
            "*": { "text-align": [/^left$/, /^center$/, /^right$/, /^justify$/] },
        },
        allowedSchemes: ["http", "https", "mailto", "tel"],
        allowProtocolRelative: false,
        transformTags: {
            a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }, true),
        },
    });

/**
 * A post as it may be handed to a Client Component. Props of a Client
 * Component are serialised into the page, so the raw `description` HTML
 * must never travel that way — sanitised or not, the listing cards only
 * ever show it as plain text. This strips it to that text on the server.
 */
export const forClient = (blog: Blog): Blog => ({
    ...blog,
    description: sanitizeHtml(String(blog.description || ""), {
        allowedTags: [],
        allowedAttributes: {},
    }),
});

/** Posts in the same category as `blog`, excluding it — the "Related Articles" row. */
export const relatedBlogs = (blog: Blog, all: Blog[], limit = 3): Blog[] =>
    all
        .filter(
            (other) =>
                other.category === blog.category &&
                cleanSlug(other.permalink) !== cleanSlug(blog.permalink)
        )
        .slice(0, limit);
