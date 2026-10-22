import { cache } from "react";
import { notFound } from "next/navigation";

import JsonLd from "../../../components/JsonLd";
import BlogDetail from "../../../views/Blogdetail";
import {
    absoluteUrl,
    blogPostingLd,
    breadcrumbLd,
    faqLd,
    graph,
    organizationLd,
    webPageLd,
    websiteLd,
} from "../../../data/site";
import {
    cleanSlug,
    fetchBlog,
    fetchPublishedBlogs,
    forClient,
    relatedBlogs,
    sanitizeBlogHtml,
} from "../../../lib/blogs";
import { DEFAULT_ROBOTS, pageMetadata } from "../../../lib/metadata";
import type { Blog } from "../../../types/blog";
import type { JsonLdNode } from "../../../types/seo";

/* /blog/:permalink — and /blog/<category>/<title>, since permalinks
   are built as category/title, which is why this is a catch-all.

   Rendered per request against the Express API (responses cached for a
   minute in src/lib/blogs.ts). A permalink the API does not know is a
   real 404 rendered by ./not-found.tsx; an API that cannot be reached
   is an error, handled by src/app/error.tsx, not a false "not found".

   There is deliberately no loading.tsx here. A loading boundary streams
   the page shell — and with it a 200 status — before the post has been
   looked up, so an unknown permalink could only ever answer 200. */
export const dynamic = "force-dynamic";

const decodeSegment = (segment: string) => {
    try {
        return decodeURIComponent(segment);
    } catch {
        return segment; // a stray "%" — use the segment as typed
    }
};

const slugFrom = (segments: string[]) => cleanSlug(segments.map(decodeSegment).join("/"));

/* generateMetadata and the page both need the post; cache() makes that
   one API call per request rather than two. */
const loadBlog = cache(async (slug: string) => fetchBlog(slug));

const publishedFaqs = (blog: Blog) =>
    (blog.seo?.aeo?.faqs || []).filter((f) => f.q?.trim() && f.a?.trim());

/* Complete JSON-LD graph for this post — organisation + website
   (every page carries these, per data/site.ts), the WebPage node,
   a BreadcrumbList mirroring the visible trail, the BlogPosting node
   built from exactly what the admin entered, and an FAQPage node ONLY
   when the admin actually added FAQs and left "Generate FAQPage
   schema" on — never fabricated. */
const blogGraph = (blog: Blog, slug: string): JsonLdNode => {
    const seo = blog.seo || null;
    const path = `/blog/${slug}`;
    const trail = [
        { name: "Home", path: "/" },
        { name: "Blogs", path: "/blogs" },
        { name: blog.title },
    ];
    const faqs = publishedFaqs(blog);
    const wantsFaqSchema = seo?.schema?.generateFaqSchema !== false && faqs.length > 0;
    const wantsBreadcrumbSchema = seo?.schema?.generateBreadcrumbSchema !== false;
    const crumbs = wantsBreadcrumbSchema ? breadcrumbLd(trail) : null;

    return graph(
        organizationLd(),
        websiteLd(),
        webPageLd({
            path,
            title: seo?.seo?.seoTitle || blog.title,
            description: blog.metaDescription ?? "",
            breadcrumb: crumbs ? { "@id": `${absoluteUrl(path)}#breadcrumb` } : null,
        }),
        crumbs ? { ...crumbs, "@id": `${absoluteUrl(path)}#breadcrumb` } : null,
        blogPostingLd(blog, seo),
        wantsFaqSchema ? faqLd(faqs.map((f) => ({ q: f.q, a: f.a }))) : null
    );
};

export const generateMetadata = async ({ params }: PageProps<"/blog/[...slug]">) => {
    const slug = slugFrom((await params).slug);
    const blog = await loadBlog(slug);
    if (!blog) return {};

    const seo = blog.seo || null;
    const keywords = (blog.keywords ?? "")
        .split(",")
        .map((keyword) => keyword.trim())
        .filter(Boolean);

    return pageMetadata({
        title: seo?.seo?.seoTitle || blog.title,
        description: blog.metaDescription || "Read this article on the Sri Alakananda Townships blog.",
        path: `/blog/${slug}`,
        image: blog.image || undefined,
        imageAlt: seo?.image?.alt || blog.title,
        type: "article",
        robots: seo?.seo?.robots || DEFAULT_ROBOTS,
        keywords,
    });
};

export default async function BlogPostPage({ params }: PageProps<"/blog/[...slug]">) {
    const slug = slugFrom((await params).slug);
    const blog = await loadBlog(slug);
    if (!blog) notFound();

    /* Related posts are a nice-to-have; the article itself already
       loaded, so a failure here only drops the row. */
    const related = await fetchPublishedBlogs()
        .then((all) => relatedBlogs(blog, all).map(forClient))
        .catch(() => []);

    return (
        <>
            <JsonLd data={blogGraph(blog, slug)} />
            <BlogDetail
                blog={forClient(blog)}
                html={sanitizeBlogHtml(blog.description)}
                relatedBlogs={related}
            />
        </>
    );
}
