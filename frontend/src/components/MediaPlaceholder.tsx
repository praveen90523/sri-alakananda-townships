import { ImageOff } from "lucide-react";

/* ============================================================
   MEDIA PLACEHOLDER — the frame shown where the client has not
   supplied an asset yet.

   Deliberately NOT a photograph. A stock image standing in for a
   real master plan or a real before/after is the same class of
   problem as an invented statistic: it looks finished, so nobody
   chases the real file, and it ships. This says plainly what is
   missing and where it goes.

   It keeps the ratio of the slot it fills, so the page's rhythm
   is already correct when the real asset lands — dropping a URL
   into src/data/media.ts swaps this out with no layout shift.

   Props
   -----
   label      what the missing asset is ("Master Plan") — the visible
              caption, kept short
   ariaLabel  the DESCRIPTIVE accessible name, used when the real
              image's alt text is already written. A screen reader
              should hear "Sri Lakshmi Narasimha Nagar layout plan in
              Narava — image not yet available", not "Master Plan".
   note       optional second line — the spec the client needs
   ratio      one of the frame-* classes; defaults to 16:9
   ============================================================ */

interface MediaPlaceholderProps {
    label: string;
    ariaLabel?: string;
    note?: string;
    ratio?: string;
    className?: string;
}

const MediaPlaceholder = ({
    label,
    ariaLabel,
    note,
    ratio = "frame-16x9",
    className = "",
}: MediaPlaceholderProps) => (
    <div
        role="img"
        aria-label={`${ariaLabel ?? label} — image not yet available`}
        className={`placeholder-frame ${ratio} ${className}`}
    >
        <ImageOff
            size={26}
            strokeWidth={1.4}
            aria-hidden="true"
            className="text-brand-navy/35"
        />
        <div>
            <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-brand-navy/70">
                {label}
            </p>
            {note && (
                <p className="mx-auto mt-1.5 max-w-sm text-[12.5px] leading-[1.6] text-brand-muted">
                    {note}
                </p>
            )}
        </div>
    </div>
);

export default MediaPlaceholder;
