"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Calendar, Tag } from "lucide-react";

import PageHero from "../components/PageHero";
import Breadcrumbs from "../components/Breadcrumbs";
import Reveal from "../components/Reveal";
import SiteVisitCta from "../components/SiteVisitCta";
import { DEFAULT_OG_IMAGE } from "../data/site";
import { formatBlogDate } from "../lib/format";
import type { Blog } from "../types/blog";

const FALLBACK_IMAGE = DEFAULT_OG_IMAGE;

/* ============================================================
   BLOG LISTING — the interactive half of /blogs.

   The posts arrive as props, fetched on the server by
   src/app/blogs/page.tsx (published only, newest first), so the
   list is in the HTML rather than appearing after a browser-side
   fetch. The keywords meta tag the SPA appended to <head> by hand
   is now part of that route's metadata. This component keeps the
   category filter and the image lightbox.

   `loadFailed` is set when the API could not be reached; the page
   then says so instead of claiming there are no articles.
   ============================================================ */

interface BlogsProps {
  blogs: Blog[];
  loadFailed?: boolean;
}

export default function Blogs({ blogs, loadFailed = false }: BlogsProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const categories = [
    "All",
    ...new Set(blogs.map((b) => b.category).filter((c): c is string => Boolean(c))),
  ];

  const filteredBlogs =
    selectedCategory === "All"
      ? blogs
      : blogs.filter((b) => b.category === selectedCategory);

  const handleReadMore = (blog: Blog) => {
    if (!blog.permalink) {
      console.error("Missing permalink", blog);
      return;
    }
    router.push(`/blog/${blog.permalink}`);
  };

  const openLightbox = (e: MouseEvent, src: string, alt: string) => {
    e.stopPropagation();
    setLightbox({ src, alt });
  };

  return (
    <main className="w-full overflow-x-hidden bg-brand-canvas font-sans">

      {/* Standard Site Banner / Hero Component */}
      <PageHero
        eyebrow="Insights & Articles"
        title="Our Blog"
        description="Explore insights, property buying guides, and development updates from Sri Alakananda Townships Pvt. Ltd."
      />

      <div className="border-b border-brand-border bg-white">
        <div className="container-x py-3.5">
          <Breadcrumbs trail={[{ name: "Home", path: "/" }, { name: "Blogs" }]} />
        </div>
      </div>

      <section className="section-pad bg-white">
        <div className="container-x">
          {categories.length > 1 && (
            <div className="mb-10 sm:mb-12">
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 sm:px-5 py-2 rounded-control font-semibold text-xs sm:text-sm transition-all duration-300 ${
                      selectedCategory === cat
                        ? "bg-brand-navy text-white shadow-md scale-105"
                        : "bg-brand-canvas text-brand-navy hover:bg-brand-navy/10"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredBlogs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-canvas text-brand-muted">
                <Tag size={28} />
              </div>
              <p className="font-serif text-lg font-semibold text-brand-navy">
                {loadFailed
                  ? "Articles could not be loaded right now"
                  : "No articles found in this category"}
              </p>
              <p className="mt-1 text-sm text-brand-muted">
                {loadFailed ? "Please try again in a few minutes." : "Check back soon for new content!"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredBlogs.map((blog, index) => {
                const imgSrc = blog.image || FALLBACK_IMAGE;

                return (
                  <Reveal key={blog.id} delay={(index % 3) * 80}>
                    <article
                      onClick={() => handleReadMore(blog)}
                      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-border bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-hover cursor-pointer"
                    >
                      <div className="relative w-full aspect-[4/3] overflow-hidden bg-brand-canvas">
                        {/* eslint-disable-next-line @next/next/no-img-element -- admin-uploaded images can come from any host */}
                        <img
                          src={imgSrc}
                          alt={blog.title || "Blog cover"}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                          decoding="async"
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                        <button
                          type="button"
                          aria-label="View full image"
                          onClick={(e) => openLightbox(e, imgSrc, blog.title)}
                          className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-lg bg-white/90 px-2.5 py-1.5 text-[11px] font-semibold text-brand-navy shadow-md opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-white"
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2.2}
                          >
                            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                          </svg>
                          Full image
                        </button>

                        {blog.category && (
                          <div className="absolute top-3 left-3 z-10">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy px-3 py-1 text-[11px] font-semibold text-white shadow-md">
                              <Tag className="h-3 w-3" strokeWidth={2} />
                              {blog.category}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        {blog.createdAt && (
                          <div className="mb-2.5 flex items-center gap-1.5 text-xs text-brand-muted">
                            <Calendar className="h-3.5 w-3.5 text-brand-gold" strokeWidth={2} />
                            <time>{formatBlogDate(blog.createdAt)}</time>
                          </div>
                        )}

                        <h2 className="font-serif text-lg font-semibold leading-snug text-brand-navy transition-colors duration-300 group-hover:text-brand-gold line-clamp-2 mb-2">
                          {blog.title}
                        </h2>

                        <p className="mb-4 flex-1 text-xs sm:text-sm text-brand-muted line-clamp-3 leading-relaxed">
                          {blog.metaDescription || blog.description?.replace(/<[^>]+>/g, "")}
                        </p>

                        <div className="mt-auto flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-navy transition-all duration-300 group-hover:gap-2.5">
                          <span>Read Article</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                            strokeWidth={2.5}
                          />
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}

          {filteredBlogs.length > 0 && (
            <div className="mt-12 text-center text-xs sm:text-sm text-brand-muted">
              Showing{" "}
              <span className="font-semibold text-brand-navy">{filteredBlogs.length}</span>
              {" "}of{" "}
              <span className="font-semibold text-brand-navy">{blogs.length}</span>{" "}
              articles
            </div>
          )}
        </div>
      </section>

      {/* Site Visit CTA Banner matching the rest of the app */}
      <SiteVisitCta
        id="site-visit"
        showExplore
        eyebrow="Have Questions?"
        title="Schedule a Site Visit With Our Team"
        body="Get in touch with us to learn more about sanctioned residential layouts, plot availability, or site visits across Visakhapatnam, Vizianagaram, and Anakapalli."
      />

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full image preview"
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightbox(null)}
        >
          <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" />
          <div
            className="relative z-10 w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close image preview"
              onClick={() => setLightbox(null)}
              className="absolute -top-4 -right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-navy shadow-xl transition-all duration-200 hover:bg-brand-navy hover:text-white"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element -- full-size preview of an admin-uploaded image */}
            <img
              src={lightbox.src}
              alt={lightbox.alt || "Full image"}
              className="max-h-[85vh] w-full rounded-2xl object-contain shadow-2xl select-none"
              draggable={false}
            />
            {lightbox.alt && (
              <p className="mt-3 text-center text-xs sm:text-sm font-medium text-white/90 px-4 line-clamp-2">
                {lightbox.alt}
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  );
}