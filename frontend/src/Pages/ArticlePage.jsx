import { Link, useParams } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    Calendar,
    CheckCircle2,
    Clock,
    MapPin,
    Tag,
    User,
} from "lucide-react";

import Seo from "../Components/Seo";
import Breadcrumbs from "../Components/Breadcrumbs";
import SiteVisitCta from "../Components/SiteVisitCta";
import NotFound from "./NotFound";
import { fullGraphForPath, getRouteSeo } from "../data/seo.js";
import { getArticleBySlug } from "../data/articles.js";
import { PROJECTS } from "../data/projects.js";

/* ============================================================
   ARTICLE PAGE TEMPLATE — Public Article Detail View
   ============================================================ */

const ArticlePage = () => {
    const { slug } = useParams();
    const article = getArticleBySlug(slug);

    /* ------------------------------------------------------------
       DRAFT & UNKNOWN SLUG ISOLATION
       If the article does not exist OR its status is not 'published',
       render <NotFound /> to prevent non-public/draft URLs from
       being accessed as public indexable pages.
       ------------------------------------------------------------ */
    if (!article || article.status !== "published") {
        return <NotFound />;
    }

    const articlePath = article.canonical || `/property-guide/${article.slug}`;
    const routeSeo = getRouteSeo(articlePath);

    // Resolve related project objects
    const relatedProjects = (article.relatedProjects || [])
        .map((pSlug) => PROJECTS.find((p) => p.slug === pSlug || p.path?.endsWith(pSlug)))
        .filter(Boolean);

    // Resolve related published articles
    const relatedArticles = (article.relatedArticles || [])
        .map((aSlug) => getArticleBySlug(aSlug))
        .filter((a) => a && a.status === "published");

    const breadcrumbs = routeSeo?.breadcrumb || [
        { name: "Home", path: "/" },
        { name: "Property Guide", path: "/property-guide" },
        { name: article.title, path: articlePath },
    ];

    return (
        <>
            {routeSeo && (
                <Seo
                    {...routeSeo}
                    jsonLd={fullGraphForPath(articlePath)}
                />
            )}

            <main className="bg-brand-canvas min-h-screen pb-16">
                {/* Article Header */}
                <header className="bg-brand-navy text-white py-12 sm:py-16">
                    <div className="container-narrow max-w-4xl">
                        <div className="mb-4">
                            <Breadcrumbs trail={breadcrumbs} dark />
                        </div>

                        <div className="flex flex-wrap items-center gap-3 text-xs mb-4">
                            <span className="bg-brand-gold text-brand-navy font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                {article.category}
                            </span>
                            {article.readingTime && (
                                <span className="flex items-center gap-1 text-gray-300">
                                    <Clock className="h-3.5 w-3.5" /> {article.readingTime}
                                </span>
                            )}
                        </div>

                        {/* Exactly ONE H1 tag per page */}
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
                            {article.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-6 text-xs text-gray-300 border-t border-white/10 pt-4">
                            <span className="flex items-center gap-1.5 font-medium">
                                <User className="h-4 w-4 text-brand-gold" />
                                {article.author?.name || "Sri Alakananda Townships"}
                            </span>
                            {article.publishedAt && (
                                <span className="flex items-center gap-1.5">
                                    <Calendar className="h-4 w-4 text-brand-gold" />
                                    Published {article.publishedAt}
                                </span>
                            )}
                            {article.updatedAt && article.updatedAt !== article.publishedAt && (
                                <span>Updated {article.updatedAt}</span>
                            )}
                        </div>
                    </div>
                </header>

                {/* Article Hero Image (when available) */}
                {article.heroImage && (
                    <div className="container-narrow max-w-4xl -mt-6 mb-8 relative z-10">
                        <img
                            src={article.heroImage}
                            alt={article.title}
                            className="w-full h-64 sm:h-96 object-cover rounded-2xl shadow-lg border border-gray-200"
                        />
                    </div>
                )}

                {/* Main Article Content Container */}
                <div className="container-narrow max-w-4xl pt-8">
                    <article className="bg-white rounded-2xl p-6 sm:p-10 border border-gray-200 shadow-sm mb-12">
                        {/* Excerpt Lead */}
                        {article.excerpt && (
                            <div className="text-base sm:text-lg font-medium text-brand-navy mb-8 pb-6 border-b border-gray-200 leading-relaxed">
                                {article.excerpt}
                            </div>
                        )}

                        {/* Body Blocks */}
                        <div className="prose prose-navy max-w-none space-y-6 text-brand-slate leading-relaxed text-sm sm:text-base">
                            {article.content &&
                                article.content.map((block, idx) => {
                                    if (block.type === "paragraph") {
                                        return <p key={idx}>{block.text}</p>;
                                    }
                                    if (block.type === "heading") {
                                        return (
                                            <h2
                                                key={idx}
                                                className="text-xl sm:text-2xl font-bold text-brand-navy pt-4 pb-2"
                                            >
                                                {block.text}
                                            </h2>
                                        );
                                    }
                                    if (block.type === "subheading") {
                                        return (
                                            <h3
                                                key={idx}
                                                className="text-lg sm:text-xl font-semibold text-brand-navy pt-3 pb-1"
                                            >
                                                {block.text}
                                            </h3>
                                        );
                                    }
                                    if (block.type === "list" && Array.isArray(block.items)) {
                                        return (
                                            <ul key={idx} className="space-y-2.5 my-4">
                                                {block.items.map((item, itemIdx) => (
                                                    <li
                                                        key={itemIdx}
                                                        className="flex items-start gap-2.5"
                                                    >
                                                        <CheckCircle2 className="h-4 w-4 text-brand-gold shrink-0 mt-1" />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        );
                                    }
                                    if (block.type === "callout") {
                                        return (
                                            <div
                                                key={idx}
                                                className="bg-brand-canvas border-l-4 border-brand-gold p-4 rounded-r-lg my-6 text-brand-navy font-medium"
                                            >
                                                {block.text}
                                            </div>
                                        );
                                    }
                                    return null;
                                })}
                        </div>

                        {/* Article Tags */}
                        {article.tags && article.tags.length > 0 && (
                            <div className="mt-8 pt-6 border-t border-gray-200 flex flex-wrap items-center gap-2">
                                <Tag className="h-4 w-4 text-brand-gold" />
                                <span className="text-xs font-semibold text-brand-slate">Tags:</span>
                                {article.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs bg-brand-canvas text-brand-navy px-3 py-1 rounded-full border border-gray-200"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </article>

                    {/* Relevant Location Links */}
                    {article.relatedLocations && article.relatedLocations.length > 0 && (
                        <div className="bg-white rounded-xl p-6 border border-gray-200 mb-8">
                            <h3 className="text-base font-bold text-brand-navy mb-3 flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-brand-gold" /> Related District Guides
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {article.relatedLocations.map((locSlug) => (
                                    <Link
                                        key={locSlug}
                                        to={`/locations/${locSlug}`}
                                        className="btn-secondary text-xs py-2 px-4"
                                    >
                                        Explore {locSlug.replace(/-/g, " ")} Layouts
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Relevant Projects Section */}
                    {relatedProjects.length > 0 && (
                        <div className="bg-white rounded-xl p-6 border border-gray-200 mb-8">
                            <h3 className="text-base font-bold text-brand-navy mb-4">
                                Relevant Layouts in this Area
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {relatedProjects.map((project) => (
                                    <Link
                                        key={project.slug}
                                        to={project.path}
                                        className="p-4 rounded-lg border border-gray-200 hover:border-brand-gold transition-colors block"
                                    >
                                        <div className="font-bold text-brand-navy text-sm mb-1">
                                            {project.name}
                                        </div>
                                        <div className="text-xs text-brand-slate mb-2">
                                            {project.locality}
                                        </div>
                                        <div className="text-xs text-brand-gold font-semibold flex items-center gap-1">
                                            View Layout Details <ArrowRight className="h-3.5 w-3.5" />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Related Articles Section */}
                    {relatedArticles.length > 0 && (
                        <div className="mb-12">
                            <h3 className="text-xl font-bold text-brand-navy mb-4">
                                Related Guides
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {relatedArticles.map((rel) => (
                                    <div
                                        key={rel.slug}
                                        className="bg-white p-5 rounded-xl border border-gray-200"
                                    >
                                        <span className="text-xs font-semibold text-brand-gold uppercase">
                                            {rel.category}
                                        </span>
                                        <h4 className="font-bold text-brand-navy text-base mt-1 mb-2">
                                            <Link
                                                to={rel.canonical || `/property-guide/${rel.slug}`}
                                                className="hover:text-brand-gold transition-colors"
                                            >
                                                {rel.title}
                                            </Link>
                                        </h4>
                                        <p className="text-xs text-brand-slate line-clamp-2 mb-3">
                                            {rel.excerpt}
                                        </p>
                                        <Link
                                            to={rel.canonical || `/property-guide/${rel.slug}`}
                                            className="text-xs font-bold text-brand-navy hover:text-brand-gold flex items-center gap-1"
                                        >
                                            Read Article <ArrowRight className="h-3 w-3" />
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Back to Property Guide Link */}
                    <div className="mb-8">
                        <Link
                            to="/property-guide"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy hover:text-brand-gold transition-colors"
                        >
                            <ArrowLeft className="h-4 w-4" /> Back to Property Guide Index
                        </Link>
                    </div>
                </div>

                <SiteVisitCta />
            </main>
        </>
    );
};

export default ArticlePage;
