import { Link } from "react-router-dom";
import {
    ArrowRight,
    FileText,
    Home as HomeIcon,
    MapPin,
    Ruler,
} from "lucide-react";

import EnquiryForm from "../Components/EnquiryForm";
import Reveal from "../Components/Reveal";
import Seo from "../Components/Seo";
import Breadcrumbs from "../Components/Breadcrumbs";
import Faq from "../Components/Faq";
import HeroCanvas from "../Components/HeroCanvas";
import MediaPlaceholder from "../Components/MediaPlaceholder";
import { FaWhatsapp } from "react-icons/fa6";

import { getProject, whatsappEnquiryUrl } from "../data/projects";
import { fullGraphForPath, getRouteSeo, projectFaqs } from "../data/seo.js";
import { HOUSE_GALLERY } from "../data/media";

/* ============================================================
   IND. HOUSES PAGE — Sri Alakananda Townships
   Bhadradri Individual Houses. All figures, highlights, amenities
   and gallery images come from src/data/projects.js so this page
   and /projects/visakhapatnam/bhadradri-ind-house can never drift
   apart. The project page is the canonical URL for this content.
   ============================================================ */

const BHADRADRI = getProject("visakhapatnam", "bhadradri-ind-house");
const WHATSAPP_URL = whatsappEnquiryUrl(BHADRADRI);

/* This page and /projects/visakhapatnam/bhadradri-ind-house describe
   the same development, so they must not compete for the same query.
   This one is the canonical landing page for "individual houses"; its
   FAQs are generated from the same verified Bhadradri fields the
   project page uses, so the two never state different figures. */
const IND_HOUSES_SEO = getRouteSeo("/projects/independent-houses");
const IND_HOUSES_FAQS = projectFaqs(BHADRADRI);

const HERO_IMAGE_URL = BHADRADRI.image;
/* Gallery comes from the media library rather than the plain URL
   list, so each frame gets a real description and a srcSet. */
const GALLERY_IMAGES = HOUSE_GALLERY;
const HIGHLIGHTS = BHADRADRI.highlights;
const AMENITIES = BHADRADRI.amenities;

const SPECS = [
    { icon: FileText, label: "L.P. No.", value: BHADRADRI.lpNo },
    { icon: Ruler, label: "Total Extent", value: BHADRADRI.extent },
    { icon: HomeIcon, label: "Total Houses", value: BHADRADRI.plots },
    { icon: MapPin, label: "Plot Size", value: BHADRADRI.size },
];

const IndHouses = () => {
    return (
        <main className="w-full bg-brand-canvas">
            <Seo
                {...IND_HOUSES_SEO}
                image={BHADRADRI.image}
                imageAlt={`${BHADRADRI.name} at ${BHADRADRI.address}`}
                jsonLd={fullGraphForPath("/projects/independent-houses")}
            />

            {/* ============ HERO BANNER ============ */}
            <section className="relative flex min-h-[320px] w-full items-center overflow-hidden sm:min-h-[400px]">
                {/* Hero is this page's LCP element: eager, high priority,
                    async decode when photo exists; branded canvas when awaiting. */}
                {HERO_IMAGE_URL ? (
                    <>
                        <img
                            src={HERO_IMAGE_URL}
                            alt={`${BHADRADRI.name} at ${BHADRADRI.address}`}
                            fetchPriority="high"
                            decoding="async"
                            className="hero-media"
                        />
                        <div className="hero-scrim-left pointer-events-none absolute inset-0" aria-hidden="true" />
                    </>
                ) : (
                    <HeroCanvas note="Project photography awaiting" />
                )}
                {/* py-14 matches the Videos / Resale / Contact heroes. Without
                    it this copy had no floor at all — it only stayed clear of
                    the frame because min-h happened to exceed it. */}
                <div className="container-x relative py-14">
                    <div className="flex flex-wrap gap-2 mb-4">
                        <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-navy">
                            Individual Houses
                        </span>
                        <span className="rounded-full bg-brand-navy/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
                            VMRDA &amp; APRERA Approved
                        </span>
                    </div>
                    <h1 className="mb-3 font-serif font-bold text-white">
                        {BHADRADRI.name}
                    </h1>
                    {/* shrink-0 (as everywhere else on the site) so the pin
                        keeps its size, and items-start so it sits against the
                        first line rather than floating between two wrapped
                        ones on a phone. */}
                    <p className="flex items-start gap-2 text-base text-white/90 sm:text-lg">
                        <MapPin size={18} className="mt-1 shrink-0 text-brand-gold" aria-hidden="true" />
                        {BHADRADRI.address}
                    </p>
                </div>
            </section>

            <div className="container-narrow py-12 sm:py-16">
                <Breadcrumbs trail={IND_HOUSES_SEO.breadcrumb} className="mb-8" />

                {/* ============ SPEC STRIP ============ */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-12">
                    {SPECS.map((spec) => (
                        <div
                            key={spec.label}
                            className="card flex flex-col gap-1 p-4"
                        >
                            <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-muted">
                                <spec.icon size={13} className="text-brand-gold" aria-hidden="true" />
                                {spec.label}
                            </span>
                            <span className="break-words text-[15px] font-semibold text-brand-navy">
                                {spec.value}
                            </span>
                        </div>
                    ))}
                </div>

                {/* ============ OVERVIEW ============ */}
                <section className="mb-12">
                    <h2 className="section-title-sm mb-4">Project Overview</h2>
                    <div className="flex flex-col gap-4 max-w-3xl">
                        {BHADRADRI.overview.map((paragraph) => (
                            <p
                                key={paragraph}
                                className="section-lede"
                            >
                                {paragraph}
                            </p>
                        ))}
                    </div>

                    <Link
                        to={BHADRADRI.path}
                        className="link-cta mt-6"
                    >
                        View the full project page
                        <ArrowRight size={13} aria-hidden="true" />
                    </Link>

                    {/* Same stacking rule as the other hero CTA pairs. */}
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                        <a href="#enquire" className="btn-primary w-full sm:w-auto">
                            Enquire Now
                            <ArrowRight size={16} />
                        </a>
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-whatsapp w-full sm:w-auto"
                        >
                            <FaWhatsapp size={18} aria-hidden="true" className="text-white" />
                            WhatsApp Us
                        </a>
                    </div>
                </section>

                {/* ============ LAND SURVEY NUMBERS ============
                    Same land schedule the project detail page carries,
                    reproduced verbatim from the official project page. */}
                {BHADRADRI.surveyNumbers && (
                    <section className="mb-12">
                        <h2 className="section-title-sm mb-6">Land Survey Numbers</h2>
                        <div className="card p-5 sm:p-6">
                            <p className="max-w-3xl text-[14px] leading-[1.75] text-brand-muted">
                                {BHADRADRI.surveyNumbers}
                            </p>
                            <p className="mt-3 text-[12.5px] leading-[1.6] text-brand-muted/80">
                                Survey particulars as published by Sri Alakananda Townships.
                                Please verify the land schedule against the approved layout
                                plan and the registered documents before purchase.
                            </p>
                        </div>
                    </section>
                )}

                {/* ============ HIGHLIGHTS ============ */}
                <section className="mb-12">
                    <h2 className="section-title-sm mb-6">Highlights</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {HIGHLIGHTS.map(({ icon: Icon, label }) => (
                            <div
                                key={label}
                                className="card flex items-center gap-3 px-4 py-3"
                            >
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand-navy">
                                    <Icon size={18} strokeWidth={1.5} />
                                </span>
                                <span className="text-[14px] font-medium text-brand-navy">
                                    {label}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ============ AMENITIES ============ */}
                <section className="mb-12">
                    <h2 className="section-title-sm mb-6">Amenities</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                        {AMENITIES.map(({ icon: Icon, label }) => (
                            <div
                                key={label}
                                className="card flex flex-col items-center gap-2.5 p-4 text-center"
                            >
                                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-tint text-brand-navy">
                                    <Icon size={20} strokeWidth={1.5} />
                                </span>
                                <span className="text-[11.5px] font-medium leading-[1.35] text-brand-navy">
                                    {label}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ============ GALLERY ============ */}
                <section className="mb-12">
                    <h2 className="section-title-sm mb-6">Gallery</h2>
                    {GALLERY_IMAGES && GALLERY_IMAGES.length > 0 ? (
                        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                            {GALLERY_IMAGES.map((photo, i) => (
                                <Reveal
                                    as="li"
                                    key={photo.src}
                                    delay={(i % 3) * 80}
                                    className="media-frame media-zoom group aspect-[4/3]"
                                >
                                    <img
                                        src={photo.src}
                                        srcSet={photo.srcSet}
                                        sizes="(min-width: 640px) 33vw, 46vw"
                                        alt={photo.alt}
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </Reveal>
                            ))}
                        </ul>
                    ) : (
                        <MediaPlaceholder
                            label="House photography awaiting"
                            note="Real photographs of Bhadradri individual houses will be displayed here once supplied by the developer."
                        />
                    )}
                </section>

                {/* ============ FAQ ============ */}
                <Faq
                    entries={IND_HOUSES_FAQS}
                    title="Bhadradri Individual Houses — Questions & Answers"
                    headingId="ind-houses-faq-heading"
                    className="mb-12"
                />

                {/* ============ ENQUIRY FORM ============ */}
                {/* Enquiry — the same shared form as the Contact page, with
                    this project preselected. Previously these inputs had no
                    state and the submit button did nothing at all. */}
                <section id="enquire" className="scroll-mt-24">
                    <h2 className="section-title-sm mb-2">Enquire About This Project</h2>
                    <p className="section-lede mb-7 max-w-2xl">
                        Send us your requirement and we'll come back with current
                        availability, pricing and the next site-visit slot.
                    </p>
                    <div className="panel max-w-2xl p-5 sm:p-8">
                        <EnquiryForm
                            idPrefix="bhadradri"
                            defaultProject={BHADRADRI.name}
                            lockProject
                        />
                    </div>
                </section>
            </div>
        </main>
    );
};

export default IndHouses;