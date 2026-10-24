"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import {
    ArrowRight,
    CalendarCheck,
    CheckCircle2,
    Circle,
    Download,
    ExternalLink,
    FileText,
    Info,
    LandPlot,
    MapPin,
    Maximize2,
    Ruler,
    ScrollText,
    ShieldCheck,
    Signpost,
    Tag,
    X,
    ZoomIn,
    ZoomOut,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

import { hasAsset, isIllustrative } from "../data/media";
import Breadcrumbs from "./Breadcrumbs";
import EnquiryForm from "./EnquiryForm";
import Faq from "./Faq";
import HeroCanvas from "./HeroCanvas";
import MapEmbed from "./MapEmbed";
import MediaPlaceholder from "./MediaPlaceholder";
import ProjectCard from "./ProjectCard";
import ProjectImage from "./ProjectImage";
import Reveal from "./Reveal";
import SiteVisitCta from "./SiteVisitCta";
import { useBrochureAvailability } from "../hooks/useBrochureAvailability";
import {
    EMAIL,
    PHONE,
    PHONE_TEL,
    getRelatedProjects,
    requireProject,
    whatsappEnquiryUrl,
} from "../data/projects";
import { projectSeo } from "../data/seo";
import type { Project, ProjectDocument } from "../types/project";

/* ============================================================
   PROJECT DETAIL — one template, every /projects/:city/:slug.

   Sri Lakshmi Narasimha Nagar is the prototype: it is the only
   layout whose client material currently fills every block, so it
   is the only one that renders all of them. That is the whole
   design of this file — EVERY section is gated on its own data, so
   the same template gives a fully-documented layout a long sales
   page and a thinly-documented one a short, honest page with no
   empty shells in it.

   Order, and the buyer question each section answers:

     hero            what is this, where, what stage
     breadcrumb      where am I
     quick facts     the five numbers that decide interest
     introduction    what is it, in prose
     why this        why should I care
     master plan     what does the layout actually look like
     location        why here
     amenities       what is being built
     documentation   what paperwork exists
     brochure        can I take it away
     gallery         show me the site
     FAQ             the questions people actually ask
     site-visit CTA  how do I see it
     enquiry         how do I reach you
     related         what else is there

   The pictures sit after the paperwork on purpose: the facts are
   what a buyer came to check, and the gallery reads better once
   they are settled.

   THREE RULES THIS FILE ENFORCES
   ------------------------------
   1. Nothing renders a fact the data does not carry. A missing
      master plan is a labelled placeholder naming the asset; a
      missing brochure offers a real WhatsApp request rather than a
      dead download link; a project with no before/after hides the
      section entirely rather than pairing two stock photographs.
   2. An amenity grid is read as a statement of fact about the
      site, so only confirmed items are in it. Unconfirmed
      developer claims (`amenityClaims`) are carried in the data
      and rendered NOWHERE — they are not promoted into the grid.
   3. Jurisdiction is never rendered as approval. Where a project
      publishes an L.P. number without naming an approving
      authority, the page prints the number and stops.

   RENDERING
   ---------
   A Client Component: the master-plan viewer, the gallery
   lightbox and the brochure check all need the browser. The route
   (src/app/projects/[city]/[slug]/page.tsx) renders it on the
   server first and owns the metadata and JSON-LD. It passes the
   route segments rather than the project itself, because a
   project's highlights carry icon components, which cannot be
   serialised across the server/client boundary.
   ============================================================ */

interface SectionProps {
    id: string;
    title: string;
    eyebrow?: string;
    children: ReactNode;
    className?: string;
    note?: string;
}

const Section = ({ id, title, eyebrow, children, className = "", note }: SectionProps) => (
    <section id={id} className={`scroll-mt-28 ${className}`} aria-labelledby={`${id}-heading`}>
        <Reveal>
            {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
            <h2 id={`${id}-heading`} className="section-title-sm mb-6">
                {title}
            </h2>
        </Reveal>
        {children}
        {note && (
            <p className="mt-5 max-w-3xl text-[12.5px] leading-[1.7] text-brand-muted/85">{note}</p>
        )}
    </section>
);

/* ============================================================
   MASTER PLAN — the section buyers open first.

   The drawing is rendered `object-contain` and never cropped: a
   layout plan with its edge cut off is worse than no plan. Click
   opens a full-screen viewer with a real zoom toggle, because the
   plot numbers on a five-acre plan are unreadable at page width.
   The verified callouts sit beside it so the drawing is already
   legible before anyone opens it.
   ============================================================ */
const MasterPlan = ({ project }: { project: Project }) => {
    const plan = project.assets.masterPlan;
    const [open, setOpen] = useState(false);
    const [zoomed, setZoomed] = useState(false);

    useEffect(() => {
        if (!open) return undefined;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false);
        };
        document.addEventListener("keydown", onKeyDown);
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [open]);

    if (!plan) return null;

    const ready = hasAsset(plan);
    const caption = `${project.name} — Layout Plan`;

    return (
        <Section
            id="master-plan"
            eyebrow="The Layout"
            title="Master Plan"
            className="mb-14"
            note="The layout plan is provided for orientation. Plot dimensions, road widths and open-space allocations should be read off the sanctioned layout copy, which our team will show you on site."
        >
            <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-start lg:gap-8">
                <Reveal>
                    <figure>
                        {ready ? (
                            <button
                                type="button"
                                onClick={() => setOpen(true)}
                                aria-label={`Open the ${project.name} layout plan full screen`}
                                className="group relative block w-full overflow-hidden rounded-panel border border-brand-border bg-white shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element -- a layout plan must keep its own aspect ratio and is never cropped */}
                                <img
                                    src={plan.src}
                                    alt={plan.alt}
                                    loading="lazy"
                                    decoding="async"
                                    className="mx-auto block h-auto max-h-[360px] sm:max-h-[420px] w-auto max-w-full object-contain p-3 sm:p-5"
                                />
                                <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-control bg-brand-navy/90 px-3 py-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm transition-colors group-hover:bg-brand-navy">
                                    <Maximize2 size={13} aria-hidden="true" />
                                    Zoom
                                </span>
                            </button>
                        ) : (
                            <MediaPlaceholder
                                label="Master Plan"
                                /* The real image's alt is already written in
                                   media.ts — reuse it so the accessible name
                                   is the descriptive one either way. */
                                ariaLabel={plan.alt}
                                /* Buyer-facing, not an internal asset spec:
                                   this frame is what a visitor sees, and the
                                   previous note read as a production to-do
                                   ("2000px wide or larger"). It also names
                                   only the one thing that is true while the
                                   slot is empty — the sanctioned copy exists,
                                   it is simply not published here. Nothing
                                   generated or reconstructed may fill it. */
                                note="Sanctioned layout plan available on request or at a site visit."
                            />
                        )}
                        <figcaption className="mt-3 flex items-center gap-2 text-[13px] text-brand-muted">
                            <Tag size={13} aria-hidden="true" className="shrink-0 text-brand-gold" />
                            {caption}
                        </figcaption>
                    </figure>
                </Reveal>

                {/* What the drawing shows, in words — so the section is
                    useful even before the artwork lands, and readable on a
                    phone where the plan itself is not. */}
                {project.masterPlanFacts && (
                    <Reveal delay={120}>
                        <dl className="flex flex-col divide-y divide-brand-border overflow-hidden rounded-panel border border-brand-border bg-white">
                            {project.masterPlanFacts.map((fact) => (
                                <div
                                    key={fact.label}
                                    className="flex items-baseline justify-between gap-4 px-5 py-4"
                                >
                                    <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-brand-muted">
                                        {fact.label}
                                    </dt>
                                    {/* Right-aligned tabular figures: "40 ft wide"
                                        under "30 ft wide" only reads as a table if
                                        the digits share a width. */}
                                    <dd className="numeric-data text-right text-[15px] leading-snug text-brand-navy">
                                        {fact.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </Reveal>
                )}
            </div>

            {/* The most important paragraph on this page. Plot dimensions
                are not uniform and the page has to say so at the point
                somebody is reading the drawing — not in a collapsed FAQ
                three sections further down. */}
            {project.plotInfo?.note && (
                <Reveal delay={160}>
                    <div className="mt-5 flex gap-3.5 rounded-card border border-brand-gold/40 bg-brand-gold-tint p-5">
                        <Ruler
                            size={19}
                            strokeWidth={1.6}
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 text-brand-navy"
                        />
                        <p className="text-[14px] leading-[1.7] text-brand-navy">
                            {project.plotInfo.note}
                        </p>
                    </div>
                </Reveal>
            )}

            {/* Full-screen viewer */}
            {open && ready && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={caption}
                    className="fixed inset-0 z-[100] bg-brand-navy-deep/97 backdrop-blur-sm"
                >
                    <div className="absolute right-4 top-4 z-10 flex gap-2">
                        <button
                            type="button"
                            onClick={() => setZoomed((z) => !z)}
                            aria-label={zoomed ? "Zoom out" : "Zoom in"}
                            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                        >
                            {zoomed ? <ZoomOut size={20} aria-hidden="true" /> : <ZoomIn size={20} aria-hidden="true" />}
                        </button>
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            autoFocus
                            aria-label="Close the layout plan viewer"
                            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                        >
                            <X size={22} aria-hidden="true" />
                        </button>
                    </div>

                    {/* Zoomed, the wrapper scrolls in both directions — which
                        is the only way to read plot numbers on a plan this
                        wide on a phone. */}
                    <div className={`flex h-full w-full items-center justify-center p-4 pt-20 ${zoomed ? "overflow-auto" : "overflow-hidden"}`}>
                        {/* eslint-disable-next-line @next/next/no-img-element -- the zoom viewer shows the plan at its natural size */}
                        <img
                            src={plan.src}
                            alt={plan.alt}
                            className={
                                zoomed
                                    ? "h-auto w-[180%] max-w-none rounded-card bg-white sm:w-[140%]"
                                    : "mx-auto max-h-[80vh] max-w-[85vw] w-auto rounded-card bg-white object-contain"
                            }
                        />
                    </div>

                    <p className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 text-center text-sm text-brand-on-dark">
                        {caption}
                    </p>
                </div>
            )}
        </Section>
    );
};

/* ============================================================
   GALLERY — swipes on a phone, grids from `sm`, lightbox on both.

   An empty gallery renders labelled awaiting frames rather than
   repeating the card photograph or padding the grid with stock:
   whatever is in this grid, a visitor reads as a photograph OF
   THIS LAYOUT.
   ============================================================ */
const Gallery = ({ project }: { project: Project }) => {
    const images = project.gallery;
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const close = useCallback(() => setActiveIndex(null), []);

    /* When a project has no supplied site photography the gallery falls
       back to the card image, which for one project is an illustration.
       "…project development view 1" would then describe a place that was
       never photographed. See isIllustrative in src/data/media.ts. */
    const imageAlt = (src: string, index: number) =>
        isIllustrative(src)
            ? `Illustrative visual representing ${project.name}, a planned development at ${project.address}. Not a photograph of the site.`
            : `${project.name} project development view ${index + 1} — ${project.address}`;

    useEffect(() => {
        if (activeIndex === null) return undefined;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") close();
            if (event.key === "ArrowRight")
                setActiveIndex((i) => (i === null ? i : (i + 1) % images.length));
            if (event.key === "ArrowLeft")
                setActiveIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length));
        };

        document.addEventListener("keydown", onKeyDown);
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [activeIndex, close, images.length]);

    /* No photographs at all. For a project whose assets are being
       managed this is "not supplied yet" and says so; for any other it
       cannot happen, because the card photograph is always in the list. */
    if (!images.length) {
        if (!project.assets.declared) return null;

        return (
            <Section
                id="gallery"
                eyebrow="Gallery"
                title={`${project.name} in Pictures`}
                className="mb-14"
                note="Site photography for this layout is awaited from the developer. We would rather show you nothing than show you a photograph of somewhere else — book a site visit and see it directly."
            >
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {[
                        "Entrance & approach road",
                        "Internal roads & demarcated plots",
                        "Park & open spaces",
                    ].map((label, index) => (
                        <Reveal as="li" key={label} delay={index * 80}>
                            <MediaPlaceholder
                                label={label}
                                ariaLabel={`${project.name} project development view — ${label.toLowerCase()} at ${project.address}`}
                                ratio="frame-4x3"
                                note="Awaiting original project photography"
                            />
                        </Reveal>
                    ))}
                </ul>
            </Section>
        );
    }

    const featured = (index: number) => images.length >= 3 && index === 0;

    return (
        <Section
            id="gallery"
            eyebrow="Gallery"
            title={`${project.name} in Pictures`}
            className="mb-14"
        >
            {/* One list, two layouts: a snap rail that swipes on a phone,
                a feature-plus-grid from `sm`. No duplicated markup, so the
                lightbox indices cannot disagree between breakpoints. */}
            <ul className="snap-rail flex gap-3 pb-2 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
                {images.map((src, index) => (
                    <Reveal
                        as="li"
                        key={src}
                        delay={(index % 3) * 70}
                        className={`snap-item w-[78%] shrink-0 sm:w-auto ${
                            featured(index) ? "sm:col-span-2 lg:row-span-2" : ""
                        }`}
                    >
                        <button
                            type="button"
                            onClick={() => setActiveIndex(index)}
                            aria-label={`Open image ${index + 1} of ${images.length} for ${project.name}`}
                            className="group relative block h-full w-full overflow-hidden rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
                        >
                            <ProjectImage
                                src={src}
                                alt={imageAlt(src, index)}
                                className={`w-full object-cover transition-transform duration-[900ms] ease-premium group-hover:scale-[1.05] motion-reduce:transform-none ${
                                    featured(index)
                                        ? "h-52 sm:h-72 lg:h-full lg:min-h-[336px]"
                                        : "h-52 sm:h-40"
                                }`}
                            />
                            <span className="pointer-events-none absolute inset-0 bg-brand-navy/0 transition-colors duration-300 group-hover:bg-brand-navy/20" />
                            <span className="pointer-events-none absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/0 text-white opacity-0 transition-all duration-300 group-hover:bg-white/95 group-hover:text-brand-navy group-hover:opacity-100">
                                <Maximize2 size={14} aria-hidden="true" />
                            </span>
                        </button>
                    </Reveal>
                ))}
            </ul>

            {/* Lightbox */}
            {activeIndex !== null && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={`${project.name} gallery viewer`}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-navy-deep/95 p-4 backdrop-blur-sm"
                    onClick={close}
                >
                    <button
                        type="button"
                        onClick={close}
                        autoFocus
                        aria-label="Close gallery viewer"
                        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                    >
                        <X size={22} aria-hidden="true" />
                    </button>
                    <ProjectImage
                        src={images[activeIndex]}
                        alt={imageAlt(images[activeIndex], activeIndex)}
                        loading="eager"
                        className="max-h-[85vh] w-auto max-w-full rounded-card object-contain"
                        onClick={(event) => event.stopPropagation()}
                    />
                    <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-brand-on-dark">
                        {activeIndex + 1} / {images.length}
                    </p>
                </div>
            )}
        </Section>
    );
};


/* ---------- Detail page ---------- */
interface ProjectDetailProps {
    city: string;
    slug: string;
}

const ProjectDetail = ({ city, slug }: ProjectDetailProps) => {
    /* The route has already answered 404 for an unknown pair, so this
       lookup always succeeds when the page renders. */
    const project = requireProject(city, slug);
    const related = getRelatedProjects(project);
    const whatsappUrl = whatsappEnquiryUrl(project);
    const { hero, brochure, documentFile } = project.assets;
    /* `brochure` is always { path, filename } for a project with a
       provisioned folder (see src/data/brochures.ts) — it is a known
       EXPECTED location, not proof the PDF has been uploaded. This
       hook is the actual proof: a live HEAD check against that path,
       so dropping a file into public/brochures/<slug>/ turns the
       button on with no code change and no rebuild. */
    const brochureAvailable = useBrochureAvailability(brochure?.path);

    /* The hero photograph, in three states:
         · a supplied asset               → use it
         · a slot declared but still null → branded ground, honestly noted
         · no slot at all                 → the project's card photograph
       The middle case is what keeps a stock photograph from introducing
       a layout it is not a photograph of. */
    const heroPhoto = hasAsset(hero) ? hero.src : hero ? null : project.image;
    /* Any project hero with no photograph is awaiting one — not just the
       layouts that happen to have a declared asset slot. */
    const heroAwaiting = !heroPhoto;

    /* The five facts that qualify interest. Filtered, because a layout
       that publishes no plot count must show four tiles rather than a
       tile with a dash in it. */
    const quickFacts = [
        { icon: Ruler, label: "Total Extent", value: project.extent },
        {
            icon: LandPlot,
            /* Unit from the published count, as on ProjectCard. */
            label: /Houses$/i.test(project.plots ?? "") ? "Total Houses" : "Total Plots",
            value: project.plots,
        },
        { icon: Tag, label: "Type", value: project.type === "Plots" ? "Residential Plots" : project.type },
        { icon: MapPin, label: "Location", value: project.address },
        { icon: CheckCircle2, label: "Status", value: project.badge },
    ].filter((fact) => Boolean(fact.value));

    /* Hero spec line — the three numbers, nothing else. */
    const heroStats = [project.extent, project.plots, project.badge].filter(Boolean);

    /* Documentation rows. A project with a `documents` block gets the
       curated version; every other project gets its L.P. number and
       survey particulars in the same shape, so the section never
       disappears on a layout that does publish an approval. */
    const fallbackDocuments: (ProjectDocument | null)[] = [
        {
            label: "Layout Permission (L.P.) No.",
            value: project.lpNo,
            note: "As published by Sri Alakananda Townships.",
        },
        project.approval
            ? {
                  label: "Approving Authority",
                  value: project.approval,
                  note: "Reproduced from the developer's own project page.",
              }
            : null,
        {
            label: "Total Extent",
            value: [project.extent, project.plots].filter(Boolean).join(" · "),
            note: project.size ? `Plot sizes ${project.size}.` : undefined,
        },
    ];
    const documents: ProjectDocument[] =
        project.documents ??
        fallbackDocuments.filter((row): row is ProjectDocument => row !== null);

    /* Title, description, canonical, breadcrumb trail and FAQs all come
       from src/data/seo.ts, which derives them from this project's
       fields (or uses the hand-written pair the project supplies). The
       route's generateMetadata() and the sitemap read the same entry,
       so the page, its sitemap row and its <head> cannot drift. */
    const seo = projectSeo(project);

    return (
        <>
            {/* ============ 1. HERO ============ */}
            <section className="relative flex min-h-[460px] items-end overflow-hidden sm:min-h-[540px] lg:min-h-[620px]">
                {heroPhoto ? (
                    <>
                        <ProjectImage
                            src={heroPhoto}
                            alt={hero?.alt ?? `${project.name} at ${project.address}`}
                            loading="eager"
                            className="hero-media"
                            /* A hero framed for the banner (see ImageAsset.position)
                               is cropped around its subject. `sizes` is the width
                               it actually renders at under object-cover: on the
                               taller phone and tablet heroes a 16:9 image is drawn
                               ~2.5× and ~1.2× the viewport width. */
                            {...(hero?.position
                                ? {
                                      sizes: "(max-width: 639px) 250vw, (max-width: 1023px) 120vw, 100vw",
                                      width: hero.width,
                                      height: hero.height,
                                      style: { objectPosition: hero.position },
                                  }
                                : {})}
                        />
                        <div
                            className="hero-scrim-deep pointer-events-none absolute inset-0"
                            aria-hidden="true"
                        />
                    </>
                ) : (
                    <HeroCanvas
                        note={heroAwaiting ? "Project photography awaiting" : undefined}
                    />
                )}

                <div className="container-x relative w-full pb-10 pt-20 sm:pb-14 sm:pt-28 lg:pb-16">
                    <div className="max-w-3xl">
                        {project.eyebrow && (
                            <Reveal immediate>
                                <p className="eyebrow-on-dark mb-4">{project.eyebrow}</p>
                            </Reveal>
                        )}

                        <Reveal immediate delay={60}>
                            <h1 className="display-1">{project.name}</h1>
                        </Reveal>

                        {project.tagline && (
                            <Reveal immediate delay={120}>
                                <p className="mt-4 font-serif text-[19px] italic leading-snug text-brand-gold sm:text-[23px]">
                                    {project.tagline}
                                </p>
                            </Reveal>
                        )}

                        <Reveal immediate delay={180}>
                            <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] text-white/90 sm:text-[17px]">
                                <MapPin size={17} className="shrink-0 text-brand-gold" aria-hidden="true" />
                                {project.address}
                                {project.landmark && (
                                    <span className="text-white/75">· Near {project.landmark}</span>
                                )}
                            </p>
                        </Reveal>

                        {/* The three numbers, on the hero. Someone who reads
                            nothing else on this page has still seen the extent,
                            the plot count and the stage. */}
                        {heroStats.length > 0 && (
                            <Reveal immediate delay={230}>
                                <ul className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2">
                                    {heroStats.map((stat) => (
                                        <li key={stat} className="chip chip-on-dark">
                                            {stat}
                                        </li>
                                    ))}
                                </ul>
                            </Reveal>
                        )}

                        <Reveal immediate delay={280}>
                            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                                <a href="#site-visit" className="btn-accent btn-lg w-full sm:w-auto">
                                    <CalendarCheck size={17} aria-hidden="true" />
                                    Book a Site Visit
                                </a>
                                <a href="#enquire" className="btn-on-light btn-lg w-full sm:w-auto">
                                    Enquire Now
                                    <ArrowRight size={16} aria-hidden="true" />
                                </a>
                                {/* WhatsApp is deliberately NOT a third button
                                    here. Its native green is as loud as the gold
                                    primary, and three equal-weight buttons in one
                                    row means nothing is primary. It stays one tap
                                    away everywhere it already was: the header
                                    utility strip on desktop, the fixed action bar
                                    on mobile, and the enquiry panel below. */}
                            </div>
                        </Reveal>

                        {/* The permission number, on the hero, verbatim. No
                            approving authority is named unless the source names
                            one — see the rule at the top of this file. */}
                        <Reveal immediate delay={340}>
                            <p className="mt-7 flex items-start gap-2.5 border-t border-white/20 pt-5 text-[12.5px] leading-[1.6] text-white/75 sm:text-[13px]">
                                <ScrollText
                                    size={15}
                                    className="mt-0.5 shrink-0 text-brand-gold"
                                    aria-hidden="true"
                                />
                                <span>
                                    {project.lpNo}
                                    {project.jurisdiction ? ` · ${project.jurisdiction}` : ""}
                                    {project.approval ? ` · ${project.approval}` : ""}
                                    {" — as published by the developer. "}
                                    <a href="#documentation" className="underline underline-offset-4 hover:text-white">
                                        See the documentation
                                    </a>
                                </span>
                            </p>
                        </Reveal>
                    </div>
                </div>

            </section>

            {/* ============ 2. BREADCRUMB ============ */}
            <div className="border-b border-brand-border bg-white">
                <div className="container-x py-3.5">
                    <Breadcrumbs trail={seo.breadcrumb} />
                </div>
            </div>

            {/* ============ 3. QUICK PROJECT FACTS ============ */}
            <section aria-label="Key project facts" className="border-b border-brand-border bg-brand-navy">
                <div className="container-x py-8 sm:py-10">
                    <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                        {/* The tile classes ride on <Reveal> itself rather
                            than on a nested div: a <dl> may wrap its dt/dd in
                            one <div>, not two. */}
                        {quickFacts.map((fact, index) => (
                            <Reveal
                                key={fact.label}
                                delay={index * 60}
                                variant="fade"
                                className="spec-tile-dark h-full"
                            >
                                <dt className="spec-label-dark">
                                    <fact.icon size={13} aria-hidden="true" />
                                    {fact.label}
                                </dt>
                                <dd className="spec-value-dark">{fact.value}</dd>
                            </Reveal>
                        ))}
                    </dl>
                </div>
            </section>

            <div className="container-x max-w-[1120px] section-pad">
                {/* ============ 4. PROJECT INTRODUCTION ============ */}
                <Section
                    id="overview"
                    eyebrow="Introduction"
                    title={`About ${project.name}`}
                    className="mb-14"
                >
                    <div className="flex max-w-3xl flex-col gap-4">
                        {project.overview.map((paragraph, index) => (
                            <Reveal key={paragraph} delay={index * 70}>
                                <p className="section-lede">{paragraph}</p>
                            </Reveal>
                        ))}
                    </div>

                    {/* ---- Example plot dimensions ----
                        From the client's Sep 2026 product sheets, and only
                        for the layouts where those examples agree with the
                        plot-size range this project already publishes —
                        src/data/clientData.ts does that filtering, so a
                        contradicting example never reaches this component.

                        Worded as EXAMPLES throughout. A buyer thinks in
                        feet, so the dimension is genuinely useful; the one
                        thing this block must never do is let a single
                        example be read as the size of all the plots, which
                        is why the note sits in the same box rather than
                        under it. */}
                    {project.plotSizeExamples && project.plotSizeExamples.examples.length > 0 && (
                        <Reveal delay={140}>
                            <div className="mt-6 max-w-3xl rounded-panel border border-brand-border bg-brand-canvas p-5 sm:p-6">
                                <h3 className="mb-3 flex items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-muted">
                                    <Ruler size={14} aria-hidden="true" className="text-brand-gold" />
                                    Plot sizes include
                                </h3>
                                <ul className="flex flex-wrap gap-2">
                                    {project.plotSizeExamples.examples.map((example) => (
                                        <li key={example.dimensions} className="chip">
                                            {example.dimensions} · {example.area}
                                        </li>
                                    ))}
                                </ul>
                                <p className="mt-3 text-[13.5px] leading-[1.7] text-brand-muted">
                                    {project.plotSizeExamples.note} The published range for this
                                    layout is {project.size}. Ask us for the dimensions of the
                                    specific plot numbers you are considering.
                                </p>
                            </div>
                        </Reveal>
                    )}
                </Section>

                {/* ============ 5. WHY THIS PROJECT ============
                    Cards where the project supplies reasons; the compact
                    highlight strip otherwise. Both come from the data. */}
                {project.whyThisProject ? (
                    <Section
                        id="why"
                        eyebrow="Why This Project"
                        title="What Makes This Layout Worth a Visit"
                        className="mb-14"
                    >
                        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            {project.whyThisProject.map(({ icon: Icon, title, body }, index) => (
                                <Reveal as="li" key={title} delay={(index % 2) * 90} className="h-full">
                                    <div className="feature-card group">
                                        <span className="icon-tile">
                                            <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                                        </span>
                                        <h3 className="feature-title">{title}</h3>
                                        <p className="feature-body">{body}</p>
                                    </div>
                                </Reveal>
                            ))}
                        </ul>

                        {project.highlights.length > 0 && (
                            <Reveal delay={180}>
                                <ul className="mt-6 flex flex-wrap gap-2">
                                    {project.highlights.map(({ label }) => (
                                        <li key={label} className="chip chip-muted">
                                            {label}
                                        </li>
                                    ))}
                                </ul>
                            </Reveal>
                        )}
                    </Section>
                ) : (
                    project.highlights.length > 0 && (
                        <Section
                            id="why"
                            eyebrow="Why This Project"
                            title="What Makes This Layout Worth a Visit"
                            className="mb-14"
                        >
                            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                {project.highlights.map(({ icon: Icon, label }, index) => (
                                    <Reveal as="li" key={label} delay={(index % 2) * 80} className="h-full">
                                        <div className="card group flex h-full items-center gap-3.5 px-4 py-4 hover:border-brand-navy/20 hover:shadow-card">
                                            <span className="icon-tile h-10 w-10">
                                                <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                                            </span>
                                            <span className="text-[14px] font-medium leading-snug text-brand-navy">
                                                {label}
                                            </span>
                                        </div>
                                    </Reveal>
                                ))}
                            </ul>
                        </Section>
                    )
                )}

                {/* ============ 6. MASTER PLAN ============ */}
                <MasterPlan project={project} />

                {/* ============ 7. LOCATION ============ */}
                <Section
                    id="location"
                    eyebrow="Location"
                    title={project.locationAdvantage?.heading ?? "Location & Connectivity"}
                    className="mb-14"
                >
                    {project.locationAdvantage?.intro && (
                        <Reveal>
                            <p className="section-lede mb-6 max-w-3xl">
                                {project.locationAdvantage.intro}
                            </p>
                        </Reveal>
                    )}

                    {project.locationAdvantage && project.locationAdvantage.landmarks.length > 0 && (
                        <Reveal delay={80}>
                            {/* Labelled so the row reads as what it is. These
                                are named landmarks, not measured distances,
                                and an unlabelled chip saying "Near Visakha
                                Airport" invites a reader to supply a number
                                nobody published. */}
                            <p id="location-highlights" className="spec-label mb-3">
                                Location Highlights
                            </p>
                            <ul aria-labelledby="location-highlights" className="mb-8 flex flex-wrap gap-2">
                                {project.locationAdvantage.landmarks.map((landmark) => (
                                    <li key={landmark} className="chip chip-muted">
                                        <Signpost size={12} aria-hidden="true" className="text-brand-gold" />
                                        {landmark}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    )}

                    <div className="grid items-start gap-6 lg:grid-cols-2">
                        <div className="flex flex-col gap-4">
                            <div className="card p-5">
                                <h3 className="font-serif text-[19px] font-semibold text-brand-navy">
                                    Site Address
                                </h3>
                                <p className="mt-2 flex items-start gap-2 text-sm text-brand-muted">
                                    <MapPin
                                        size={16}
                                        className="mt-0.5 shrink-0 text-brand-navy"
                                        aria-hidden="true"
                                    />
                                    {project.siteAddress}
                                </p>
                                <a
                                    href={project.mapLinkUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="link-cta mt-4"
                                >
                                    Open in Google Maps
                                    <ExternalLink size={13} aria-hidden="true" />
                                </a>
                            </div>

                            {project.connectivity && (
                                <div>
                                    {/* Attribution ABOVE the table, not under it.
                                        A distance a visitor has already read as a
                                        project fact is not un-read by a footnote. */}
                                    {project.connectivityNote && (
                                        <p className="mb-3 flex gap-2.5 rounded-card border border-brand-border bg-brand-canvas px-4 py-3 text-[12.5px] leading-[1.65] text-brand-muted">
                                            <Info
                                                size={15}
                                                strokeWidth={1.6}
                                                aria-hidden="true"
                                                className="mt-0.5 shrink-0 text-brand-gold"
                                            />
                                            {project.connectivityNote}
                                        </p>
                                    )}
                                    <ul className="card flex flex-col divide-y divide-brand-border">
                                        {project.connectivity.map(({ place, distance }) => (
                                            <li
                                                key={place}
                                                className="flex items-center justify-between gap-4 px-4 py-3.5"
                                            >
                                                <span className="flex items-center gap-2 text-sm text-brand-muted">
                                                    <Circle
                                                        size={7}
                                                        className="shrink-0 fill-brand-gold text-brand-gold"
                                                        aria-hidden="true"
                                                    />
                                                    {place}
                                                </span>
                                                <span className="numeric-data shrink-0 text-[14px] text-brand-navy">
                                                    {distance}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        <div className="h-full min-h-[320px] overflow-hidden rounded-panel shadow-soft">
                            <MapEmbed
                                title={`Map showing ${project.name} at ${project.address}`}
                                locationName={project.name}
                                address={project.address}
                                src={project.mapEmbedUrl}
                                directionsUrl={project.mapLinkUrl}
                                className="h-full min-h-[320px] w-full"
                            />
                        </div>
                    </div>
                </Section>

                {/* ============ 8. AMENITIES & INFRASTRUCTURE ============ */}
                {project.amenities.length > 0 && (
                    <Section
                        id="amenities"
                        eyebrow="Infrastructure"
                        title="Amenities & Infrastructure"
                        className="mb-14"
                    >
                        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                            {project.amenities.map(({ icon: Icon, label }, index) => (
                                <Reveal
                                    as="li"
                                    key={label}
                                    variant="fade"
                                    delay={(index % 4) * 60}
                                    className="h-full"
                                >
                                    <div className="card group flex h-full flex-col items-center gap-3 p-4 text-center hover:border-brand-navy/20 hover:shadow-card sm:p-5">
                                        <span className="icon-tile h-11 w-11">
                                            <Icon size={19} strokeWidth={1.5} aria-hidden="true" />
                                        </span>
                                        <span className="text-[12px] font-medium leading-[1.4] text-brand-navy">
                                            {label}
                                        </span>
                                    </div>
                                </Reveal>
                            ))}
                        </ul>

                        {/* The "Stated in the project material — to be
                            confirmed" panel was removed on 2026-09-08 at the
                            client's instruction.

                            `amenityClaims` is still carried on the project
                            entries in src/data/projects.ts and is deliberately
                            left UNRENDERED. Those strings are the developer's
                            promotional claims, not confirmed amenities, so
                            they must not be folded into the grid above — a
                            tile in that grid reads as a statement of fact
                            about the site. Unverified and unshown is the
                            correct state until the client confirms them. */}
                    </Section>
                )}

                {/* ============ 9. APPROVAL & DOCUMENTATION ============ */}
                <Section
                    id="documentation"
                    eyebrow="Paperwork"
                    title="Approval & Documentation"
                    className="mb-14"
                >
                    <Reveal>
                        <p className="section-lede mb-6 max-w-3xl">
                            Everything below is reproduced as the developer publishes it. None of
                            it is presented as independently verified — bring your own advocate,
                            and ask to see the originals.
                        </p>
                    </Reveal>

                    <dl className="flex flex-col divide-y divide-brand-border overflow-hidden rounded-panel border border-brand-border bg-white">
                        {documents.map((row) => (
                            <div
                                key={row.label}
                                className="grid gap-1 p-5 sm:grid-cols-[220px_1fr] sm:gap-6 sm:p-6"
                            >
                                <dt className="spec-label pt-0.5">
                                    <ShieldCheck size={13} aria-hidden="true" className="text-brand-gold" />
                                    {row.label}
                                </dt>
                                <dd>
                                    {/* L.P. numbers and survey references — read
                                        digit by digit against a document. */}
                                    <span className="numeric-data block text-[17px] leading-snug text-brand-navy">
                                        {row.value}
                                    </span>
                                    {row.note && (
                                        <span className="mt-1.5 block text-[13px] leading-[1.65] text-brand-muted">
                                            {row.note}
                                        </span>
                                    )}
                                </dd>
                            </div>
                        ))}
                    </dl>

                    {/* A document link appears only when a document exists. */}
                    <Reveal delay={120}>
                        <div className="mt-4 flex flex-col gap-4 rounded-panel border border-brand-border bg-brand-canvas p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                            <p className="max-w-xl text-[13.5px] leading-[1.7] text-brand-muted">
                                {documentFile?.url
                                    ? "The sanctioned layout copy for this project is available to view."
                                    : "The sanctioned layout copy is not published online. Our team will show you the original on a site visit, and you are welcome to have it verified independently."}
                            </p>
                            {documentFile?.url ? (
                                <a
                                    href={documentFile.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-secondary btn-sm shrink-0"
                                >
                                    <FileText size={15} aria-hidden="true" />
                                    View Document
                                </a>
                            ) : (
                                <a href="#site-visit" className="btn-secondary btn-sm shrink-0">
                                    <CalendarCheck size={15} aria-hidden="true" />
                                    Book a Site Visit
                                </a>
                            )}
                        </div>
                    </Reveal>

                    {/* Land schedule, verbatim — every slash, comma, letter
                        suffix and "p"/"Part" reference intact. Never summarised. */}
                    {project.surveyNumbers && (
                        <div className="card mt-4 flex gap-4 p-5 sm:p-6">
                            <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand-navy sm:flex">
                                <ScrollText size={19} strokeWidth={1.5} aria-hidden="true" />
                            </span>
                            <div>
                                <h3 className="mb-2 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-muted">
                                    Land Survey Numbers
                                </h3>
                                {/* The land schedule is a dense run of survey
                                    numbers; tabular figures keep the digit groups
                                    scannable without turning it into a table. */}
                                <p className="numeric max-w-3xl text-[14px] leading-[1.75] text-brand-muted">
                                    {project.surveyNumbers}
                                </p>
                                <p className="mt-3 text-[12.5px] leading-[1.6] text-brand-muted/80">
                                    Please verify the land schedule against the sanctioned layout
                                    plan and the registered documents before purchase.
                                </p>
                            </div>
                        </div>
                    )}
                </Section>

                {/* ============ 10. BROCHURE ============ */}
                <Section id="brochure" eyebrow="Take It With You" title="Project Brochure" className="mb-14">
                    <Reveal>
                        <div className="panel flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                            <div className="flex items-start gap-4">
                                <span className="icon-tile">
                                    <FileText size={20} strokeWidth={1.5} aria-hidden="true" />
                                </span>
                                <div>
                                    <h3 className="feature-title mb-1">{project.name} — brochure</h3>
                                    <p className="feature-body max-w-md">
                                        View or download the {project.name} project brochure for layout details and project information.
                                    </p>
                                </div>
                            </div>

                            {/* Direct download link when the PDF is actually present at its
                                public/brochures/<slug>/ path (checked live by
                                useBrochureAvailability above); safe disabled button when
                                awaited. Never routes to WhatsApp. */}
                            {brochure && brochureAvailable ? (
                                <a
                                    href={brochure.path}
                                    download={brochure.filename}
                                    aria-label={`Download ${project.name} brochure PDF`}
                                    className="btn-primary shrink-0"
                                >
                                    <Download size={16} aria-hidden="true" />
                                    Download Brochure
                                </a>
                            ) : (
                                <button
                                    disabled
                                    type="button"
                                    aria-label={`Download ${project.name} brochure PDF (Awaiting asset)`}
                                    className="btn-secondary opacity-60 cursor-not-allowed shrink-0"
                                >
                                    <Download size={16} aria-hidden="true" />
                                    Brochure Awaited
                                </button>
                            )}
                        </div>
                    </Reveal>
                </Section>

                {/* ============ 11. GALLERY ============
                    Sits after the brochure on purpose: the paperwork
                    sections above are what a buyer came to check, and the
                    pictures read better as the thing you look at once the
                    facts are settled. Same component, same data, same
                    lightbox — only the position moved. */}
                <Gallery project={project} />

                {/* The walkthrough video section was removed on 2026-09-08.
                    Project videos now live in exactly one place — the
                    dedicated /projects/videos page, reachable from VIDEOS in
                    the header. `project.youtubeId` is still carried in the
                    data and is still read by src/data/seo.ts for this
                    project's VideoObject structured data, so the video
                    remains discoverable to search without a second copy of
                    it on this page. */}

                {/* ============ 12. FAQ ============
                    The entries come from src/data/seo.ts — either the
                    project's own written set or the set derived from its
                    fields. Either way the FAQPage markup and the visible
                    text are literally the same strings. */}
                <Faq
                    entries={seo.faqs}
                    title={`${project.name} — Questions & Answers`}
                    headingId="project-faq-heading"
                    className="mb-4"
                />
            </div>

            {/* ============ 14. SITE-VISIT CTA ============ */}
            <SiteVisitCta
                id="site-visit"
                project={project}
                siteVisitHref="#enquire"
                eyebrow="See It For Yourself"
                title="See the Location for Yourself."
                body={`Explore the layout, understand the surroundings and experience the location in person. Site visits to ${project.locality} are free and guided, with no obligation afterwards.`}
            />

            <div className="container-x max-w-[1120px] section-pad">
                {/* ============ 15. ENQUIRY / WHATSAPP ============ */}
                <Section
                    id="enquire"
                    eyebrow="Get in Touch"
                    title={`Enquire About ${project.name}`}
                    className="mb-14"
                >
                    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
                        {/* The shared enquiry form — the same component the
                            Contact page uses, with the project preselected and
                            the dropdown hidden because the context is already
                            unambiguous. It composes a WhatsApp message with a
                            mailto fallback; there is no backend and this page
                            does not pretend otherwise. */}
                        <div className="panel p-5 sm:p-8">
                            <EnquiryForm
                                defaultProject={project.name}
                                lockProject
                                idPrefix={`enq-${project.slug}`}
                            />
                        </div>

                        <aside className="flex flex-col gap-4 rounded-panel bg-brand-navy p-6 text-white">
                            <h3 className="font-serif text-[21px] font-semibold text-white">
                                Prefer to talk?
                            </h3>
                            <p className="text-[14px] leading-relaxed text-brand-on-dark">
                                Speak to our team about plot availability, current pricing and
                                site visits for {project.name}.
                            </p>
                            <a href={`tel:${PHONE_TEL}`} className="btn-on-light numeric-phone">
                                {PHONE}
                            </a>
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-whatsapp"
                            >
                                <FaWhatsapp size={18} aria-hidden="true" className="text-white" />
                                WhatsApp Us
                            </a>
                            <a
                                href={`mailto:${EMAIL}`}
                                className="text-center text-xs text-brand-on-dark underline-offset-4 transition-colors hover:text-white hover:underline"
                            >
                                {EMAIL}
                            </a>
                            <p className="mt-1 border-t border-white/10 pt-4 text-[12px] leading-[1.6] text-brand-on-dark/80">
                                Prices and availability change — we quote them live rather than
                                publishing figures that go stale.
                            </p>
                        </aside>
                    </div>
                </Section>

                {/* ============ 16. RELATED PROJECTS ============ */}
                {related.length > 0 && (
                    <Section id="related" eyebrow="Keep Exploring" title="Related Projects">
                        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {related.map((item, index) => (
                                <Reveal as="li" key={item.path} delay={index * 80}>
                                    <ProjectCard project={item} variant="compact" />
                                </Reveal>
                            ))}
                        </ul>
                        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                            <Link href="/projects" className="link-cta">
                                View All Projects
                                <ArrowRight size={15} aria-hidden="true" />
                            </Link>
                            {/* Descriptive internal link into the district this
                                layout sits in — anchor text a crawler and a
                                buyer both read the same way. */}
                            <Link href="/projects" className="link-cta">
                                More plots in {project.cityName}
                                <ArrowRight size={15} aria-hidden="true" />
                            </Link>
                        </div>
                    </Section>
                )}
            </div>
        </>
    );
};

export default ProjectDetail;
