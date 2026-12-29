import {
    Phone,
    Mail,
    MapPin,
    Clock,
    ShieldCheck,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

import EnquiryForm from "../components/EnquiryForm";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import Breadcrumbs from "../components/Breadcrumbs";
import Faq from "../components/Faq";
import MapEmbed from "../components/MapEmbed";
import {
    EMAIL,
    PHONE,
    PHONE_TEL,
    PROJECTS,
    WHATSAPP_URL,
} from "../data/projects";
import {
    OFFICE_ADDRESS,
    MAP_EMBED_URL,
    MAP_DIRECTIONS_URL,
} from "../data/site";
import { routeSeoFor } from "../data/seo";

/* ============================================================
   CONTACT PAGE — Sri Alakananda Townships

   The enquiry form has no backend, so rather than a button that
   silently does nothing it composes the enquiry into a WhatsApp
   message (their primary channel) with an email fallback. The
   visitor always gets a real, completed action.

   Everything is styled from the global system in src/app/globals.css.
   ============================================================ */

/* Phone, email and the WhatsApp URL are imported from
   src/data/projects.ts — they were duplicated here, which is exactly
   how a number ends up changed in one place and not the other. */

/* The office address, used for both the map embed and the directions
   link so the two can never point at different places.

   ⚠ NOT VERIFIABLE FROM THE OFFICIAL SITE. srialakanandatownship.in
   publishes only "Visakhapatnam" as its location, plus the phone
   number and email — no street address anywhere on the site or its
   contact page. This street line predates the audit and has been
   left in place rather than deleted, because removing a real office
   address is the more damaging mistake if it is correct. Confirm it
   with the company and either keep it or cut it back to
   "Visakhapatnam, Andhra Pradesh". The same address is asserted in
   the JSON-LD PostalAddress on the home page — change both together. */


const CONTACT_INFO = [
    {
        icon: Phone,
        label: "Phone",
        value: PHONE,
        href: `tel:${PHONE_TEL}`,
        external: false,
    },
    {
        icon: FaWhatsapp,
        label: "WhatsApp",
        value: PHONE,
        href: WHATSAPP_URL,
        external: true,
    },
    {
        icon: Mail,
        label: "Email",
        value: EMAIL,
        href: `mailto:${EMAIL}`,
        external: false,
    },
    {
        icon: MapPin,
        label: "Office",
        value: "Dondaparthy, Visakhapatnam, Andhra Pradesh - 530035",
        href: "#map",
        external: false,
    },
];

/* Reassurance strip directly under the form — every claim here is
   already stated elsewhere on the site, nothing new is promised. */
const ASSURANCES = [
    { icon: Clock, text: "We typically reply the same working day." },
    { icon: ShieldCheck, text: "Your details are only used to answer your enquiry." },
    { icon: MapPin, text: "Free guided site visits can be arranged on request." },
];

const NEARBY_PROJECTS = PROJECTS.filter((project) =>
    ["aero-connect", "ramabhanam", "highway-city"].includes(project.slug)
);

const CONTACT_SEO = routeSeoFor("/contact");

const Contact = () => {
    return (
        <main className="w-full bg-brand-canvas">

            {/* The navy "Let's Find Your Plot" hero banner was removed on
                2026-09-08 at the client's instruction. This page now opens
                straight into the breadcrumb and the form.

                Its <h1> went with it, so the form heading below was promoted
                from h2 to h1 — a page with no h1 has no accessible name for
                its main content and would fail the one-h1-per-page rule the
                rest of the site keeps. It still carries .section-title-sm, so
                nothing about it looks different.

                CONTACT_HERO is still the OG/social share card — read by the
                route's metadata in src/app/contact/page.tsx — which is
                metadata rather than a banner. */}
            {/* ============ BREADCRUMB ============ */}
            <div className="border-b border-brand-border bg-brand-canvas">
                <div className="container-narrow py-3">
                    <Breadcrumbs trail={CONTACT_SEO.breadcrumb} />
                </div>
            </div>

            {/* id="site-visit" is the destination of SITE_VISIT_PATH — the
                header CTA, the mobile action bar and the home page's hero
                all resolve here, so "Book a Site Visit" always lands on a
                form that can actually book one. scroll-mt clears the
                sticky header. */}
            <section id="site-visit" className="scroll-mt-24 bg-white lg:scroll-mt-28">
                {/* container-narrow shares its gutter ramp with container-x,
                    so this section lines up with the rest of the site. */}
                <div className="container-narrow section-pad grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-10">
                    {/* ---- Send us a message ---- */}
                    <Reveal>
                        <div className="h-full border-t border-brand-border py-6 sm:py-8">
                            {/* h1, not h2: this is the page's only heading of
                                rank since the hero banner was removed. The
                                class is unchanged, so it renders identically. */}
                            <h1 className="section-title-sm mb-2">
                                Book a Site Visit or Send a Message
                            </h1>
                            <p className="section-lede mb-7">
                                Tell us which layout you would like to see and when suits you.
                                Site visits are free and guided, and there is no obligation at
                                the end of one.
                            </p>

                            {/* Shared with the Ind. Houses page — one form, one set
                                of validation rules, one submit path. */}
                            <EnquiryForm idPrefix="contact" />
                        </div>
                    </Reveal>

                    {/* ---- Contact Information ---- */}
                    <Reveal delay={120}>
                        <div className="flex h-full flex-col gap-5">
                            <div className="rounded-panel bg-brand-navy p-6 shadow-card sm:p-8">
                                <h2 className="mb-1.5 font-serif text-[26px] font-semibold leading-tight text-white">
                                    Contact Information
                                </h2>
                                <span className="rule-accent mb-7" aria-hidden="true" />

                                <ul className="flex flex-col gap-5">
                                    {CONTACT_INFO.map(({ icon: Icon, label, value, href, external }) => {
                                        const isWhatsApp = label === "WhatsApp";
                                        return (
                                            <li key={label}>
                                                <a
                                                    href={href}
                                                    {...(external
                                                        ? { target: "_blank", rel: "noopener noreferrer" }
                                                        : {})}
                                                    className="group flex items-start gap-3.5"
                                                >
                                                    <span
                                                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${isWhatsApp
                                                            ? "bg-whatsapp-green text-white group-hover:bg-whatsapp-teal"
                                                            : "bg-white/10 text-brand-gold group-hover:bg-white/20"
                                                            }`}
                                                    >
                                                        <Icon size={18} aria-hidden="true" />
                                                    </span>
                                                    <span className="leading-tight">
                                                        <span
                                                            className={`mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] ${isWhatsApp ? "text-whatsapp-green" : "text-brand-gold"
                                                                }`}
                                                        >
                                                            {label}
                                                        </span>
                                                        <span className="block text-[14px] leading-[1.55] text-brand-on-dark transition-colors group-hover:text-white">
                                                            {value}
                                                        </span>
                                                    </span>
                                                </a>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>

                            {/* Map — now queries the actual registered office rather
                                than the generic city, and links to the same place. */}
                            <div id="map" className="scroll-mt-24 lg:flex-1">
                                <MapEmbed
                                    title="Sri Alakananda Townships office location"
                                    locationName="Sri Alakananda Townships Office"
                                    address={OFFICE_ADDRESS}
                                    src={MAP_EMBED_URL}
                                    directionsUrl={MAP_DIRECTIONS_URL}
                                    className="h-60 sm:h-64 lg:h-full lg:min-h-[240px] w-full"
                                />
                            </div>
                        </div>
                    </Reveal>
                </div>

                {/* ---- Reassurance strip ---- */}
                <div className="container-narrow pb-[var(--section-space)]">
                    <Reveal>
                        <ul className="grid gap-5 border-t border-brand-border pt-8 sm:grid-cols-3 sm:gap-8">
                            {ASSURANCES.map(({ icon: Icon, text }) => (
                                <li key={text} className="flex items-start gap-3">
                                    <Icon
                                        size={18}
                                        strokeWidth={1.6}
                                        aria-hidden="true"
                                        className="mt-0.5 shrink-0 text-brand-gold"
                                    />
                                    <span className="text-[14px] leading-[1.6] text-brand-muted">
                                        {text}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </div>
            </section>

            {/* ============ NEARBY PROJECTS ============ */}
            {/* ============ FAQ ============ */}
            <section className="border-t border-brand-border bg-white">
                <div className="container-narrow section-pad">
                    <Faq
                        entries={CONTACT_SEO.faqs}
                        eyebrow="Common Questions"
                        title="Getting in Touch"
                        headingId="contact-faq-heading"
                    />
                </div>
            </section>

            <section className="bg-brand-canvas">
                <div className="container-narrow section-pad">
                    <Reveal>
                        <p className="eyebrow mb-3">While You&apos;re Here</p>
                        <h2 className="section-title-sm mb-8">Nearby Projects</h2>
                    </Reveal>
                    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {NEARBY_PROJECTS.map((project, index) => (
                            <Reveal as="li" key={project.path} delay={index * 90}>
                                <ProjectCard project={project} variant="compact" />
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </section>
        </main>
    );
};

export default Contact;
