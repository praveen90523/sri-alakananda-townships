import { CheckCircle2 } from "lucide-react";
import type { BlogSeo, SeoPatch } from "../../types/blog";

/* ============================================================
   Structured Data — what JSON-LD the public page will actually
   emit. There is nothing to "author" here beyond two toggles: the
   Article/BlogPosting node is always generated from real fields
   (title, description, image, author, dates); FAQPage is generated
   only when real FAQs exist; BreadcrumbList mirrors the breadcrumb
   trail the page visibly shows. No ratings, prices, reviews or
   awards are ever fabricated — see item #10 of the brief.
   ============================================================ */

interface SchemaSectionProps {
    schema: BlogSeo["schema"];
    onChange: SeoPatch<"schema">;
    faqCount: number;
}

export default function SchemaSection({ schema, onChange, faqCount }: SchemaSectionProps) {
    const willGenerateFaq = schema.generateFaqSchema && faqCount > 0;

    return (
        <>
            <label className="flex items-start gap-3 rounded-xl border-2 border-gray-100 p-3 cursor-pointer hover:border-gray-200 transition">
                <input type="checkbox" checked={schema.generateFaqSchema ?? true} onChange={(e) => onChange({ generateFaqSchema: e.target.checked })} className="mt-0.5 w-4 h-4 accent-[#0D1B4B]" />
                <div>
                    <p className="text-sm font-semibold text-gray-800">Generate FAQPage schema</p>
                    <p className="text-xs text-gray-400">Only emitted when the FAQ section above actually has questions and answers filled in.</p>
                </div>
            </label>

            <label className="flex items-start gap-3 rounded-xl border-2 border-gray-100 p-3 cursor-pointer hover:border-gray-200 transition">
                <input type="checkbox" checked={schema.generateBreadcrumbSchema ?? true} onChange={(e) => onChange({ generateBreadcrumbSchema: e.target.checked })} className="mt-0.5 w-4 h-4 accent-[#0D1B4B]" />
                <div>
                    <p className="text-sm font-semibold text-gray-800">Generate BreadcrumbList schema</p>
                    <p className="text-xs text-gray-400">Mirrors the Home › Blogs › {"{Title}"} trail shown on the page.</p>
                </div>
            </label>

            <div className="rounded-xl bg-gray-50 border border-gray-100 p-3.5 space-y-1.5">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Will be generated on publish</p>
                {[
                    { label: "BlogPosting / Article", on: true },
                    { label: "BreadcrumbList", on: schema.generateBreadcrumbSchema ?? true },
                    { label: "FAQPage", on: willGenerateFaq },
                ].map((item) => (
                    <div key={item.label} className={`flex items-center gap-2 text-xs ${item.on ? "text-gray-700" : "text-gray-300 line-through"}`}>
                        <CheckCircle2 size={13} className={item.on ? "text-green-500" : "text-gray-300"} />
                        {item.label}
                    </div>
                ))}
            </div>
        </>
    );
}
