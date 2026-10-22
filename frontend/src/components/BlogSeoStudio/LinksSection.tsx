"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2, Link2, ExternalLink, Sparkles } from "lucide-react";
import { inputCls, ChoiceGroup } from "./ui";
import { LINK_TYPE_OPTIONS, REL_OPTIONS, uid } from "./defaults";
import { STATIC_ROUTES, PROJECT_ROUTES, ARTICLE_ROUTES } from "../../data/seo";
import type { Blog, BlogSeo, ExternalLink as ExternalLinkEntry, InternalLink, SeoPatch } from "../../types/blog";

/** What the current post is about — the words a suggestion must share. */
export interface LinkSignals {
    title: string;
    category: string;
    focusKeyword: string;
    keywords: string[];
}

/* ============================================================
   Links & Backlinks — internal links (picked from real pages/posts
   on the site, not free-typed URLs, wherever possible) and curated
   external references, plus item #7's "Internal Linking Suggestions".

   Deliberately does NOT auto-create links or auto-insert anything —
   every link is one admin click away, never automatic. See item #6:
   no spammy backlinks, no paid-link schemes, no irrelevant external
   links.
   ============================================================ */

const SITE_PAGES = [
    ...STATIC_ROUTES.map((r) => ({ title: r.title.split(" | ")[0], path: r.path })),
    ...PROJECT_ROUTES.map((r) => ({ title: r.title.split(" | ")[0], path: r.path })),
    ...ARTICLE_ROUTES.map((r) => ({ title: r.title.split(" | ")[0], path: r.path })),
];

/** Very small relevance heuristic: how many words the candidate title
 *  shares with the current post's title/category/focus keyword. No
 *  ranking API, no invented relationships — just literal word overlap,
 *  which is transparent and easy for an admin to sanity-check. */
function scoreRelevance(candidateTitle: string, signalWords: Set<string>): number {
    const words = candidateTitle.toLowerCase().split(/\W+/).filter((w) => w.length > 3);
    return words.reduce((acc, w) => acc + (signalWords.has(w) ? 1 : 0), 0);
}

interface LinksSectionProps {
    links: BlogSeo["links"];
    onChange: SeoPatch<"links">;
    existingBlogs?: Blog[];
    currentBlogId: number | null;
    signals: LinkSignals;
}

export default function LinksSection({ links, onChange, existingBlogs = [], currentBlogId, signals }: LinksSectionProps) {
    const [showSuggestions, setShowSuggestions] = useState(true);
    const [manualUrl, setManualUrl] = useState({ anchor: "", url: "" });

    const signalWords = useMemo(() => {
        const raw = [signals.title, signals.category, signals.focusKeyword, ...(signals.keywords || [])]
            .filter(Boolean).join(" ").toLowerCase();
        return new Set(raw.split(/\W+/).filter((w) => w.length > 3));
    }, [signals]);

    const candidatePosts = existingBlogs
        .filter((b) => b.status === "published" && b.id !== currentBlogId)
        .map((b) => ({ title: b.title, path: `/blog/${b.permalink}`, kind: "Blog Post" }));

    const candidatePages = SITE_PAGES.map((p) => ({ ...p, kind: "Page" }));

    const suggestions = [...candidatePosts, ...candidatePages]
        .map((c) => ({ ...c, score: scoreRelevance(c.title, signalWords) }))
        .filter((c) => c.score > 0 && !(links.internal || []).some((l) => l.url === c.path))
        .sort((a, b) => b.score - a.score)
        .slice(0, 6);

    const addInternal = (link: { anchor: string; url: string; type?: string }) =>
        onChange({ internal: [...(links.internal || []), { id: uid(), anchor: link.anchor, url: link.url, type: link.type || "contextual" }] });
    const updateInternal = (id: string, patch: Partial<InternalLink>) =>
        onChange({ internal: (links.internal || []).map((l) => (l.id === id ? { ...l, ...patch } : l)) });
    const removeInternal = (id: string) =>
        onChange({ internal: (links.internal || []).filter((l) => l.id !== id) });

    const updateExternal = (id: string, patch: Partial<ExternalLinkEntry>) =>
        onChange({ external: (links.external || []).map((l) => (l.id === id ? { ...l, ...patch } : l)) });
    const addExternal = () =>
        onChange({ external: [...(links.external || []), { id: uid(), anchor: "", url: "", source: "", description: "", rel: "follow" }] });
    const removeExternal = (id: string) =>
        onChange({ external: (links.external || []).filter((l) => l.id !== id) });

    return (
        <>
            {/* -------- Internal Linking Suggestions (item #7) -------- */}
            {showSuggestions && suggestions.length > 0 && (
                <div className="rounded-xl border-2 border-dashed border-[#0D1B4B]/20 bg-[#0D1B4B]/[0.03] px-3.5 py-3 space-y-2">
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-[#0D1B4B] flex items-center gap-1.5"><Sparkles size={13} />Suggested Internal Links</p>
                        <button type="button" onClick={() => setShowSuggestions(false)} className="text-[11px] text-gray-400 hover:text-gray-600">Hide</button>
                    </div>
                    <div className="space-y-1.5">
                        {suggestions.map((s) => (
                            <div key={s.path} className="flex items-center justify-between gap-2 bg-white rounded-lg border border-gray-100 px-3 py-2">
                                <div className="min-w-0">
                                    <p className="text-xs font-semibold text-gray-800 truncate">{s.title}</p>
                                    <p className="text-[10px] text-gray-400 font-mono truncate">{s.path} · {s.kind} · relevance {s.score}</p>
                                </div>
                                <button type="button" onClick={() => addInternal({ anchor: s.title, url: s.path, type: "related" })}
                                    className="shrink-0 text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-[#0D1B4B] text-white hover:bg-[#16265e] transition">
                                    Insert
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* -------- Internal Links -------- */}
            <div>
                <label className="text-xs font-bold text-gray-600 uppercase tracking-wide flex items-center gap-1.5 mb-1"><Link2 size={13} />Internal Links</label>
                <p className="text-[11px] text-gray-400 mb-2">Links to your own pages or other blog posts — pick a suggestion above, or add one manually below.</p>
                <div className="space-y-2 mb-2">
                    {(links.internal || []).map((l) => (
                        <div key={l.id} className="rounded-xl border-2 border-gray-100 p-2.5 space-y-2">
                            <div className="flex gap-2">
                                <input type="text" value={l.anchor} onChange={(e) => updateInternal(l.id, { anchor: e.target.value })}
                                    placeholder="Anchor text" className={inputCls} />
                                <button type="button" onClick={() => removeInternal(l.id)} className="p-2.5 text-gray-400 hover:text-red-500 shrink-0"><Trash2 size={14} /></button>
                            </div>
                            <input type="text" value={l.url} onChange={(e) => updateInternal(l.id, { url: e.target.value })}
                                placeholder="/projects/visakhapatnam" className={inputCls + " font-mono text-xs"} />
                            <ChoiceGroup options={LINK_TYPE_OPTIONS} value={l.type} onChange={(v) => updateInternal(l.id, { type: v })} />
                        </div>
                    ))}
                </div>
                <div className="flex gap-2">
                    <input type="text" value={manualUrl.anchor} onChange={(e) => setManualUrl((p) => ({ ...p, anchor: e.target.value }))}
                        placeholder="Anchor text" className={inputCls} />
                    <input type="text" value={manualUrl.url} onChange={(e) => setManualUrl((p) => ({ ...p, url: e.target.value }))}
                        placeholder="/projects/…" className={inputCls} />
                    <button type="button" disabled={!manualUrl.anchor || !manualUrl.url}
                        onClick={() => { addInternal(manualUrl); setManualUrl({ anchor: "", url: "" }); }}
                        className="shrink-0 px-3 py-2.5 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-40 text-gray-700"><Plus size={15} /></button>
                </div>
            </div>

            {/* -------- External References -------- */}
            <div>
                <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold text-gray-600 uppercase tracking-wide flex items-center gap-1.5"><ExternalLink size={13} />External References</label>
                    <button type="button" onClick={addExternal} className="flex items-center gap-1 text-xs font-bold text-[#0D1B4B] hover:underline"><Plus size={13} />Add Reference</button>
                </div>
                <p className="text-[11px] text-gray-400 mb-2">Only link to real, trustworthy sources — like an official government or authority website. Never a paid link or something unrelated to this article.</p>
                <div className="space-y-2">
                    {(links.external || []).map((l) => (
                        <div key={l.id} className="rounded-xl border-2 border-gray-100 p-2.5 space-y-2">
                            <div className="grid sm:grid-cols-2 gap-2">
                                <input type="text" value={l.anchor} onChange={(e) => updateExternal(l.id, { anchor: e.target.value })} placeholder="Anchor text" className={inputCls} />
                                <input type="text" value={l.source} onChange={(e) => updateExternal(l.id, { source: e.target.value })} placeholder="Source name" className={inputCls} />
                            </div>
                            <input type="text" value={l.url} onChange={(e) => updateExternal(l.id, { url: e.target.value })} placeholder="https://…" className={inputCls} />
                            <input type="text" value={l.description || ""} onChange={(e) => updateExternal(l.id, { description: e.target.value })} placeholder="Optional description" className={inputCls} />
                            <div className="flex items-center justify-between">
                                <ChoiceGroup options={REL_OPTIONS} value={l.rel} onChange={(v) => updateExternal(l.id, { rel: v })} />
                                <button type="button" onClick={() => removeExternal(l.id)} className="p-2 text-gray-400 hover:text-red-500 shrink-0"><Trash2 size={14} /></button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
