import Link from "next/link";
import { ArrowRight, CalendarCheck, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

import Reveal from "./Reveal";
import {
    PHONE,
    PHONE_TEL,
    SITE_VISIT_PATH,
    siteVisitWhatsappUrl,
} from "../data/projects";
import type { Project } from "../types/project";

/* ============================================================
   SITE-VISIT CTA — the closing band on the home page and on every
   project page.

   ONE component so the site's primary conversion never looks or
   behaves differently depending on which page a visitor reached
   it from. The CTA hierarchy is fixed and deliberate:

     1. Book a Site Visit   — primary. Gold, the only gold button
                              on the page, so it is unmistakably
                              the thing to do next.
     2. WhatsApp            — native green, the company's real
                              channel, one tap on a phone.
     3. Call / Explore      — quiet outline. Present, not shouted.

   Props
   -----
   project        preselects the project in the WhatsApp message
   siteVisitHref  "#enquire" to scroll to a form on this page, or a
                  route (defaults to the Contact page's form).
                  Anchors render as <a>, routes as <Link>.
   showExplore    adds the "Explore Projects" outline button — the
                  home page wants it, a project page does not.
   ============================================================ */

interface SiteVisitCtaProps {
    eyebrow?: string;
    title?: string;
    body?: string;
    project?: Pick<Project, "name"> | null;
    siteVisitHref?: string;
    showExplore?: boolean;
    id?: string;
}

const SiteVisitCta = ({
    eyebrow = "Ready When You Are",
    title = "Ready to Find Your Plot?",
    body,
    project = null,
    siteVisitHref = SITE_VISIT_PATH,
    showExplore = false,
    id = "site-visit-cta",
}: SiteVisitCtaProps) => {
    const isAnchor = siteVisitHref.startsWith("#");
    const whatsappHref = siteVisitWhatsappUrl(project?.name);

    const bookProps = {
        className: "btn-accent btn-lg w-full sm:w-auto",
        children: (
            <>
                <CalendarCheck size={17} aria-hidden="true" />
                Book a Site Visit
            </>
        ),
    };

    /* brand-navy-deep (#081235), not brand-navy (#0D1B4B): this band is the
       last thing before the footer on every page that uses it, and the footer
       is navy-deep. Two different navies meeting produced a visible seam once
       the footer's own CTA banner was removed. */
    return (
        <section id={id} className="scroll-mt-24 bg-brand-navy-deep">
            <div className="container-x section-pad-lg">
                <Reveal className="mx-auto max-w-3xl text-center">
                    <p className="eyebrow-on-dark mb-4">{eyebrow}</p>
                    <h2 className="display-2 mb-5 text-white">{title}</h2>
                    <p className="lede-on-dark mx-auto max-w-2xl">
                        {body ??
                            "Walk the roads, see the boundary and the open spaces, and ask the questions you would ask an advocate. Site visits are free, guided, and there is no obligation at the end of one."}
                    </p>
                </Reveal>

                <Reveal delay={120} className="mt-10">
                    <div className="mx-auto flex max-w-2xl flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                        {isAnchor ? (
                            <a href={siteVisitHref} {...bookProps} />
                        ) : (
                            <Link href={siteVisitHref} {...bookProps} />
                        )}

                        <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-whatsapp btn-lg w-full sm:w-auto"
                        >
                            <FaWhatsapp size={18} aria-hidden="true" className="text-white" />
                            WhatsApp Us
                        </a>

                        {showExplore ? (
                            <Link href="/projects" className="btn-on-dark btn-lg w-full sm:w-auto">
                                Explore Projects
                                <ArrowRight size={16} aria-hidden="true" />
                            </Link>
                        ) : (
                            <a
                                href={`tel:${PHONE_TEL}`}
                                className="btn-on-dark btn-lg numeric-phone w-full sm:w-auto"
                            >
                                <Phone size={16} aria-hidden="true" />
                                {PHONE}
                            </a>
                        )}
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default SiteVisitCta;
