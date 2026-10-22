import { Plus, Trash2, MessageCircleQuestion } from "lucide-react";
import { Field, inputCls, StatusPill } from "./ui";
import { uid } from "./defaults";
import type { BlogSeo, FaqItem, SeoPatch } from "../../types/blog";
import type { CheckItem } from "./analyzer";

/* ============================================================
   AEO / Answer Engine Optimization — primary question, a short
   direct answer sized for a featured snippet, and an unlimited FAQ
   repeater. The checklist at the bottom is filtered from the same
   analyzer.ts the full Score Dashboard uses, so the two views never
   disagree.
   ============================================================ */

interface AeoSectionProps {
    aeo: BlogSeo["aeo"];
    onChange: SeoPatch<"aeo">;
    checklist: CheckItem[];
}

export default function AeoSection({ aeo, onChange, checklist }: AeoSectionProps) {
    const answerWords = (aeo.shortAnswer || "").trim().split(/\s+/).filter(Boolean).length;

    const updateFaq = (id: string, patch: Partial<FaqItem>) =>
        onChange({ faqs: (aeo.faqs || []).map((f) => (f.id === id ? { ...f, ...patch } : f)) });
    const addFaq = () =>
        onChange({ faqs: [...(aeo.faqs || []), { id: uid(), q: "", a: "" }] });
    const removeFaq = (id: string) =>
        onChange({ faqs: (aeo.faqs || []).filter((f) => f.id !== id) });

    return (
        <>
            <Field label="Primary Question" help='The single question this article most directly answers, e.g. "Are DTCP approved plots available near Visakhapatnam?"'>
                <input
                    type="text"
                    value={aeo.primaryQuestion || ""}
                    onChange={(e) => onChange({ primaryQuestion: e.target.value })}
                    placeholder="e.g. Are DTCP approved plots available near Visakhapatnam?"
                    className={inputCls}
                />
            </Field>

            <Field label="Short Direct Answer" help="A short, plain answer (about 40-60 words) that Google or an AI assistant could read out as-is. Try to also put a version of this near the top of your article.">
                <textarea
                    value={aeo.shortAnswer || ""}
                    onChange={(e) => onChange({ shortAnswer: e.target.value })}
                    rows={3}
                    placeholder="A concise, factual answer in 40–60 words…"
                    className={inputCls + " resize-none"}
                />
                <p className={`text-[11px] font-semibold ${answerWords >= 30 && answerWords <= 70 ? "text-green-600" : "text-amber-500"}`}>
                    {answerWords} words {answerWords === 0 ? "" : answerWords >= 30 && answerWords <= 70 ? "— good length" : "— aim for roughly 40–60"}
                </p>
            </Field>

            <div>
                <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold text-gray-600 uppercase tracking-wide">Frequently Asked Questions</label>
                    <button type="button" onClick={addFaq}
                        className="flex items-center gap-1 text-xs font-bold text-[#0D1B4B] hover:underline">
                        <Plus size={13} />Add Question
                    </button>
                </div>
                {(!aeo.faqs || aeo.faqs.length === 0) && (
                    <p className="text-xs text-gray-400 italic px-1">No FAQs yet — add real questions buyers actually ask. FAQ schema is generated only from what&apos;s entered here.</p>
                )}
                <div className="space-y-3">
                    {(aeo.faqs || []).map((faq, idx) => (
                        <div key={faq.id} className="rounded-xl border-2 border-gray-100 p-3 space-y-2 bg-gray-50/50">
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                                    <MessageCircleQuestion size={12} />FAQ {idx + 1}
                                </span>
                                <button type="button" onClick={() => removeFaq(faq.id)} className="text-gray-400 hover:text-red-500 transition">
                                    <Trash2 size={13} />
                                </button>
                            </div>
                            <input
                                type="text"
                                value={faq.q}
                                onChange={(e) => updateFaq(faq.id, { q: e.target.value })}
                                placeholder="Question — e.g. What documents should I verify before buying a plot?"
                                className={inputCls}
                            />
                            <textarea
                                value={faq.a}
                                onChange={(e) => updateFaq(faq.id, { a: e.target.value })}
                                rows={2}
                                placeholder="Answer — a clear, factual response"
                                className={inputCls + " resize-none"}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {checklist?.length > 0 && (
                <div className="space-y-2 pt-1">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">AEO Checklist</p>
                    {checklist.map((item) => (
                        <StatusPill key={item.id} status={item.status}>{item.label}</StatusPill>
                    ))}
                </div>
            )}
        </>
    );
}
