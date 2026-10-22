import Blogs from "../../views/Blogs";
import { BlogApiError, fetchPublishedBlogs, forClient } from "../../lib/blogs";
import { pageMetadata } from "../../lib/metadata";
import type { Blog } from "../../types/blog";

/* Rendered per request (with the API response cached for a minute in
   src/lib/blogs.ts), so a build never depends on the backend being up
   and a newly published post appears without a rebuild. */
export const dynamic = "force-dynamic";

const loadBlogs = async (): Promise<{ blogs: Blog[]; loadFailed: boolean }> => {
    try {
        return { blogs: await fetchPublishedBlogs(), loadFailed: false };
    } catch (error) {
        if (!(error instanceof BlogApiError)) throw error;
        console.error("[blogs]", error.message);
        return { blogs: [], loadFailed: true };
    }
};

/* The SPA appended a <meta name="keywords"> built from every post's
   keywords once the list had loaded; the same list is now part of the
   server-rendered head. */
export const generateMetadata = async () => {
    const { blogs } = await loadBlogs();
    const keywords = blogs
        .flatMap((blog) => (blog.keywords ?? "").split(","))
        .map((keyword) => keyword.trim())
        .filter(Boolean);

    return pageMetadata({
        title: "Blog & Insights | Sri Alakananda Townships",
        description:
            "Read the latest articles, layout updates, and property buying guidance from Sri Alakananda Townships Pvt. Ltd.",
        path: "/blogs",
        keywords,
    });
};

export default async function BlogsPage() {
    const { blogs, loadFailed } = await loadBlogs();
    return <Blogs blogs={blogs.map(forClient)} loadFailed={loadFailed} />;
}
