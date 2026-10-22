import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { Field, inputCls } from "./ui";
import type { BlogSeo, SeoPatch } from "../../types/blog";

/* ============================================================
   Image SEO — metadata for the Featured Image already uploaded in
   Basic Information. This section does not re-implement the upload
   control; it only adds the describing fields search engines and
   screen readers read.

   Responsive sizing, lazy loading and WebP: the public blog page
   (Blogdetail.tsx) already requests native lazy loading and renders
   whatever URL the upload pipeline returns; a resize/format pipeline
   would live in the upload endpoint (backend/server.js's
   uploadToHostinger), which is being reconfigured separately — see
   the "Technical SEO" note in the panel footer.
   ============================================================ */

interface ImageSeoSectionProps {
    image: BlogSeo["image"];
    onChange: SeoPatch<"image">;
    hasImage: boolean;
}

export default function ImageSeoSection({ image, onChange, hasImage }: ImageSeoSectionProps) {
    const altMissing = hasImage && !image.alt?.trim();

    return (
        <>
            {!hasImage && (
                <div className="rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 px-3.5 py-3 text-xs text-gray-500">
                    Upload a Featured Image in Basic Information first, then describe it here.
                </div>
            )}

            <Field label="Alt Text" required help="Describes the image for search engines and screen readers. Be accurate and specific — don't stuff keywords in.">
                <input type="text" value={image.alt || ""} onChange={(e) => onChange({ alt: e.target.value })}
                    placeholder="e.g. Aerial view of an approved residential plot layout" className={inputCls} />
                {altMissing ? (
                    <p className="text-[11px] text-red-500 font-semibold flex items-center gap-1.5 mt-1"><AlertTriangle size={12} />Alt text is missing for the featured image.</p>
                ) : hasImage && (
                    <p className="text-[11px] text-green-600 flex items-center gap-1.5 mt-1"><CheckCircle2 size={12} />Alt text set.</p>
                )}
            </Field>

            <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Image Title" help="Optional — small text some browsers show when someone hovers over the image.">
                    <input type="text" value={image.title || ""} onChange={(e) => onChange({ title: e.target.value })} className={inputCls} />
                </Field>
                <Field label="Image Caption" help="Optional — a short caption shown under the photo, if you'd like one.">
                    <input type="text" value={image.caption || ""} onChange={(e) => onChange({ caption: e.target.value })} className={inputCls} />
                </Field>
            </div>

            <Field label="Image Description" help="Optional — a longer description read aloud to visitors using a screen reader.">
                <textarea value={image.description || ""} onChange={(e) => onChange({ description: e.target.value })}
                    rows={2} className={inputCls + " resize-none"} />
            </Field>
        </>
    );
}
