import { Link } from "react-router-dom";
import {
    ArrowRight,
    BadgeCheck,
    Building2,
    CalendarCheck,
    Compass,
    ExternalLink,
    FileSearch,
    FileSignature,
    Handshake,
    KeyRound,
    LandPlot,
    Layers,
    MapPin,
    MapPinned,
    MessageSquare,
    Route,
    Ruler,
    ScrollText,
    ShieldCheck,
    Trees,
} from "lucide-react";

import Seo from "../Components/Seo";
import ProjectCard from "../Components/ProjectCard";
import Reveal from "../Components/Reveal";
import Testimonials from "../Components/Testimonials";
import Faq from "../Components/Faq";
import HeroCanvas from "../Components/HeroCanvas";
import SiteVisitCta from "../Components/SiteVisitCta";
import {
    COMPANY_STATS,
    FEATURED_PROJECTS,
    LOCATION_GROUPS,
    SITE_VISIT_PATH,
} from "../data/projects";
import { fullGraphForPath, getRouteSeo } from "../data/seo.js";
import { WHY_CHOOSE_MEDIA, ABOUT_MEDIA, HOME_HERO } from "../data/media";

/* ============================================================
   HOME — the page behaves like a salesperson, in order:

     1. hero            who, what, where, and the two next steps
     2. trust strip     the portfolio, in counted numbers
     3. featured        six layouts, premium cards
     4. why us          five reasons, on navy — the pitch
     5. locations       discovery by district
     6. about           who is selling, and the six-step journey
     7. why invest      the case for plotted land, with no promises
     8. stories         renders nothing until real quotes exist
     9. FAQ             the questions people actually type
    10. final CTA       book a site visit

   EVERY figure on this page is either counted off the verified
   project data or is a statement about how the site works. There
   is no years-in-business number, no customer count, no
   appreciation percentage and no guaranteed return, because none
   of those can be substantiated — and on a property site an
   unsubstantiated number is not marketing, it is a liability.

   Colours, type, buttons, cards and chips all come from the
   global system in src/index.css. Nothing here styles itself.
   ============================================================ */

const HERO = HOME_HERO;
const MAP_LOCATION_URL = "https://maps.app.goo.gl/41M8DE5jmK1rYfAc9";
const GOOGLE_MAPS_EMBED_URL =
    "https://maps.google.com/maps?q=Sri%20Alakananda%20Township%20Pvt%20Ltd%2C%20Visakhapatnam&t=&z=14&ie=UTF8&iwloc=&output=embed";

/* ---- Trust strip ----
   COMPANY_STATS is arithmetic over src/data/projects.js — a count
   of layouts, a sum of extents, a sum of plot counts, a count of
   districts. Every one moves on its own when a project entry
   changes, and every one is a floor ("+"), never an estimate.
   Only the icon is chosen here. */
const STAT_ICONS = [Layers, Ruler, LandPlot, MapPinned];

const STATS = COMPANY_STATS.map((stat, index) => ({
    ...stat,
    icon: STAT_ICONS[index] ?? BadgeCheck,
}));

/* ---- Why Sri Alakananda ----
   Five claims, each of which the site can show you the evidence
   for on a project page. Nothing here asserts a quality we cannot
   point at. */
const WHY_PILLARS = [
    {
        icon: MapPin,
        title: "Strategic Locations",
        body: "Layouts sit on the corridors that are actually being built out — National Highway 16, the Bhogapuram airport road, the Vizianagaram ring road, and inside GVMC limits at Narava. Each project page names its locality, its mandal and its district, and maps the site.",
    },
    {
        icon: BadgeCheck,
        title: "Approved Layouts",
        body: "Every layout publishes its layout-permission number and its approving authority exactly as issued. Where an approval is still at proposal stage we say so on the card, on the page and in the search result — rather than quietly calling it approved.",
    },
    {
        icon: Route,
        title: "Developed Infrastructure",
        body: "Blacktop roads, drainage, water supply, street lighting, compound walls and entrance arches are specified into the layout from the start, not promised for later. The amenity list on each page is the developer's own.",
    },
    {
        icon: Trees,
        title: "Future-Ready Communities",
        body: "Parks, open spaces, avenue plantation and utility areas are set aside inside the venture. These are the parts of a layout that cannot be retro-fitted once plots are sold, so they are drawn in at sanction.",
    },
    {
        icon: ScrollText,
        title: "Transparent Process",
        body: "Survey numbers, land schedules and extents are reproduced verbatim, punctuation intact, so you can check them against the registered documents. Bring your own advocate — we expect the questions.",
    },
];

/* ---- About pillars ----
   Each restates something the site documents elsewhere. Nothing
   new is asserted about the business. */
const ABOUT_PILLARS = [
    {
        icon: ShieldCheck,
        title: "Approved, Not Just Advertised",
        body: "Every layout carries its approval number on the page itself — printed, not buried in a brochure.",
    },
    {
        icon: FileSignature,
        title: "Clear Titles, Spot Registration",
        body: "Registration can be completed on the spot, and bank loans are available on approved layouts.",
    },
    {
        icon: Compass,
        title: "Planned Around How People Live",
        body: "Vaastu-compliant orientation, blacktop roads, drainage, lighting and plantation are specified from day one.",
    },
];

/* ---- Buying journey ----
   Six steps rather than four. The two that were missing are the ones
   first-time buyers actually get stuck on: choosing WHERE before
   choosing WHICH, and knowing what happens after they enquire. Every
   step describes something this site or this company actually does —
   none of it is an invented service. */
const PROCESS_STEPS = [
    {
        icon: FileSearch,
        step: "01",
        title: "Explore Projects",
        body: "Browse every layout by district, status or property type. Each one shows its L.P. number, extent and plot count up front.",
    },
    {
        icon: MapPinned,
        step: "02",
        title: "Choose Your Location",
        body: "Narrow by district first — Visakhapatnam, Vizianagaram or Anakapalli. Where a plot is decides most of what it is worth to you.",
    },
    {
        icon: ScrollText,
        step: "03",
        title: "Understand the Details",
        body: "Read the layout plan, the amenities and the full survey schedule on the project page before you speak to anyone.",
    },
    {
        icon: MessageSquare,
        step: "04",
        title: "Talk to Our Team",
        body: "Ask about plot availability, current pricing and specific plot numbers. We quote those live rather than publishing figures that go stale.",
    },
    {
        icon: MapPin,
        step: "05",
        title: "Book a Site Visit",
        body: "Free and guided. Walk the roads, see the boundaries and the open spaces, and bring your own advocate if you would like to.",
    },
    {
        icon: KeyRound,
        step: "06",
        title: "Verify and Register",
        body: "Review the approval, the title and the plot schedule, then complete registration — with loan assistance where you need it.",
    },
];

/* ---- Why invest ----
   The case for plotted land, made without a single financial
   promise. No appreciation percentage, no projected return, no
   "double your money" — those are exactly the claims a buyer
   cannot hold anyone to, and publishing them would be the one
   thing on this page that is not checkable. */
const INVEST_POINTS = [
    {
        icon: KeyRound,
        title: "You Own the Land Outright",
        body: "A registered plot is yours — no maintenance charges, no builder dependency, no shared ownership of a structure that depreciates while the land underneath it does not.",
    },
    {
        icon: Building2,
        title: "Build When You Are Ready",
        body: "A developed plot lets you decide the timeline and the design. The roads, drainage and power are already in, so construction can begin whenever your plans and your finances line up.",
    },
    {
        icon: BadgeCheck,
        title: "Approval Is the Real Differentiator",
        body: "A sanctioned layout is what makes a plot financeable, buildable and resellable. It is also the single thing that separates land worth buying from land that merely looks cheap.",
    },
    {
        icon: Handshake,
        title: "Bank Loans and Spot Registration",
        body: "Approved layouts qualify for housing finance, and registration can be completed on the spot. Our team walks the paperwork with you rather than handing it over at the end.",
    },
];

/* Metadata, breadcrumb trail and the FAQ block all come from the
   one route entry in src/data/seo.js. */
const HOME_SEO = getRouteSeo("/");

const Home = () => {
    return (
        <main className="w-full">
            <Seo {...HOME_SEO} jsonLd={fullGraphForPath("/")} />

            {/* ============ 1. HERO ============ */}
            <section className="relative flex min-h-[520px] w-full items-center overflow-hidden sm:min-h-[600px] lg:min-h-[680px]">
                {/* The photograph that used to sit here showed another
                    developer's apartment towers — see media.home.hero.
                    Until a real layout aerial is supplied this is the
                    branded ground; when one is, the <img> returns and the
                    section is unchanged around it. */}
                {HERO.src ? (
                    <>
                        <img
                            src={HERO.src}
                            alt={HERO.alt}
                            fetchPriority="high"
                            decoding="async"
                            className="hero-media"
                        />
                        {/* Localized scrim behind the copy only — the
                            photograph itself is left untinted. */}
                        <div
                            className="hero-scrim-left pointer-events-none absolute inset-0"
                            aria-hidden="true"
                        />
                    </>
                ) : (
                    <HeroCanvas />
                )}

                <div className="container-x relative py-16 sm:py-20 lg:py-24">
                    <Reveal immediate>
                        <p className="eyebrow-on-dark mb-5">
                            Sri Alakananda Townships Pvt. Ltd.
                        </p>
                    </Reveal>

                    <Reveal immediate delay={80}>
                        {/* All white. The gold on this screen is the eyebrow
                            and the primary CTA — two small things — which is
                            what makes it read as an accent rather than as the
                            page's dominant colour. */}
                        <h1 className="display-1 max-w-3xl">
                            Build Your Future.
                            <br />
                            Invest in the Right Location.
                        </h1>
                    </Reveal>

                    <Reveal immediate delay={160}>
                        <p className="mt-6 max-w-xl text-[15.5px] leading-[1.75] text-white/90 sm:text-[17px]">
                            Sanctioned, plotted residential layouts across Visakhapatnam,
                            Vizianagaram and Anakapalli — planned with the roads, drainage
                            and lighting drawn in before a single plot is sold.
                        </p>
                    </Reveal>

                    <Reveal immediate delay={240}>
                        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                            <Link to="/projects" className="btn-accent btn-lg w-full sm:w-auto">
                                Explore Projects
                                <ArrowRight size={16} aria-hidden="true" />
                            </Link>
                            <Link to={SITE_VISIT_PATH} className="btn-on-light btn-lg w-full sm:w-auto">
                                <CalendarCheck size={16} aria-hidden="true" />
                                Book a Site Visit
                            </Link>
                        </div>
                    </Reveal>

                    {/* A quiet factual line rather than a badge row. It says
                        what this site does that a property portal does not:
                        it prints the paperwork. */}
                    <Reveal immediate delay={320}>
                        <p className="mt-9 flex max-w-xl items-start gap-2.5 border-t border-white/20 pt-5 text-[12.5px] leading-[1.65] text-white/75 sm:text-[13px]">
                            <ScrollText size={15} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden="true" />
                            Layout-permission numbers, approving authorities and full survey
                            schedules are published on every project page — reproduced as
                            issued, for you to verify.
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* ============ 2. TRUST / CREDIBILITY STRIP ============
                Not badges and not claims — four numbers, each of which is
                a sum or a count over the layouts published on this site.
                See COMPANY_STATS in data/projects.js for the arithmetic;
                this section only labels and displays it. */}
            <section aria-label="Company scale" className="border-b border-brand-border bg-white">
                <div className="container-x py-10 sm:py-12">
                    <Reveal variant="fade" className="mb-6 sm:mb-8">
                        <p className="eyebrow">Our Project Portfolio</p>
                    </Reveal>

                    <ul className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
                        {STATS.map(({ icon: Icon, value, label }, index) => (
                            <Reveal
                                as="li"
                                key={label}
                                variant="fade"
                                delay={index * 70}
                                className={`flex items-start gap-3.5 ${
                                    index < STATS.length - 1 ? "lg:border-r lg:border-brand-border" : ""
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

            {/* ============ 3. FEATURED PROJECTS ============
                Top padding is intentionally tighter than section-pad-lg's:
                the trust strip just above already carries its own py-10/12,
                so the full rhythm stacked on top of that read as a dead gap
                between the numbers and this heading. Bottom padding is
                unchanged so the rhythm into "Why Sri Alakananda" below is
                untouched. */}
            <section id="projects" className="scroll-mt-24 bg-brand-canvas lg:scroll-mt-28">
                <div className="container-x pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16">
                    <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <Reveal className="max-w-2xl">
                            <p className="eyebrow mb-3">Featured Projects</p>
                            <h2 className="section-title mb-4">
                                Layouts Currently Open for Sale
                            </h2>
                            <p className="section-lede">
                                Six of the developments across our three districts. Each card
                                carries the layout-permission number, the extent and the plot
                                count as published — so you can compare them on facts rather
                                than on photographs.
                            </p>
                        </Reveal>
                        <Reveal variant="fade" delay={120} className="shrink-0">
                            <Link to="/projects" className="btn-secondary">
                                View All Projects
                                <ArrowRight size={15} aria-hidden="true" />
                            </Link>
                        </Reveal>
                    </div>

                    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                        {FEATURED_PROJECTS.map((project, index) => (
                            <Reveal as="li" key={project.slug} delay={(index % 3) * 90}>
                                <ProjectCard project={project} />
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============ 4. WHY SRI ALAKANANDA ============ */}
            <section id="why" className="scroll-mt-24 bg-brand-navy lg:scroll-mt-28">
                <div className="container-x section-pad-lg">
                    <Reveal className="mb-14 max-w-3xl">
                        <p className="eyebrow-on-dark mb-4">Why Sri Alakananda</p>
                        <h2 className="display-2 mb-5 text-white">
                            Five Things We Settle Before a Plot Is Sold.
                        </h2>
                        <p className="lede-on-dark max-w-2xl">
                            Buying land is decided on the parts you cannot photograph — the
                            sanction, the schedule, the roads under the ground. This is what
                            we take responsibility for, and where on the site you can check
                            each one.
                        </p>
                    </Reveal>

                    <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                        {WHY_PILLARS.map(({ icon: Icon, title, body }, index) => (
                            <Reveal as="li" key={title} delay={(index % 3) * 90} className="h-full">
                                <div className="card-on-dark flex h-full flex-col gap-4 p-6 sm:p-7">
                                    <span className="icon-tile-dark">
                                        <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
                                    </span>
                                    <h3 className="font-serif text-[19px] font-semibold leading-snug text-white">
                                        {title}
                                    </h3>
                                    <p className="text-[14.5px] leading-[1.7] text-brand-on-dark">
                                        {body}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============ 5. PROJECT LOCATIONS ============
                Discovery by district. The counts and the locality lists are
                computed in src/data/projects.js, and each card borrows its
                photograph from the first project in that district — so this
                section can never show a picture of somewhere we do not
                build, and never needs an image of its own. */}
            <section id="locations" className="scroll-mt-24 bg-white lg:scroll-mt-28">
                <div className="container-x section-pad-lg">
                    <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <Reveal className="max-w-2xl">
                            <p className="eyebrow mb-3">Where We Build</p>
                            <h2 className="section-title mb-4">Three Districts. One Coastline.</h2>
                            <p className="section-lede">
                                Visakhapatnam, Vizianagaram and Anakapalli — the corridor the
                                port, the steel plant, the new Bhogapuram airport and the ring
                                road all run through. Choose a district to see every layout in
                                it.
                            </p>
                        </Reveal>
                        <Reveal variant="fade" delay={120} className="shrink-0">
                            <Link to="/locations" className="btn-secondary">
                                All locations
                                <ArrowRight size={15} aria-hidden="true" />
                            </Link>
                        </Reveal>
                    </div>

                    <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {LOCATION_GROUPS.map((group, index) => (
                            <Reveal as="li" key={group.slug} delay={index * 90} className="h-full">
                                {/* Deep-links into the filtered list rather
                                    than dumping the visitor on all ten
                                    layouts — possible since the projects page
                                    moved its filters into the URL. */}
                                <Link
                                    to={`/projects?city=${group.slug}`}
                                    aria-label={`View all ${group.count} layouts in ${group.name} district`}
                                    className="card-premium group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
                                >
                                    <div className="relative frame-3x2 overflow-hidden">
                                        {/* Null while the district's first project
                                            has no photograph — see Locations.jsx. */}
                                        {group.image ? (
                                            <img
                                                src={group.image}
                                                alt={`Plotted developments by Sri Alakananda Townships in ${group.name} district`}
                                                loading="lazy"
                                                decoding="async"
                                                className="h-full w-full object-cover transition-transform duration-[900ms] ease-premium group-hover:scale-[1.06] motion-reduce:transform-none"
                                            />
                                        ) : (
                                            <HeroCanvas />
                                        )}
                                        <span
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy-deep/85 via-brand-navy-deep/25 to-transparent"
                                        />
                                        <div className="absolute inset-x-5 bottom-4">
                                            <h3 className="font-serif text-[24px] font-semibold text-white">
                                                {group.name}
                                            </h3>
                                            <p className="numeric mt-0.5 text-[12.5px] font-medium uppercase tracking-[0.12em] text-brand-gold">
                                                {group.count} {group.count === 1 ? "layout" : "layouts"}
                                                {group.selling > 0 && ` · ${group.selling} selling`}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
                                        <p className="text-[14px] leading-[1.7] text-brand-muted">
                                            {group.localities.join(" · ")}
                                        </p>
                                        <span className="link-cta mt-auto border-t border-brand-border pt-4 group-hover:gap-2.5">
                                            View Layouts in {group.name}
                                            <ArrowRight size={13} aria-hidden="true" />
                                        </span>
                                    </div>
                                </Link>
                            </Reveal>
                        ))}
                    </ul>

                    {/* The office map. Kept from the previous page — it is the
                        only verified location asset the site has. */}
                    <div className="mt-14 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                        <Reveal>
                            <p className="eyebrow mb-3">Our Office</p>
                            <h3 className="section-title-sm mb-4">Come and Talk to Us</h3>
                            <p className="section-lede mb-6 max-w-md">
                                The office is in Visakhapatnam. Site visits to any of the
                                layouts start from here, and they are free and guided —
                                including to the districts an hour up the coast.
                            </p>
                            <Link to="/contact" className="btn-secondary">
                                Contact & Directions
                                <ArrowRight size={15} aria-hidden="true" />
                            </Link>
                        </Reveal>

                        <Reveal variant="left" className="flex w-full justify-center lg:justify-end">
                            <div className="media-frame h-[340px] w-full">
                                <iframe
                                    title="Sri Alakananda Townships office location"
                                    src={GOOGLE_MAPS_EMBED_URL}
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="h-full w-full border-0"
                                />
                                <a
                                    href={MAP_LOCATION_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-control bg-white/95 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-brand-navy shadow-soft backdrop-blur-sm transition-colors hover:bg-brand-tint"
                                >
                                    View on Google Maps
                                    <ExternalLink size={12} aria-hidden="true" />
                                </a>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* ============ 6. ABOUT ============ */}
            <section id="about" className="scroll-mt-24 bg-brand-canvas lg:scroll-mt-28">
                <div className="container-x section-pad-lg">
                    <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                        <Reveal variant="left" className="order-2 lg:order-1">
                            <div className="media-frame media-zoom group frame-4x3 lg:aspect-[5/4]">
                                <img
                                    src={ABOUT_MEDIA.src}
                                    srcSet={ABOUT_MEDIA.srcSet}
                                    sizes="(min-width: 1024px) 45vw, 92vw"
                                    alt={ABOUT_MEDIA.alt}
                                    loading="lazy"
                                    decoding="async"
                                />
                            </div>
                        </Reveal>

                        <div className="order-1 lg:order-2">
                            <Reveal>
                                <p className="eyebrow mb-3">Who We Are</p>
                                <h2 className="section-title mb-5">
                                    Approved and Planned
                                    <br className="hidden sm:block" /> Before a Plot Is Sold.
                                </h2>
                                <p className="section-lede mb-10 max-w-xl">
                                    Sri Alakananda Townships develops sanctioned, plotted
                                    communities across the Visakhapatnam region. We handle the
                                    part that decides whether land is worth buying — the
                                    approval, the title, and the infrastructure that goes in
                                    before a single plot is sold.
                                </p>
                            </Reveal>

                            <ul className="flex flex-col gap-5">
                                {ABOUT_PILLARS.map(({ icon: Icon, title, body }, index) => (
                                    <Reveal as="li" key={title} delay={index * 90}>
                                        <div className="group flex gap-4 sm:gap-5">
                                            <span className="icon-tile">
                                                <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
                                            </span>
                                            <div className="pt-0.5">
                                                <h3 className="feature-title mb-1.5">{title}</h3>
                                                <p className="feature-body max-w-lg">{body}</p>
                                            </div>
                                        </div>
                                    </Reveal>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* ---- The four steps ---- */}
                    <div className="mt-16 border-t border-brand-border pt-14 lg:mt-20 lg:pt-16">
                        <Reveal className="mb-12 max-w-2xl">
                            <p className="eyebrow mb-3">How It Works</p>
                            <h3 className="section-title-sm mb-4">
                                From First Look to Registered Owner
                            </h3>
                            <p className="section-lede">
                                Four steps, no surprises in between. You are welcome to bring
                                your own advocate to any of them.
                            </p>
                        </Reveal>

                        <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-10">
                            {PROCESS_STEPS.map(({ icon: Icon, step, title, body }, index) => (
                                <Reveal
                                    as="li"
                                    key={step}
                                    delay={(index % 3) * 100}
                                    className="relative flex flex-col gap-4 lg:pr-6"
                                >
                                    {/* Connector only between columns, never
                                        trailing off the end of a row. */}
                                    {(index + 1) % 3 !== 0 && index < PROCESS_STEPS.length - 1 && (
                                        <span
                                            aria-hidden="true"
                                            className="absolute right-0 top-6 hidden h-px w-6 bg-brand-border lg:block"
                                        />
                                    )}
                                    <span className="icon-tile">
                                        <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
                                    </span>
                                    <div>
                                        <span className="mb-2 block font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">
                                            Step {step}
                                        </span>
                                        <h4 className="feature-title mb-2">{title}</h4>
                                        <p className="feature-body">{body}</p>
                                    </div>
                                </Reveal>
                            ))}
                        </ol>
                    </div>
                </div>
            </section>

            {/* ============ 7. WHY INVEST ============ */}
            <section id="invest" className="scroll-mt-24 bg-white lg:scroll-mt-28">
                <div className="container-x section-pad-lg">
                    <div className="grid items-start gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
                        <div>
                            <Reveal className="mb-10 max-w-2xl">
                                <p className="eyebrow mb-3">Investment Guide</p>
                                <h2 className="section-title mb-5">
                                    Why People Buy Plots Rather Than Property.
                                </h2>
                                <p className="section-lede">
                                    A plot is the simplest thing you can own in real estate, and
                                    the hardest to get wrong once the paperwork is right. Here is
                                    the honest version of the case for it.
                                </p>
                            </Reveal>

                            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                {INVEST_POINTS.map(({ icon: Icon, title, body }, index) => (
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

                            {/* The guide is the natural next step from this
                                section: it is the same argument made in
                                procedural terms, and it is the page that
                                proves the transparency claim rather than
                                asserting it. */}
                            <Reveal delay={180}>
                                <div className="mt-8 flex flex-col gap-4 rounded-panel border border-brand-border bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
                                    <div className="flex items-start gap-4">
                                        <span className="icon-tile">
                                            <ScrollText size={20} strokeWidth={1.5} aria-hidden="true" />
                                        </span>
                                        <div>
                                            <h3 className="feature-title mb-1">
                                                First time buying a plot?
                                            </h3>
                                            <p className="feature-body max-w-md">
                                                What a layout approval actually is, what to check
                                                on a site visit, and which documents to read
                                                before you pay.
                                            </p>
                                        </div>
                                    </div>
                                    <Link to="/property-guide" className="btn-secondary shrink-0">
                                        Read the guide
                                        <ArrowRight size={15} aria-hidden="true" />
                                    </Link>
                                </div>
                            </Reveal>

                            <Reveal delay={200}>
                                <div className="mt-6 flex gap-4 rounded-panel border border-brand-border bg-brand-canvas p-6">
                                    <ShieldCheck
                                        size={20}
                                        strokeWidth={1.6}
                                        aria-hidden="true"
                                        className="mt-0.5 shrink-0 text-brand-gold"
                                    />
                                    <p className="text-[14px] leading-[1.75] text-brand-muted">
                                        <strong>Confidence begins with clarity.</strong>{" "}
                                        Every property decision deserves a clear understanding
                                        of the layout, location, approvals and the details that
                                        matter before you invest.
                                    </p>
                                </div>
                            </Reveal>
                        </div>

                        <Reveal variant="left" className="lg:sticky lg:top-32">
                            <div className="media-frame media-zoom group h-80 sm:h-[420px] lg:h-[560px]">
                                <img
                                    src={WHY_CHOOSE_MEDIA.src}
                                    srcSet={WHY_CHOOSE_MEDIA.srcSet}
                                    sizes="(min-width: 1024px) 40vw, 92vw"
                                    alt={WHY_CHOOSE_MEDIA.alt}
                                    loading="lazy"
                                    decoding="async"
                                />
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* The before → after section was removed on 2026-09-08 at the
                client's instruction and must not be reintroduced. It showed
                two empty placeholder frames — a promise of evidence the site
                could not yet produce. */}

            {/* ============ 9. CUSTOMER STORIES ============
                Renders nothing until real, consented quotes are added to
                src/data/testimonials.js. The section is built and waiting;
                an invented testimonial on a property site is a fabricated
                review, so none ships. See that file's header. */}
            <Testimonials />

            {/* ============ 10. FAQ ============ */}
            <section className="border-t border-brand-border bg-white">
                <div className="container-x section-pad">
                    <div className="mx-auto max-w-3xl">
                        <Faq entries={HOME_SEO.faqs} eyebrow="Common Questions" />
                    </div>
                </div>
            </section>

            {/* ============ 11. FINAL CTA ============ */}
            <SiteVisitCta
                id="site-visit"
                showExplore
                eyebrow="Ready When You Are"
                title="Ready to Find Your Plot?"
                body="Tell us the plot size, the budget and the corridor you have in mind, and we will come back with what is actually available — including layouts not yet listed here. Site visits are free and guided."
            />
        </main>
    );
};

export default Home;
