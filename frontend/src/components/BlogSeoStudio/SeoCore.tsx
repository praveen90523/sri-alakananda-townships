import { Search } from "lucide-react";
import { Field, inputCls, CharCounter, TagInput, ChoiceGroup } from "./ui";
import { ROBOTS_OPTIONS } from "./defaults";
import type { BlogCoreFields, BlogSeo, SeoPatch } from "../../types/blog";

/* ============================================================
   SeoCore — SEO Title, Focus/Secondary/Long-tail keywords, slug
   rules, canonical URL and robots meta.

   Deliberately does NOT re-render the Blog Title, Permalink or Meta
   Description inputs — those already exist in AdminBlogs.tsx's
   "Basic Information" fields. Duplicating them here would let the
   two copies disagree about what is actually saved. Instead this
   section reads those values (via `core`) to show live previews and
   warnings, and asks the parent to update the real field when the
   admin uses the "Fix" shortcuts.
   ============================================================ */

const slugIssues = (slug: string): string[] => {
    const issues: string[] = [];
    if (!slug) return issues;
    if (/[A-Z]/.test(slug)) issues.push("Contains uppercase letters — URLs should be lowercase.");
    if (/[^a-z0-9-/]/.test(slug)) issues.push("Contains characters other than letters, numbers and hyphens.");
    if (/--+/.test(slug)) issues.push("Has repeated hyphens.");
    if (/^-|-$/.test(slug.replace(/^.*\//, ""))) issues.push("Starts or ends with a hyphen.");
    const words = slug.toLowerCase().split(/[-/]/).filter(Boolean);
    const dupes = words.filter((w, i) => words.indexOf(w) !== i);
    if (dupes.length) issues.push(`Repeats the word "${dupes[0]}" — consider trimming it.`);
    if (slug.length > 75) issues.push("Slug is quite long — shorter URLs are easier to share and remember.");
    return issues;
};

const normalizeSlug = (slug: string) =>
    slug
        .toLowerCase()
        .replace(/[^a-z0-9/-]+/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "")
        .split("/")
        .filter(Boolean)
        .join("/");

interface SeoCoreProps {
    core: BlogCoreFields;
    seo: BlogSeo["seo"];
    onSeoChange: SeoPatch<"seo">;
    onFixSlug: (slug: string) => void;
}

export default function SeoCore({ core, seo, onSeoChange, onFixSlug }: SeoCoreProps) {
    const title = seo.seoTitle || "";
    const problems = slugIssues(core.permalink || "");
    const metaLen = (core.metaDescription || "").length;

    return (
        <>
            <Field
                label="SEO Title"
                help="The blue, clickable headline people see on Google. Keep it short and clear. Leave it blank to just reuse your Blog Title."
            >
                <input
                    type="text"
                    value={title}
                    onChange={(e) => onSeoChange({ seoTitle: e.target.value })}
                    placeholder={core.title || "Defaults to the Blog Title"}
                    className={inputCls}
                />
                <CharCounter value={title} max={60} idealNote="add a few more descriptive words" />
            </Field>

            <Field
                label="Meta Description"
                help="Set in the Meta Description box above — it's the short summary Google shows under your title. Make it sound useful enough that someone actually wants to click."
            >
                <div className="px-3.5 py-2.5 bg-gray-50 border-2 border-dashed border-gray-200 rounded-lg text-xs text-gray-500">
                    {core.metaDescription
                        ? <span className="text-gray-700">{core.metaDescription}</span>
                        : "Not set yet — fill in the Meta Description field above."}
                </div>
                <CharCounter value={core.metaDescription || ""} min={50} max={160} idealNote="a bit short — most snippets use closer to 160 characters" />
                {metaLen > 160 && (
                    <p className="text-[11px] text-red-500 font-semibold">Google truncates descriptions past ~160 characters.</p>
                )}
            </Field>

            <div className="grid sm:grid-cols-1 gap-4">
                <Field label="Primary Focus Keyword" help='The one phrase you most want this article found for on Google — e.g. "plots in Visakhapatnam".'>
                    <input
                        type="text"
                        value={seo.focusKeyword || ""}
                        onChange={(e) => onSeoChange({ focusKeyword: e.target.value })}
                        placeholder="e.g. plots in Visakhapatnam"
                        className={inputCls}
                    />
                </Field>

                <Field label="Secondary Keywords" help="A few other related phrases this article also talks about. Optional.">
                    <TagInput
                        value={seo.secondaryKeywords}
                        onChange={(v) => onSeoChange({ secondaryKeywords: v })}
                        placeholder="e.g. DTCP approved plots"
                    />
                </Field>

                <Field label="Long-Tail Keywords" help="Longer, very specific phrases a real buyer might type — often easier to rank for than short ones. Optional.">
                    <TagInput
                        value={seo.longTailKeywords}
                        onChange={(v) => onSeoChange({ longTailKeywords: v })}
                        placeholder="e.g. best DTCP approved plots near Visakhapatnam"
                    />
                </Field>
            </div>

            <Field label="Web Address (Slug)" help="This is set by the Permalink field above. Keep it short, lowercase, with hyphens instead of spaces — it's shown here just so you can double-check it looks right.">
                <div className="flex items-center gap-2 px-3.5 py-2.5 bg-gray-50 border-2 border-dashed border-gray-200 rounded-lg text-xs font-mono text-gray-600 break-all">
                    /blog/{core.permalink || "—"}
                </div>
                {problems.length > 0 ? (
                    <div className="space-y-1 mt-1.5">
                        {problems.map((p) => (
                            <p key={p} className="text-[11px] text-amber-600 flex items-start gap-1.5">
                                <span>⚠</span><span>{p}</span>
                            </p>
                        ))}
                        {onFixSlug && (
                            <button type="button" onClick={() => onFixSlug(normalizeSlug(core.permalink || ""))}
                                className="text-[11px] font-bold text-[#0D1B4B] hover:underline mt-1">
                                Fix slug automatically →
                            </button>
                        )}
                    </div>
                ) : core.permalink ? (
                    <p className="text-[11px] text-green-600 flex items-center gap-1.5"><Search size={11} />Slug looks clean.</p>
                ) : null}
            </Field>

            <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Canonical URL" help="Leave this blank almost always. Only fill it in if this exact article is also posted somewhere else, so Google knows which copy is the original.">
                    <input
                        type="text"
                        value={seo.canonicalUrl || ""}
                        onChange={(e) => onSeoChange({ canonicalUrl: e.target.value })}
                        placeholder={core.permalink ? `https://www.srialakanandatownship.in/blog/${core.permalink}` : "https://..."}
                        className={inputCls}
                    />
                </Field>

                <Field label="Show in Google?" help="Leave this on the first option (index, follow) unless you have a specific reason to hide this post from Google.">
                    <ChoiceGroup options={ROBOTS_OPTIONS} value={seo.robots || "index, follow"} onChange={(v) => onSeoChange({ robots: v })} />
                </Field>
            </div>
        </>
    );
}
