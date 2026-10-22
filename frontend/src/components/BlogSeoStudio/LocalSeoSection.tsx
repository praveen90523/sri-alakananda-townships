import { Field, TagInput, ChoiceGroup } from "./ui";
import { LOCATION_OPTIONS } from "./defaults";
import type { BlogSeo, SeoPatch } from "../../types/blog";

/* ============================================================
   Local SEO — real-estate-specific location tagging. Kept
   intentionally simple: no fake location pages, no keyword
   stuffing, just the actual district(s) this article concerns.
   ============================================================ */

interface LocalSeoSectionProps {
    localSeo: BlogSeo["localSeo"];
    onChange: SeoPatch<"localSeo">;
}

export default function LocalSeoSection({ localSeo, onChange }: LocalSeoSectionProps) {
    return (
        <>
            <Field label="Primary Location" help="The main district or town this article is about.">
                <ChoiceGroup options={LOCATION_OPTIONS} value={localSeo.primaryLocation || ""} onChange={(v) => onChange({ primaryLocation: v })} />
            </Field>

            <Field label="Secondary Locations" help="Other districts this article is also relevant to.">
                <TagInput value={localSeo.secondaryLocations} onChange={(v) => onChange({ secondaryLocations: v })} suggestions={LOCATION_OPTIONS} placeholder="e.g. Vizianagaram" />
            </Field>

            <Field label="Nearby Locations" help="Nearby towns or landmarks — only add ones that are genuinely relevant to this article.">
                <TagInput value={localSeo.nearbyLocations} onChange={(v) => onChange({ nearbyLocations: v })} placeholder="e.g. Bhogapuram" />
            </Field>

            <Field label="Local Keywords" help="Place names people might search alongside this topic. Use them naturally — don't force them in.">
                <TagInput value={localSeo.localKeywords} onChange={(v) => onChange({ localKeywords: v })} suggestions={["Visakhapatnam", "Vizag", "Vizianagaram", "Anakapalli", "Andhra Pradesh"]} placeholder="e.g. Vizag" />
            </Field>
        </>
    );
}
