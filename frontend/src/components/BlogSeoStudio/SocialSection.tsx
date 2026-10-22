import { Field, inputCls, ChoiceGroup } from "./ui";
import { TWITTER_CARD_OPTIONS } from "./defaults";
import type { BlogCoreFields, BlogSeo, SeoPatch } from "../../types/blog";

/* ============================================================
   Social / Open Graph — every field is optional. Whatever is left
   blank falls back to the SEO Title / Meta Description / Featured
   Image, shown live below so the admin can see exactly what a share
   card will use before publishing.
   ============================================================ */

interface SocialSectionProps {
    social: BlogSeo["social"];
    onChange: SeoPatch<"social">;
    core: BlogCoreFields;
    seo: BlogSeo["seo"];
}

export default function SocialSection({ social, onChange, core, seo }: SocialSectionProps) {
    const effectiveTitle = social.ogTitle || seo.seoTitle || core.title || "";
    const effectiveDesc = social.ogDescription || core.metaDescription || "";
    const effectiveImage = social.ogImage || core.image || "";

    return (
        <>
            <Field label="OG Title" help="Leave blank to use the SEO Title (or Blog Title).">
                <input type="text" value={social.ogTitle || ""} onChange={(e) => onChange({ ogTitle: e.target.value })} placeholder={effectiveTitle || "Defaults automatically"} className={inputCls} />
            </Field>
            <Field label="OG Description" help="Leave blank to use the Meta Description.">
                <textarea value={social.ogDescription || ""} onChange={(e) => onChange({ ogDescription: e.target.value })} rows={2} placeholder={effectiveDesc || "Defaults automatically"} className={inputCls + " resize-none"} />
            </Field>
            <Field label="OG Image" help="Leave blank to use the Featured Image.">
                <input type="text" value={social.ogImage || ""} onChange={(e) => onChange({ ogImage: e.target.value })} placeholder="https://… (optional override)" className={inputCls} />
            </Field>

            <div className="pt-2 border-t border-gray-100 space-y-4">
                <Field label="Twitter Title">
                    <input type="text" value={social.twitterTitle || ""} onChange={(e) => onChange({ twitterTitle: e.target.value })} placeholder={effectiveTitle || "Defaults automatically"} className={inputCls} />
                </Field>
                <Field label="Twitter Description">
                    <textarea value={social.twitterDescription || ""} onChange={(e) => onChange({ twitterDescription: e.target.value })} rows={2} placeholder={effectiveDesc || "Defaults automatically"} className={inputCls + " resize-none"} />
                </Field>
                <Field label="Twitter Image">
                    <input type="text" value={social.twitterImage || ""} onChange={(e) => onChange({ twitterImage: e.target.value })} placeholder="https://… (optional override)" className={inputCls} />
                </Field>
                <Field label="Twitter Card Type">
                    <ChoiceGroup options={TWITTER_CARD_OPTIONS} value={social.twitterCard || "summary_large_image"} onChange={(v) => onChange({ twitterCard: v })} />
                </Field>
            </div>

            {/* Live preview of what will actually be used */}
            <div className="rounded-xl border-2 border-gray-100 overflow-hidden mt-2">
                {effectiveImage && (
                    <div className="w-full aspect-[1.91/1] bg-gray-100 overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element -- previews a URL or blob: the admin has just entered */}
                        <img src={effectiveImage} alt="" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = "none"; }} />
                    </div>
                )}
                <div className="p-3 bg-gray-50">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wide">srialakanandatownship.in</p>
                    <p className="text-sm font-bold text-gray-800 line-clamp-1">{effectiveTitle || "Share title will appear here"}</p>
                    <p className="text-xs text-gray-500 line-clamp-2">{effectiveDesc || "Share description will appear here"}</p>
                </div>
            </div>
        </>
    );
}
