import { AlertTriangle } from "lucide-react";
import { Field, inputCls } from "./ui";
import type { BlogSeo, SeoPatch } from "../../types/blog";

/* ============================================================
   Author & Trust (E-E-A-T) + Content Freshness.

   One shared set of author/reviewer/date fields — used both for the
   visible author byline on the public page and as the GEO "Expert
   Information", so admins fill this in once. Nothing here labels
   anyone an "expert" or similar unless the admin explicitly types it
   in — see item #5 of the brief.
   ============================================================ */

const STALE_DAYS = 365;

const daysSince = (dateStr: string): number | null => {
    if (!dateStr) return null;
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return null;
    return Math.floor((Date.now() - d.getTime()) / 86400000);
};

interface AuthorTrustSectionProps {
    author: BlogSeo["author"];
    onChange: SeoPatch<"author">;
}

export default function AuthorTrustSection({ author, onChange }: AuthorTrustSectionProps) {
    const lastTouch = author.reviewDate || author.updatedDate || author.publishedDate;
    const age = daysSince(lastTouch);
    const stale = age !== null && age > STALE_DAYS;

    return (
        <>
            <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Author Name">
                    <input type="text" value={author.name || ""} onChange={(e) => onChange({ name: e.target.value })}
                        placeholder="Full name" className={inputCls} />
                </Field>
                <Field label="Author Designation" help='Only what is actually true — e.g. "Content Editor", not "Real Estate Expert" unless genuinely accurate.'>
                    <input type="text" value={author.role || ""} onChange={(e) => onChange({ role: e.target.value })}
                        placeholder="e.g. Content Editor" className={inputCls} />
                </Field>
            </div>

            <Field label="Author Bio">
                <textarea value={author.bio || ""} onChange={(e) => onChange({ bio: e.target.value })}
                    rows={2} placeholder="A short, honest bio" className={inputCls + " resize-none"} />
            </Field>

            <Field label="Author Profile Image" help="Optional — a URL to the author's photo.">
                <input type="text" value={author.image || ""} onChange={(e) => onChange({ image: e.target.value })}
                    placeholder="https://…" className={inputCls} />
            </Field>

            <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Reviewer Name" help="Optional — who fact-checked this article, if anyone did.">
                    <input type="text" value={author.reviewerName || ""} onChange={(e) => onChange({ reviewerName: e.target.value })}
                        placeholder="Full name" className={inputCls} />
                </Field>
                <Field label="Reviewer Designation">
                    <input type="text" value={author.reviewerRole || ""} onChange={(e) => onChange({ reviewerRole: e.target.value })}
                        placeholder="e.g. Legal Reviewer" className={inputCls} />
                </Field>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
                <Field label="Published Date">
                    <input type="date" value={author.publishedDate || ""} onChange={(e) => onChange({ publishedDate: e.target.value })} className={inputCls} />
                </Field>
                <Field label="Last Updated Date">
                    <input type="date" value={author.updatedDate || ""} onChange={(e) => onChange({ updatedDate: e.target.value })} className={inputCls} />
                </Field>
                <Field label="Last Reviewed Date">
                    <input type="date" value={author.reviewDate || ""} onChange={(e) => onChange({ reviewDate: e.target.value })} className={inputCls} />
                </Field>
            </div>

            {stale && (
                <div className="flex items-start gap-2.5 rounded-xl border-2 border-amber-200 bg-amber-50 px-3.5 py-3">
                    <AlertTriangle size={15} className="text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-700 font-medium">
                        Content review recommended — it has been over {Math.floor(age / 30)} months since this post was last updated or reviewed. This is a reminder only; dates are never changed automatically just to appear fresh.
                    </p>
                </div>
            )}
        </>
    );
}
