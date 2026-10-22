import { StatusPill, ScoreBar } from "./ui";
import type { BlogCoreFields, BlogSeo } from "../../types/blog";
import type { CheckCategory, CheckItem, Scores } from "./analyzer";

/* ============================================================
   Search Preview (item #16) + SEO Analysis / Score Dashboard
   (items #2 and #17). Both are pure renderers of data computed in
   analyzer.ts — nothing here recomputes scoring logic of its own.
   ============================================================ */

export function SeoPreviews({ core, seo }: { core: BlogCoreFields; seo: BlogSeo }) {
    const title = seo.seo.seoTitle || core.title || "Untitled post";
    const url = `srialakanandatownship.in/blog/${core.permalink || "your-post-slug"}`;
    const description = core.metaDescription || "No meta description set yet.";
    const ogImage = seo.social.ogImage || core.image;
    const ogTitle = seo.social.ogTitle || title;
    const ogDesc = seo.social.ogDescription || description;

    return (
        <div className="space-y-5">
            {/* Google search preview */}
            <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide mb-2">Google Search</p>
                <div className="rounded-xl border border-gray-200 p-4 bg-white">
                    <p className="text-[13px] text-green-800 truncate">{url}</p>
                    <p className="text-lg text-[#1a0dab] leading-snug truncate">{title}</p>
                    <p className="text-sm text-gray-600 line-clamp-2 mt-0.5">{description}</p>
                </div>
            </div>

            {/* Social preview */}
            <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide mb-2">Social Preview</p>
                <div className="rounded-xl border border-gray-200 overflow-hidden bg-white">
                    {ogImage && (
                        <div className="w-full aspect-[1.91/1] bg-gray-100">
                            {/* eslint-disable-next-line @next/next/no-img-element -- previews a URL or blob: the admin has just entered */}
                            <img src={ogImage} alt="" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = "none"; }} />
                        </div>
                    )}
                    <div className="p-3">
                        <p className="text-[10px] text-gray-400 uppercase">srialakanandatownship.in</p>
                        <p className="text-sm font-bold text-gray-800 line-clamp-1">{ogTitle}</p>
                        <p className="text-xs text-gray-500 line-clamp-2">{ogDesc}</p>
                    </div>
                </div>
            </div>

            {/* AI / Answer engine preview */}
            <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide mb-2">AI / Answer Preview</p>
                <div className="rounded-xl border border-gray-200 p-4 bg-white space-y-2">
                    <p className="text-sm font-semibold text-gray-800">{seo.aeo.primaryQuestion || "No primary question set yet."}</p>
                    <p className="text-sm text-gray-600">{seo.aeo.shortAnswer || "No short direct answer written yet."}</p>
                    {seo.geo.keyFacts?.length > 0 && (
                        <ul className="text-xs text-gray-500 space-y-0.5 pt-1 border-t border-gray-100 mt-2">
                            {seo.geo.keyFacts.slice(0, 5).map((f) => (
                                <li key={f.id}><strong className="text-gray-700">{f.label}:</strong> {f.value}</li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
}

const CATEGORY_LABELS = { seo: "On-Page SEO", aeo: "AEO", geo: "GEO", content: "Content Quality", technical: "Technical SEO" };

interface SeoAnalysisProps {
    checklist: CheckItem[];
    scores: Scores;
    wordCount: number;
    readingMinutes: number;
}

export function SeoAnalysis({ checklist, scores, wordCount, readingMinutes }: SeoAnalysisProps) {
    const recommendations = checklist.filter((i) => i.status !== "good").slice(0, 8);

    return (
        <div className="space-y-5">
            <div>
                <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Score Dashboard</p>
                    <div className="text-right">
                        <p className="text-2xl font-black" style={{ color: scores.overall >= 80 ? "#16a34a" : scores.overall >= 50 ? "#d97706" : "#dc2626" }}>{scores.overall}</p>
                        <p className="text-[10px] text-gray-400 -mt-1">Overall / 100</p>
                    </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                    <ScoreBar label="SEO" score={scores.seo} />
                    <ScoreBar label="AEO" score={scores.aeo} />
                    <ScoreBar label="GEO" score={scores.geo} />
                    <ScoreBar label="Content" score={scores.content} />
                    <ScoreBar label="Technical SEO" score={scores.technical} />
                </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-gray-500 bg-gray-50 rounded-lg px-3 py-2">
                <span><strong className="text-gray-700">{wordCount}</strong> words</span>
                <span className="text-gray-300">·</span>
                <span><strong className="text-gray-700">{readingMinutes}</strong> min read</span>
            </div>

            {recommendations.length > 0 && (
                <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Recommendations</p>
                    <div className="space-y-1.5">
                        {recommendations.map((item) => (
                            <StatusPill key={item.id} status={item.status}>{item.label}</StatusPill>
                        ))}
                    </div>
                </div>
            )}

            <details className="group">
                <summary className="text-xs font-bold text-[#0D1B4B] cursor-pointer select-none">
                    Show full checklist ({checklist.length} checks) →
                </summary>
                <div className="mt-3 space-y-4">
                    {(Object.keys(CATEGORY_LABELS) as CheckCategory[]).map((cat) => {
                        const items = checklist.filter((i) => i.category === cat);
                        if (!items.length) return null;
                        return (
                            <div key={cat}>
                                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide mb-1.5">{CATEGORY_LABELS[cat]}</p>
                                <div className="space-y-1.5">
                                    {items.map((item) => (
                                        <StatusPill key={item.id} status={item.status}>{item.label}</StatusPill>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </details>
        </div>
    );
}
