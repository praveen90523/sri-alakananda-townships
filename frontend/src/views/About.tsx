import Link from "next/link";
import {
    ArrowRight,
    BadgeCheck,
    CalendarCheck,
    CheckCircle2,
    Compass,
    Download,
    FileSearch,
    FileSignature,
    FileText,
    Handshake,
    Images,
    Landmark,
    LandPlot,
    Layers,
    MapPin,
    MapPinned,
    Navigation,
    Route,
    Ruler,
    ScrollText,
    Search,
    SlidersHorizontal,
    Sprout,
    Trees,
    Users,
} from "lucide-react";

import Breadcrumbs from "../components/Breadcrumbs";
import HeroCanvas from "../components/HeroCanvas";
import Reveal from "../components/Reveal";
import {
    COMPANY_STATS,
    CITIES,
    LOCATION_GROUPS,
    PROJECTS,
    SITE_VISIT_PATH,
} from "../data/projects";
import { routeSeoFor } from "../data/seo";

/* ============================================================
   ABOUT — the company page, not a project page.

   This is the one route on the site whose subject is the
   business rather than a layout, and it is written that way:
   no plot counts in the headline, no project photograph as the
   hero, no "why choose us" pitch. It answers who the company is,
   what it develops, where, and how it goes about it.

   EVERYTHING COUNTABLE IS DERIVED
   -------------------------------
   The regional cards, the portfolio list and the four figures in
   "At a Glance" all read from src/data/projects.ts — LOCATION_GROUPS,
   PROJECTS and COMPANY_STATS. Nothing about the portfolio is typed
   into this file, so adding or removing a project updates this page
   on its own and the page can never claim a layout that is not in
   the data.

   IMAGERY
   -------
   One editorial photograph, in the company introduction. Every other
   section is typographic or uses the branded <HeroCanvas> ground. The
   district cards deliberately do NOT borrow project photographs the
   way the Locations page does: one of those is an AI-generated
   illustration, and on a page about the company it would read as a
   photograph of a real site. A restrained treatment is the honest
   option and it keeps the page about the brand rather than about one
   project.

   CLAIMS
   ------
   No years in business, no customer count, no awards, no
   certifications, no appreciation or returns. The only numbers are
   the four counted ones.
   ============================================================ */

const ABOUT_SEO = routeSeoFor("/about");

/* ---- 5. What we do ---- */
const WHAT_WE_DO = [
    {
        icon: MapPin,
        step: "01",
        title: "Location-Led Development",
        body: "We look at locations through the lens of accessibility, surrounding development, connectivity and residential relevance.",
    },
    {
        icon: Layers,
        step: "02",
        title: "Planned Layouts",
        body: "Our developments are structured around planned plot arrangements, internal roads, open spaces and other layout elements applicable to each project.",
    },
    {
        icon: BadgeCheck,
        step: "03",
        title: "Approval-Focused Development",
        body: "Where applicable, project approvals and sanctioned layout information form an important part of the development process and the information presented to buyers.",
    },
    {
        icon: Route,
        step: "04",
        title: "Infrastructure & Site Development",
        body: "Roads, drainage, lighting, water-related infrastructure, open spaces and other site-development elements are considered according to the requirements and approved provisions of each layout.",
    },
    {
        icon: FileText,
        step: "05",
        title: "Project Information",
        body: "We bring together project details, location information, plot specifications, layout plans, documentation and other relevant information so buyers can understand a property before making a decision.",
    },
];

/* ---- 6. Our approach ---- */
const APPROACH = [
    {
        icon: MapPin,
        step: "01",
        title: "Location",
        body: "We identify locations with consideration for accessibility, surrounding development and future residential relevance.",
    },
    {
        icon: Layers,
        step: "02",
        title: "Planning",
        body: "The land is organised into a considered layout with roads, plots, open spaces and required infrastructure provisions.",
    },
    {
        icon: FileSignature,
        step: "03",
        title: "Approvals",
        body: "Applicable planning and statutory approvals form an important part of the development process.",
    },
    {
        icon: Route,
        step: "04",
        title: "Development",
        body: "Infrastructure and site-development elements are implemented according to the project and its approved provisions.",
    },
    {
        icon: Users,
        step: "05",
        title: "Customer Choice",
        body: "Buyers can explore the location, layout, plot options and project information before deciding which property suits their requirements.",
    },
];

/* ---- 7. What we stand for ---- */
const STANDS_FOR = [
    {
        icon: Compass,
        title: "Planned Development",
        body: "Good plotted development begins with thoughtful planning — from the overall layout to the way people will access and use the property.",
    },
    {
        icon: MapPinned,
        title: "Location Matters",
        body: "We focus on locations where accessibility, surrounding infrastructure and regional development can add practical value to the property decision.",
    },
    {
        icon: FileSearch,
        title: "Clarity in Information",
        body: "A buyer should be able to understand the location, layout, plot details, approvals and other relevant project information before making a decision.",
    },
    {
        icon: Sprout,
        title: "Long-Term Thinking",
        body: "A residential plot can become a home, a family asset or part of a longer-term property plan. Our developments are approached with that perspective in mind.",
    },
];

/* ---- 8. Regional presence ----
   The three descriptions are the only regional prose on the page.
   The localities beside them come from LOCATION_GROUPS, so a new
   project in a new locality appears here without an edit. */
const REGION_COPY: Record<string, string> = {
    visakhapatnam:
        "Residential plotted developments in and around the Visakhapatnam region.",
    vizianagaram:
        "A significant part of our portfolio is located across the Vizianagaram region.",
    anakapalli:
        "Our portfolio also extends toward the Anakapalli region and the surrounding highway corridor.",
};

/* The client asked (Oct 2026) for the Vizianagaram card on THIS page
   to lead with Bhogapuram, with the district as its label. Only the
   card's presentation changes: the localities and the layout count
   still come from LOCATION_GROUPS. The link searches the Projects page
   for "Bhogapuram", which matches the layouts whose locality is
   Bhogapuram (AERO Connect today) and picks up any added later. */
const REGION_CARD_OVERRIDES: Record<
    string,
    { name: string; label: string; copy: (count: number) => string; href: string }
> = {
    vizianagaram: {
        name: "Bhogapuram",
        label: "Vizianagaram District",
        copy: (count) =>
            `Bhogapuram is a key development location in Vizianagaram district, where ${count} of our layouts are located across the region.`,
        href: "/projects?city=vizianagaram&q=Bhogapuram",
    },
};

/* ---- 11. Why location matters ---- */
const LOCATION_FACTORS = [
    {
        icon: Navigation,
        title: "Connectivity",
        body: "How easily the location connects to important roads, towns and surrounding areas.",
    },
    {
        icon: Landmark,
        title: "Existing Infrastructure",
        body: "The schools, hospitals, transport, commercial areas and other facilities already supporting the surrounding region.",
    },
    {
        icon: Route,
        title: "Growth Corridors",
        body: "Areas experiencing infrastructure development and changing residential demand.",
    },
    {
        icon: Trees,
        title: "Neighbourhood Context",
        body: "The character, accessibility and existing development around the plotted layout.",
    },
    {
        icon: Sprout,
        title: "Future Possibilities",
        body: "Locations that can remain relevant as the surrounding region develops.",
    },
];

/* ---- 12. Buyer experience ---- */
const BUYER_JOURNEY = [
    {
        icon: Search,
        step: "01",
        title: "Discover",
        body: "Explore projects by location, development and project type.",
    },
    {
        icon: FileSearch,
        step: "02",
        title: "Understand",
        body: "Review the layout, plot details, location and available project documentation.",
    },
    {
        icon: SlidersHorizontal,
        step: "03",
        title: "Compare",
        body: "Consider different locations, plot sizes, orientations and project features according to your requirements.",
    },
    {
        icon: MapPin,
        step: "04",
        title: "Visit",
        body: "See the location and layout in person through a site visit.",
    },
    {
        icon: CheckCircle2,
        step: "05",
        title: "Decide",
        body: "Choose the property that best fits your plans and requirements.",
    },
];

/* ---- 13. The details matter ---- */
const DETAIL_ITEMS = [
    { icon: Layers, label: "Layout Information" },
    { icon: LandPlot, label: "Plot Details" },
    { icon: MapPinned, label: "Location Information" },
    { icon: BadgeCheck, label: "Approval Details" },
    { icon: Ruler, label: "Survey Information" },
    { icon: ScrollText, label: "Project Documentation" },
    { icon: Images, label: "Site Photographs" },
    { icon: Download, label: "Brochures" },
    { icon: Handshake, label: "Site-Visit Assistance" },
];

/* ---- 15. What defines us ---- */
const DEFINES = [
    {
        icon: LandPlot,
        title: "Residential Plot Focus",
        body: "Our portfolio is built around plotted residential development.",
    },
    {
        icon: MapPinned,
        title: "Regional Understanding",
        body: "Our projects are concentrated across Visakhapatnam, Vizianagaram and Anakapalli.",
    },
    {
        icon: Navigation,
        title: "Location-Led Thinking",
        body: "We consider accessibility, surrounding development and the wider location when planning projects.",
    },
    {
        icon: FileText,
        title: "Project-Level Information",
        body: "Every project has its own location, layout, specifications and documentation — and those details matter.",
    },
    {
        icon: Layers,
        title: "A Portfolio to Explore",
        body: "Different locations and layouts give buyers the opportunity to find a property aligned with their plans.",
    },
];

const STAT_ICONS = [Layers, Ruler, LandPlot, MapPinned];
const STATS = COMPANY_STATS.map((stat, index) => ({
    ...stat,
    icon: STAT_ICONS[index] ?? BadgeCheck,
}));

/* Projects grouped by district, in the order CITIES declares them —
   read from the data rather than listed here. */
const PORTFOLIO = CITIES.map((city) => ({
    ...city,
    projects: PROJECTS.filter((project) => project.city === city.slug),
})).filter((group) => group.projects.length > 0);

const About = () => (
    <main className="w-full bg-brand-canvas">

        {/* ============ 1. HERO ============
            The branded navy ground rather than a project photograph:
            this page is about the company, and leading with one layout
            would make that layout the subject. */}
        <section className="relative flex min-h-[420px] w-full items-center overflow-hidden sm:min-h-[500px] lg:min-h-[560px]">
            <HeroCanvas />

            <div className="container-x relative z-10 py-16 sm:py-20">
                <Reveal immediate>
                    <p className="eyebrow-on-dark mb-5">About Sri Alakananda Townships</p>
                </Reveal>

                <Reveal immediate delay={80}>
                    <h1 className="display-1 max-w-4xl">
                        Thoughtfully Planned Residential Plots Across Andhra Pradesh
                    </h1>
                </Reveal>

                <Reveal immediate delay={160}>
                    <p className="lede-on-dark mt-6 max-w-2xl">
                        Sri Alakananda Townships Pvt. Ltd. develops residential plotted
                        layouts across Visakhapatnam, Vizianagaram and Anakapalli, bringing
                        together considered locations, planned layouts, essential
                        infrastructure and clear project information to help people choose
                        with confidence.
                    </p>
                </Reveal>

                <Reveal immediate delay={240}>
                    <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                        <Link href="/projects" className="btn-accent btn-lg w-full sm:w-auto">
                            Explore Our Projects
                            <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                        <Link href={SITE_VISIT_PATH} className="btn-on-light btn-lg w-full sm:w-auto">
                            <CalendarCheck size={16} aria-hidden="true" />
                            Book a Site Visit
                        </Link>
                    </div>
                </Reveal>
            </div>
        </section>

        <div className="border-b border-brand-border bg-brand-canvas">
            <div className="container-x py-3">
                <Breadcrumbs trail={ABOUT_SEO.breadcrumb} />
            </div>
        </div>

        {/* ============ 2. WHO WE ARE ============ */}
        <section className="bg-white" aria-labelledby="who-we-are">
            <div className="container-x section-pad-lg">
                {/* No photograph: the stock image of a planner that sat in
                    the left column showed no Sri Alakananda site and was
                    removed at the client's request (Oct 2026). The heading
                    takes that column and the copy the wider one. */}
                <div className="grid items-start gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
                    <Reveal className="lg:sticky lg:top-32">
                        <p className="eyebrow mb-3">Who We Are</p>
                        <h2 id="who-we-are" className="section-title">
                            A Company Focused on Residential Plot Development
                        </h2>
                    </Reveal>

                    <div>
                        <Reveal delay={90}>
                            <div className="flex flex-col gap-5 text-[15px] leading-[1.8] text-brand-muted sm:text-base">
                                <p>
                                    Sri Alakananda Townships Pvt. Ltd. is a residential plot
                                    development company with a growing portfolio across
                                    Visakhapatnam, Vizianagaram and Anakapalli.
                                </p>
                                <p>
                                    Our work is centered on developing plotted layouts that give
                                    people the opportunity to choose a residential plot according
                                    to their plans, location preferences and future requirements.
                                </p>
                                <p>
                                    From established urban surroundings to emerging growth
                                    corridors, our projects are planned around the fundamentals
                                    that matter to a plot buyer — location, accessibility, layout
                                    planning, applicable approvals, infrastructure and clear
                                    project information.
                                </p>
                                <p>
                                    We believe a plot is more than a parcel of land. It can be the
                                    starting point for a home, a long-term family plan or a future
                                    property decision.
                                </p>
                                <p className="border-l-2 border-brand-gold pl-5 font-serif text-[17px] italic leading-[1.7] text-brand-navy sm:text-[19px]">
                                    That is why our approach begins with planning the fundamentals
                                    properly.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>

        {/* ============ 3. BRAND STATEMENT ============ */}
        <section className="bg-brand-navy-deep" aria-labelledby="more-than-a-plot">
            <div className="container-x section-pad-lg">
                <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
                    <Reveal>
                        <h2
                            id="more-than-a-plot"
                            className="display-2 text-white"
                        >
                            More Than a Plot.
                            <br />
                            A Place to Begin.
                        </h2>
                    </Reveal>

                    <Reveal delay={120}>
                        <div className="flex flex-col gap-5 lede-on-dark">
                            <p>Every home starts somewhere.</p>
                            <p>
                                For many families, that beginning is a residential plot — a place
                                where plans take shape and the future home begins to become
                                possible.
                            </p>
                            <p>
                                At Sri Alakananda Townships, we focus on developing plotted
                                layouts that provide people with a clear foundation for that next
                                step.
                            </p>

                            {/* The four lines the page turns on, set apart so they
                                read as a statement rather than a sentence. */}
                            <ul className="my-2 flex flex-col gap-2.5 border-l-2 border-brand-gold pl-6">
                                {[
                                    "The location matters.",
                                    "The layout matters.",
                                    "The infrastructure matters.",
                                    "The information matters.",
                                ].map((line) => (
                                    <li
                                        key={line}
                                        className="font-serif text-[19px] font-semibold leading-snug text-white sm:text-[22px]"
                                    >
                                        {line}
                                    </li>
                                ))}
                            </ul>

                            <p>
                                Our role is to bring these elements together through thoughtfully
                                planned residential developments across the regions we serve.
                            </p>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>

        {/* ============ 4. WHAT WE DO ============ */}
        <section className="bg-brand-canvas" aria-labelledby="what-we-do">
            <div className="container-x section-pad-lg">
                <Reveal className="mb-12 max-w-3xl">
                    <p className="eyebrow mb-3">What We Do</p>
                    <h2 id="what-we-do" className="section-title">
                        Residential Plot Development, Planned Around What Matters
                    </h2>
                </Reveal>

                <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                    {WHAT_WE_DO.map(({ icon: Icon, step, title, body }, index) => (
                        <Reveal as="li" key={step} delay={(index % 3) * 90} className="h-full">
                            <div className="feature-card group">
                                <div className="flex items-center justify-between">
                                    <span className="icon-tile">
                                        <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                                    </span>
                                    <span className="numeric-display text-[26px] leading-none text-brand-border">
                                        {step}
                                    </span>
                                </div>
                                <h3 className="feature-title">{title}</h3>
                                <p className="feature-body">{body}</p>
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>

        {/* ============ 5. OUR APPROACH ============ */}
        <section className="bg-brand-navy-deep" aria-labelledby="our-approach">
            <div className="container-x section-pad-lg">
                <Reveal className="mb-12 max-w-3xl">
                    <p className="eyebrow-on-dark mb-4">Our Approach</p>
                    <h2 id="our-approach" className="display-2 mb-5 text-white">
                        How We Approach Every Development
                    </h2>
                    <p className="lede-on-dark">
                        A residential plotted development begins long before a buyer selects a
                        plot.
                    </p>
                </Reveal>

                <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
                    {APPROACH.map(({ icon: Icon, step, title, body }, index) => (
                        <Reveal as="li" key={step} delay={index * 80} className="relative h-full">
                            {/* Connector between stages, desktop only and never
                                trailing off the last one. */}
                            {index < APPROACH.length - 1 && (
                                <span
                                    aria-hidden="true"
                                    className="absolute -right-2 top-6 hidden h-px w-4 bg-white/20 lg:block"
                                />
                            )}
                            <div className="card-on-dark flex h-full flex-col gap-4 p-5 sm:p-6">
                                <span className="icon-tile-dark">
                                    <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                                </span>
                                <div>
                                    <span className="mb-1.5 block font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">
                                        {step}
                                    </span>
                                    <h3 className="font-serif text-[18px] font-semibold leading-snug text-white">
                                        {title}
                                    </h3>
                                </div>
                                <p className="text-[13.5px] leading-[1.7] text-brand-on-dark">
                                    {body}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </ol>
            </div>
        </section>

        {/* ============ 6. WHAT WE STAND FOR ============ */}
        <section className="bg-white" aria-labelledby="stands-for">
            <div className="container-x section-pad-lg">
                <Reveal className="mb-12 max-w-2xl">
                    <p className="eyebrow mb-3">Our Principles</p>
                    <h2 id="stands-for" className="section-title">
                        What Sri Alakananda Stands For
                    </h2>
                </Reveal>

                <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                    {STANDS_FOR.map(({ icon: Icon, title, body }, index) => (
                        <Reveal as="li" key={title} delay={(index % 4) * 80} className="h-full">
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
            </div>
        </section>

        {/* ============ 7. REGIONAL PRESENCE ============
            Cards are built from LOCATION_GROUPS, so the localities and
            the layout counts beside each region are the ones in the
            project data. */}
        <section className="bg-brand-canvas" aria-labelledby="regional-presence">
            <div className="container-x section-pad-lg">
                <Reveal className="mb-12 max-w-3xl">
                    <p className="eyebrow mb-3">Our Regional Presence</p>
                    <h2 id="regional-presence" className="section-title mb-4">
                        Growing Across Three Important Regions
                    </h2>
                    <p className="section-lede">
                        Our portfolio brings together residential plotted developments across
                        three key regions of Andhra Pradesh.
                    </p>
                </Reveal>

                <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {LOCATION_GROUPS.map((group, index) => {
                        const override = REGION_CARD_OVERRIDES[group.slug];
                        const name = override?.name ?? group.name;
                        return (
                        <Reveal as="li" key={group.slug} delay={index * 90} className="h-full">
                            <div className="card-premium p-6 sm:p-7">
                                <div className="flex items-center gap-3">
                                    <span className="icon-tile h-11 w-11">
                                        <MapPinned size={19} strokeWidth={1.5} aria-hidden="true" />
                                    </span>
                                    <div>
                                        <h3 className="font-serif text-[22px] font-semibold leading-tight text-brand-navy">
                                            {name}
                                        </h3>
                                        <p className="numeric mt-0.5 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-brand-gold">
                                            {override
                                                ? override.label
                                                : `${group.count} ${group.count === 1 ? "development" : "developments"}`}
                                        </p>
                                    </div>
                                </div>

                                <p className="mt-5 text-[14px] leading-[1.75] text-brand-muted">
                                    {override ? override.copy(group.count) : REGION_COPY[group.slug]}
                                </p>

                                <p className="mt-4 text-[13px] leading-[1.7] text-brand-navy">
                                    <span className="spec-label mb-1.5 block">Locations</span>
                                    {group.localities.join(" · ")}
                                </p>

                                <Link
                                    href={override?.href ?? `/projects?city=${group.slug}`}
                                    className="link-cta mt-6 border-t border-brand-border pt-4"
                                >
                                    Explore {name} Projects
                                    <ArrowRight size={13} aria-hidden="true" />
                                </Link>
                            </div>
                        </Reveal>
                        );
                    })}
                </ul>
            </div>
        </section>

        {/* ============ 8. PORTFOLIO ============ */}
        <section className="bg-white" aria-labelledby="portfolio">
            <div className="container-x section-pad-lg">
                <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <Reveal className="max-w-2xl">
                        <p className="eyebrow mb-3">Our Portfolio</p>
                        <h2 id="portfolio" className="section-title mb-4">
                            A Portfolio Built Around Residential Plots
                        </h2>
                        <p className="section-lede">
                            Our projects represent different locations, layouts, plot
                            configurations and stages of development — giving buyers the
                            opportunity to explore properties according to their individual
                            requirements.
                        </p>
                    </Reveal>
                    <Reveal variant="fade" delay={120} className="shrink-0">
                        <Link href="/projects" className="btn-secondary">
                            Explore All Projects
                            <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                    </Reveal>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {PORTFOLIO.map((group, index) => (
                        <Reveal key={group.slug} delay={index * 90} className="h-full">
                            <div className="flex h-full flex-col rounded-panel border border-brand-border bg-brand-canvas p-6 sm:p-7">
                                <h3 className="spec-label mb-4 border-b border-brand-border pb-3">
                                    {group.name}
                                </h3>
                                <ul className="flex flex-col gap-2.5">
                                    {group.projects.map((project) => (
                                        <li key={project.slug}>
                                            <Link
                                                href={project.path}
                                                className="group flex items-start gap-2.5 text-[14.5px] leading-snug text-brand-navy transition-colors hover:text-brand-navy-hover"
                                            >
                                                <MapPin
                                                    size={14}
                                                    aria-hidden="true"
                                                    className="mt-0.5 shrink-0 text-brand-gold"
                                                />
                                                <span>
                                                    <span className="font-medium underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-brand-gold">
                                                        {project.name}
                                                    </span>
                                                    <span className="block text-[12.5px] text-brand-muted">
                                                        {project.address}
                                                    </span>
                                                </span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>

        {/* ============ 9. AT A GLANCE ============
            The four counted figures from COMPANY_STATS — arithmetic
            over the project data, not marketing figures. */}
        <section
            aria-label="Portfolio at a glance"
            className="border-y border-brand-border bg-brand-canvas"
        >
            <div className="container-x section-pad-sm">
                <Reveal variant="fade" className="mb-8">
                    <p className="eyebrow">Our Portfolio at a Glance</p>
                </Reveal>

                <ul className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
                    {STATS.map(({ icon: Icon, value, label }, index) => (
                        <Reveal
                            as="li"
                            key={label}
                            variant="fade"
                            delay={index * 70}
                            className={`flex items-start gap-3.5 ${
                                index < STATS.length - 1
                                    ? "lg:border-r lg:border-brand-border"
                                    : ""
                            }`}
                        >
                            <span className="mt-1 flex shrink-0 items-center justify-center text-brand-gold">
                                <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                            </span>
                            <div>
                                <span className="numeric-display block text-[26px] leading-none text-brand-navy sm:text-[32px] lg:text-[36px]">
                                    {value}
                                </span>
                                <span className="mt-2 block font-sans text-[12.5px] font-medium leading-[1.4] text-brand-muted sm:text-[13.5px]">
                                    {label}
                                </span>
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>

        {/* ============ 10. WHY LOCATION MATTERS ============ */}
        <section className="bg-white" aria-labelledby="location-matters">
            <div className="container-x section-pad-lg">
                <Reveal className="mb-12 max-w-2xl">
                    <p className="eyebrow mb-3">Location First</p>
                    <h2 id="location-matters" className="section-title mb-4">
                        Choosing the Right Location Comes First
                    </h2>
                    <p className="section-lede">
                        A residential plot is only as meaningful as the location around it.
                        That is why we pay attention to the factors that shape a property&apos;s
                        everyday relevance.
                    </p>
                </Reveal>

                <ul className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                    {LOCATION_FACTORS.map(({ icon: Icon, title, body }, index) => (
                        <Reveal as="li" key={title} delay={(index % 3) * 90}>
                            <div className="group flex gap-4">
                                <span className="icon-tile">
                                    <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                                </span>
                                <div className="pt-0.5">
                                    <h3 className="feature-title mb-1.5">{title}</h3>
                                    <p className="feature-body">{body}</p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>

        {/* ============ 11. BUYER EXPERIENCE ============ */}
        <section className="bg-brand-canvas" aria-labelledby="buyer-journey">
            <div className="container-x section-pad-lg">
                <Reveal className="mb-12 max-w-2xl">
                    <p className="eyebrow mb-3">The Buyer Experience</p>
                    <h2 id="buyer-journey" className="section-title">
                        From Exploring a Location to Choosing a Plot
                    </h2>
                </Reveal>

                <ol className="mb-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
                    {BUYER_JOURNEY.map(({ icon: Icon, step, title, body }, index) => (
                        <Reveal as="li" key={step} delay={index * 80} className="relative h-full">
                            {index < BUYER_JOURNEY.length - 1 && (
                                <span
                                    aria-hidden="true"
                                    className="absolute -right-2.5 top-6 hidden h-px w-5 bg-brand-border lg:block"
                                />
                            )}
                            <div className="flex h-full flex-col gap-3.5">
                                <span className="icon-tile">
                                    <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                                </span>
                                <div>
                                    <span className="mb-1.5 block font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">
                                        {step}
                                    </span>
                                    <h3 className="feature-title mb-1.5">{title}</h3>
                                    <p className="feature-body">{body}</p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </ol>

                <Reveal variant="fade" delay={160}>
                    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                        <Link href="/projects" className="btn-primary">
                            Explore Projects
                            <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                        <Link href={SITE_VISIT_PATH} className="btn-secondary">
                            <CalendarCheck size={15} aria-hidden="true" />
                            Book a Site Visit
                        </Link>
                    </div>
                </Reveal>
            </div>
        </section>

        {/* ============ 12. THE DETAILS MATTER ============ */}
        <section className="bg-white" aria-labelledby="details-matter">
            <div className="container-x section-pad-lg">
                <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
                    <div>
                        <Reveal>
                            <p className="eyebrow mb-3">Information & Clarity</p>
                            <h2 id="details-matter" className="section-title mb-5">
                                The Details Matter
                            </h2>
                        </Reveal>
                        <Reveal delay={90}>
                            <div className="flex flex-col gap-4 text-[15px] leading-[1.8] text-brand-muted sm:text-base">
                                <p>
                                    Buying a residential plot involves more than choosing a
                                    location and plot number.
                                </p>
                                <p>
                                    It is important to understand the layout, applicable approvals,
                                    survey details, plot dimensions, roads, open spaces, project
                                    documentation and other relevant information associated with
                                    the property.
                                </p>
                                <p>
                                    We aim to make these details easier to access and understand
                                    across our project portfolio.
                                </p>
                            </div>
                        </Reveal>
                        <Reveal delay={160}>
                            <Link href="/projects" className="btn-primary mt-8">
                                Explore Project Details
                                <ArrowRight size={15} aria-hidden="true" />
                            </Link>
                        </Reveal>
                    </div>

                    <Reveal variant="left" delay={120}>
                        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {DETAIL_ITEMS.map(({ icon: Icon, label }) => (
                                <li
                                    key={label}
                                    className="flex items-center gap-3 rounded-card border border-brand-border bg-brand-canvas px-4 py-3.5"
                                >
                                    <Icon
                                        size={16}
                                        strokeWidth={1.6}
                                        aria-hidden="true"
                                        className="shrink-0 text-brand-gold"
                                    />
                                    <span className="text-[13.5px] font-medium leading-snug text-brand-navy">
                                        {label}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </div>
            </div>
        </section>

        {/* ============ 13. PHILOSOPHY ============ */}
        <section className="bg-brand-navy-deep" aria-labelledby="philosophy">
            <div className="container-x section-pad-lg">
                <Reveal className="mx-auto max-w-4xl text-center">
                    <p className="eyebrow-on-dark mb-5">Our Philosophy</p>
                    <h2 id="philosophy" className="display-2 mb-8 text-white">
                        Plan Carefully. Develop Responsibly. Help People Choose with
                        Confidence.
                    </h2>
                </Reveal>

                <Reveal delay={120} className="mx-auto max-w-2xl">
                    <div className="flex flex-col gap-5 text-center lede-on-dark">
                        <p>
                            A residential plot is an important decision for an individual or
                            family.
                        </p>
                        <p>
                            We believe the development process should therefore begin with the
                            fundamentals — location, planning, approvals, infrastructure and
                            information.
                        </p>
                    </div>
                </Reveal>

                <Reveal delay={200}>
                    <ul className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            "Plan carefully.",
                            "Develop responsibly.",
                            "Present information clearly.",
                            "Give buyers the confidence to make their own decision.",
                        ].map((line) => (
                            <li
                                key={line}
                                className="rounded-card border border-white/10 bg-white/[0.05] p-5 font-serif text-[16px] font-semibold leading-snug text-white"
                            >
                                {line}
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>
        </section>

        {/* ============ 14. WHAT DEFINES US ============ */}
        <section className="bg-white" aria-labelledby="defines">
            <div className="container-x section-pad-lg">
                <Reveal className="mb-12 max-w-2xl">
                    <p className="eyebrow mb-3">Why Sri Alakananda</p>
                    <h2 id="defines" className="section-title">
                        What Defines Sri Alakananda
                    </h2>
                </Reveal>

                <ul className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                    {DEFINES.map(({ icon: Icon, title, body }, index) => (
                        <Reveal as="li" key={title} delay={(index % 3) * 90}>
                            <div className="group flex gap-4">
                                <span className="icon-tile">
                                    <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                                </span>
                                <div className="pt-0.5">
                                    <h3 className="feature-title mb-1.5">{title}</h3>
                                    <p className="feature-body">{body}</p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>

        {/* ============ 15. FUTURE-FOCUSED ============ */}
        <section className="bg-brand-canvas" aria-labelledby="future">
            <div className="container-x section-pad-lg">
                <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
                    <div>
                        <Reveal>
                            <p className="eyebrow mb-3">Looking Ahead</p>
                            <h2 id="future" className="section-title mb-6">
                                Creating Places Where Future Plans Can Take Shape
                            </h2>
                        </Reveal>
                        <Reveal delay={90}>
                            <div className="flex flex-col gap-4 text-[15px] leading-[1.8] text-brand-muted sm:text-base">
                                <p>The purpose of a residential plot is ultimately personal.</p>
                                <p>For one family, it may become a home.</p>
                                <p>For another, it may be part of a long-term property plan.</p>
                                <p>
                                    For someone else, it may simply be the right piece of land in
                                    the right location at the right stage of life.
                                </p>
                                <p>
                                    Our role is to create planned residential plotted developments
                                    that give people that starting point.
                                </p>
                            </div>
                        </Reveal>
                    </div>

                    <Reveal variant="left" delay={140} className="flex items-center">
                        <p className="font-serif text-[30px] font-semibold leading-[1.25] tracking-[-0.015em] text-brand-navy sm:text-[38px] lg:text-[42px]">
                            Residential plots.
                            <br />
                            <span className="text-brand-gold">Thoughtfully planned.</span>
                            <br />
                            Regionally connected.
                        </p>
                    </Reveal>
                </div>
            </div>
        </section>

        {/* ============ 16. FINAL CTA ============ */}
        <section className="bg-brand-navy-deep" aria-labelledby="closing">
            <div className="container-x section-pad-lg">
                <Reveal className="mx-auto max-w-3xl text-center">
                    <p className="eyebrow-on-dark mb-4">Sri Alakananda Townships Pvt. Ltd.</p>
                    <h2 id="closing" className="display-2 mb-6 text-white">
                        Building Tomorrow, One Plot at a Time.
                    </h2>
                    <div className="mx-auto flex max-w-2xl flex-col gap-4 lede-on-dark">
                        <p>
                            Sri Alakananda Townships Pvt. Ltd. continues to develop residential
                            plotted layouts across Andhra Pradesh, with a focus on planned
                            development, relevant locations and clear project information.
                        </p>
                        <p>
                            Whether you are looking for the place to build your future home or
                            exploring your next property decision, start by understanding the
                            location, the layout and the details that matter.
                        </p>
                    </div>
                </Reveal>

                <Reveal delay={120} className="mt-10">
                    <div className="mx-auto flex max-w-2xl flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
                        <Link href="/projects" className="btn-accent btn-lg w-full sm:w-auto">
                            Explore Our Projects
                            <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                        <Link href={SITE_VISIT_PATH} className="btn-on-dark btn-lg w-full sm:w-auto">
                            <CalendarCheck size={16} aria-hidden="true" />
                            Book a Site Visit
                        </Link>
                    </div>
                </Reveal>
            </div>
        </section>
    </main>
);

export default About;
