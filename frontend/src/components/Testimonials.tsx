import { Quote } from "lucide-react";

import Reveal from "./Reveal";
import { TESTIMONIALS } from "../data/testimonials";

/* ============================================================
   TESTIMONIALS — renders nothing until real, consented customer
   quotes exist in src/data/testimonials.ts.

   Returning null on an empty list means the home page never shows
   an empty rail, and no invented quote can reach production by
   accident. See the header comment in the data file.
   ============================================================ */

const Testimonials = () => {
    if (TESTIMONIALS.length === 0) return null;

    return (
        <section className="bg-white">
            <div className="container-x section-pad">
                <Reveal className="mx-auto mb-12 max-w-2xl text-center">
                    <p className="eyebrow mb-3">In Their Words</p>
                    <h2 className="section-title mb-4">Trusted by the Families We Build For</h2>
                    <p className="section-lede">
                        The measure of a layout is how the people living on it talk about
                        it years later.
                    </p>
                </Reveal>

                <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {TESTIMONIALS.map((item, index) => (
                        <Reveal as="li" key={item.name} delay={index * 90} className="h-full">
                            <figure className="card flex h-full flex-col gap-5 p-6 sm:p-7">
                                <Quote
                                    size={26}
                                    strokeWidth={1.4}
                                    aria-hidden="true"
                                    className="shrink-0 text-brand-gold"
                                />
                                <blockquote className="flex-1 text-[15px] leading-[1.75] text-brand-muted">
                                    {item.quote}
                                </blockquote>
                                <figcaption className="border-t border-brand-border pt-4">
                                    <span className="block font-serif text-[16px] font-semibold text-brand-navy">
                                        {item.name}
                                    </span>
                                    <span className="mt-0.5 block text-[12.5px] leading-snug text-brand-muted">
                                        {item.context}
                                        {item.year ? ` · ${item.year}` : ""}
                                    </span>
                                </figcaption>
                            </figure>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Testimonials;
