import { Plus } from "lucide-react";
import Reveal from "./Reveal";
import type { FaqEntry } from "../types/project";

/* ============================================================
   FAQ — visible question-and-answer block.

   Built on native <details>/<summary>: keyboard-operable and
   screen-reader-announced with no JavaScript and no ARIA of our
   own, and — the part that matters for search — the answer text
   sits in the DOM whether or not the item is open. A JS-driven
   accordion that mounts the answer only when expanded would make
   the FAQPage markup describe content the crawler never sees.

   The same question/answer array is passed to faqLd() in
   src/data/site.ts, so the structured data and the visible page
   are literally the same strings.

   Styling composes the existing card / section-title / muted-body
   tokens. Nothing new is introduced to the design system.
   ============================================================ */

interface FaqProps {
    entries: FaqEntry[] | null | undefined;
    title?: string;
    eyebrow?: string;
    className?: string;
    headingId?: string;
}

const Faq = ({
    entries,
    title = "Frequently Asked Questions",
    eyebrow = "Questions",
    className = "",
    headingId = "faq-heading",
}: FaqProps) => {
    if (!entries?.length) return null;

    return (
        <section
            className={`scroll-mt-24 ${className}`}
            aria-labelledby={headingId}
        >
            <Reveal>
                <p className="eyebrow mb-3">{eyebrow}</p>
                <h2 id={headingId} className="section-title-sm mb-6">
                    {title}
                </h2>
            </Reveal>

            {/* Not a <dl>: dt/dd are not permitted inside details/summary,
                and details is not permitted content of dl. A heading inside
                <summary> is valid, and h3 under the section's h2 keeps the
                document outline in order. */}
            <div className="flex flex-col gap-3">
                {entries.map(({ q, a }, index) => (
                    <Reveal key={q} delay={index * 60}>
                        <details className="card overflow-hidden [&[open]_.faq-plus]:rotate-45">
                            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold [&::-webkit-details-marker]:hidden">
                                <h3 className="font-sans text-[15px] font-semibold leading-snug text-brand-navy">
                                    {q}
                                </h3>
                                <Plus
                                    size={18}
                                    strokeWidth={1.75}
                                    aria-hidden="true"
                                    className="faq-plus mt-0.5 shrink-0 text-brand-gold transition-transform duration-200 ease-premium motion-reduce:transition-none"
                                />
                            </summary>
                            <div className="border-t border-brand-border px-5 py-4 text-[14.5px] leading-[1.7] text-brand-muted">
                                {a}
                            </div>
                        </details>
                    </Reveal>
                ))}
            </div>
        </section>
    );
};

export default Faq;
