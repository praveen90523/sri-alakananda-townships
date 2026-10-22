import { Plus, Trash2 } from "lucide-react";
import { Field, inputCls, TagInput, ChoiceGroup } from "./ui";
import { LOCATION_OPTIONS, SEARCH_INTENT_OPTIONS, AUDIENCE_SUGGESTIONS, uid } from "./defaults";
import type { BlogSeo, KeyFact, SeoPatch } from "../../types/blog";

/* ============================================================
   GEO / Generative (AI) Search Optimization — the entity, locations,
   topics and structured "key facts" that help an AI-powered search
   system understand what this article is about and where.

   Author/reviewer/date fields (the brief's "Expert Information")
   live in the Author & Trust section instead of being duplicated
   here — this section links to it rather than re-collecting the
   same data twice, which would risk the two copies disagreeing.

   Key Facts are free label/value pairs the admin fills in — nothing
   here invents an approval, certification or figure. See item #23
   of the brief: SEO must never override factual accuracy.
   ============================================================ */

const TOPIC_SUGGESTIONS = [
    "Residential Plots", "Independent Houses", "Townships",
    "Real Estate Investment", "DTCP Approved Layouts", "Buying Guide",
];

const FACT_SUGGESTIONS = [
    "Project name", "Location", "Developer", "Project type", "Plot sizes",
    "Available amenities", "Approval information", "Nearby infrastructure",
    "Connectivity", "Possession/development status",
];

interface GeoSectionProps {
    geo: BlogSeo["geo"];
    onChange: SeoPatch<"geo">;
    intent: BlogSeo["intent"];
    onIntentChange: SeoPatch<"intent">;
}

export default function GeoSection({ geo, onChange, intent, onIntentChange }: GeoSectionProps) {
    const toggleLocation = (loc: string) => {
        const set = new Set(geo.locations || []);
        if (set.has(loc)) set.delete(loc);
        else set.add(loc);
        onChange({ locations: [...set] });
    };

    const updateFact = (id: string, patch: Partial<KeyFact>) =>
        onChange({ keyFacts: (geo.keyFacts || []).map((f) => (f.id === id ? { ...f, ...patch } : f)) });
    const addFact = (label = "") =>
        onChange({ keyFacts: [...(geo.keyFacts || []), { id: uid(), label, value: "" }] });
    const removeFact = (id: string) =>
        onChange({ keyFacts: (geo.keyFacts || []).filter((f) => f.id !== id) });

    return (
        <>
            <Field label="Entity / Organization" help="Whose content this is — usually just leave it as your company name.">
                <input
                    type="text"
                    value={geo.entity || ""}
                    onChange={(e) => onChange({ entity: e.target.value })}
                    className={inputCls}
                />
            </Field>

            <Field label="Location" help="Pick the district(s) this article is actually about.">
                <div className="flex flex-wrap gap-2">
                    {LOCATION_OPTIONS.map((loc) => {
                        const active = (geo.locations || []).includes(loc);
                        return (
                            <button key={loc} type="button" onClick={() => toggleLocation(loc)}
                                className={`px-3 py-2 rounded-lg text-xs font-bold border-2 transition-all ${active ? "border-[#0D1B4B] bg-[#0D1B4B] text-white" : "border-gray-200 text-gray-600 hover:border-[#0D1B4B] hover:text-[#0D1B4B]"}`}>
                                {loc}
                            </button>
                        );
                    })}
                </div>
            </Field>

            <Field label="Topic / Entity" help="What this article is actually about — pick from the list or type your own. Only add what's genuinely true; don't claim an approval or certification that isn't already public.">
                <TagInput value={geo.topics} onChange={(v) => onChange({ topics: v })} suggestions={TOPIC_SUGGESTIONS} placeholder="e.g. Residential Plots" />
            </Field>

            <div>
                <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold text-gray-600 uppercase tracking-wide">Key Facts</label>
                    <button type="button" onClick={() => addFact()} className="flex items-center gap-1 text-xs font-bold text-[#0D1B4B] hover:underline">
                        <Plus size={13} />Add Fact
                    </button>
                </div>
                <p className="text-[11px] text-gray-400 mb-2">Quick facts shown clearly on the page — like plot size, location or amenities. Only add what you&apos;re sure is correct; skip anything you&apos;re not certain about rather than guessing.</p>
                {(!geo.keyFacts || geo.keyFacts.length === 0) && (
                    <div className="flex flex-wrap gap-1.5 mb-2">
                        {FACT_SUGGESTIONS.map((s) => (
                            <button key={s} type="button" onClick={() => addFact(s)}
                                className="text-[11px] px-2 py-1 rounded-full border border-dashed border-gray-300 text-gray-500 hover:border-[#0D1B4B] hover:text-[#0D1B4B] transition">
                                + {s}
                            </button>
                        ))}
                    </div>
                )}
                <div className="space-y-2">
                    {(geo.keyFacts || []).map((fact) => (
                        <div key={fact.id} className="flex gap-2 items-start">
                            <input type="text" value={fact.label} onChange={(e) => updateFact(fact.id, { label: e.target.value })}
                                placeholder="Fact label" className={inputCls + " flex-[0_0_38%]"} />
                            <input type="text" value={fact.value} onChange={(e) => updateFact(fact.id, { value: e.target.value })}
                                placeholder="Value" className={inputCls + " flex-1"} />
                            <button type="button" onClick={() => removeFact(fact.id)} className="p-2.5 text-gray-400 hover:text-red-500 transition shrink-0">
                                <Trash2 size={14} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <div className="rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 px-3.5 py-3">
                <p className="text-xs text-gray-500">
                    Author, reviewer and last-reviewed information (the &quot;Expert Information&quot; that supports GEO trust signals) is entered once in the <strong>Author &amp; Trust</strong> section below, and used here automatically.
                </p>
            </div>

            <div className="pt-2 border-t border-gray-100 grid sm:grid-cols-2 gap-4">
                <Field label="Search Intent" help="What is someone trying to do when they land here — just learning, comparing options, or ready to buy?">
                    <ChoiceGroup options={SEARCH_INTENT_OPTIONS} value={intent?.searchIntent || "Informational"} onChange={(v) => onIntentChange({ searchIntent: v })} />
                </Field>
                <Field label="Target Audience" help="Who this article is written for.">
                    <TagInput value={intent?.audience} onChange={(v) => onIntentChange({ audience: v })} suggestions={AUDIENCE_SUGGESTIONS} placeholder="e.g. First-time plot buyers" />
                </Field>
            </div>
        </>
    );
}
