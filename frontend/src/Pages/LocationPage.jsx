import { Link, useParams } from "react-router-dom";
import {
    ArrowRight,
    BadgeCheck,
    LandPlot,
    Layers,
    MapPin,
    MapPinned,
    Ruler,
    ScrollText,
} from "lucide-react";

import Seo from "../Components/Seo";
import PageHero from "../Components/PageHero";
import Breadcrumbs from "../Components/Breadcrumbs";
import ProjectCard from "../Components/ProjectCard";
import Reveal from "../Components/Reveal";
import SiteVisitCta from "../Components/SiteVisitCta";
import NotFound from "./NotFound";
import {
    CITY_LOCATIONS,
    STATE,
    authoritiesInCity,
    getLocation,
    localitiesInCity,
    projectsInCity,
} from "../data/locations";
import { COMPANY_STATS, PROJECTS } from "../data/projects";
import { fullGraphForPath, getRouteSeo } from "../data/seo.js";

/* ============================================================
   LOCATION PAGE — one template, four routes.

     /locations/andhra-pradesh   the state hub
     /locations/visakhapatnam    a district hub
     /locations/vizianagaram
     /locations/anakapalli

   These are the pages that own the geographic search intent. The
   filtered projects view (/projects?city=…) deliberately does not:
   it canonicalises to /projects, so without these pages nothing
   answered "residential plots in Vizianagaram" with a page of its
   own.

   EVERY FIGURE IS DERIVED. The counts, the localities, the mandals
   and the approving authorities are read off src/data/projects.js
   at render time. The only typed prose is in src/data/locations.js,
   and it describes the portfolio's structure in that district —
   never the district itself, which the site has no source for.

   A district with one project gets a short page. That is correct.
   ============================================================ */

const LocationPage = () => {
    const { slug } = useParams();
    const location = getLocation(slug);

    /* An unknown slug is a 404, not an empty location page — the
       route pattern would otherwise answer /locations/anything with
       HTTP 200 and a blank shell. */
    if (!location) return <NotFound />;

    const seo = getRouteSeo(location.path);
    const isState = location.type === "state";

    return (
        <main className="w-full bg-brand-canvas">
            <Seo {...seo} jsonLd={fullGraphForPath(location.path)} />

            <PageHero
                eyebrow={isState ? "Our Regional Presence" : `${location.name} District`}
                title={
                    isState
                        ? "Residential Plots in Andhra Pradesh"
                        : `Residential Plots in ${location.name}`
                }
                description={
                    isState
                        ? "Sri Alakananda Townships Pvt. Ltd. develops residential plotted layouts across three districts of Andhra Pradesh. Choose a district to see every development in it."
                        : location.lede
                }
            />

            <div className="border-b border-brand-border bg-white">
                <div className="container-x py-3.5">
                    <Breadcrumbs trail={seo.breadcrumb} />
                </div>
            </div>

            {isState ? <StateBody /> : <CityBody location={location} />}

            <SiteVisitCta
                id="site-visit"
                showExplore
                eyebrow="See It For Yourself"
                title={
                    isState
                        ? "Walk a Layout Before You Decide"
                        : `Visit a Layout in ${location.name}`
                }
                body="Site visits are free and guided. Tell us which layout you would like to see and when suits you."
            />
        </main>
    );
};

/* ============================================================
   STATE HUB — routes the visitor to a district, and explains what
   a project page will show them when they get there.
   ============================================================ */
const StateBody = () => (
    <>
        <section className="bg-white" aria-labelledby="districts">
            <div className="container-x section-pad">
                <Reveal className="mb-10 max-w-2xl">
                    <p className="eyebrow mb-3">Where We Build</p>
                    <h2 id="districts" className="section-title mb-4">
                        Three Districts, {PROJECTS.length} Developments
                    </h2>
                    <p className="section-lede">
                        Every development the company has published sits in one of these three
                        districts. Each district page lists its layouts with the localities they
                        are in and the permission each one carries.
                    </p>
                </Reveal>

                <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {CITY_LOCATIONS.map((city, index) => {
                        const projects = projectsInCity(city.slug);
                        const localities = localitiesInCity(city.slug);
                        return (
                            <Reveal as="li" key={city.slug} delay={index * 90} className="h-full">
                                <div className="card-premium h-full p-6 sm:p-7">
                                    <div className="flex items-center gap-3">
                                        <span className="icon-tile h-11 w-11">
                                            <MapPinned size={19} strokeWidth={1.5} aria-hidden="true" />
                                        </span>
                                        <div>
                                            <h3 className="font-serif text-[22px] font-semibold leading-tight text-brand-navy">
                                                {city.name}
                                            </h3>
                                            <p className="numeric mt-0.5 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-brand-gold">
                                                {projects.length}{" "}
                                                {projects.length === 1 ? "development" : "developments"}
                                            </p>
                                        </div>
                                    </div>

                                    <p className="mt-5 text-[14px] leading-[1.75] text-brand-muted">
                                        {city.lede}
                                    </p>

                                    <p className="mt-4 text-[13px] leading-[1.7] text-brand-navy">
                                        <span className="spec-label mb-1.5 block">Localities</span>
                                        {localities.join(" · ")}
                                    </p>

                                    <Link
                                        to={city.path}
                                        className="link-cta mt-6 border-t border-brand-border pt-4"
                                    >
                                        Residential plots in {city.name}
                                        <ArrowRight size={13} aria-hidden="true" />
                                    </Link>
                                </div>
                            </Reveal>
                        );
                    })}
                </ul>
            </div>
        </section>

        {/* What a buyer can actually read on a project page. Every item
            is a field the project data carries. */}
        <section className="bg-brand-canvas" aria-labelledby="what-to-review">
            <div className="container-x section-pad">
                <Reveal className="mb-10 max-w-2xl">
                    <p className="eyebrow mb-3">Before You Choose a Plot</p>
                    <h2 id="what-to-review" className="section-title mb-4">
                        What Each Project Page Publishes
                    </h2>
                    <p className="section-lede">
                        Every development is listed with the same particulars, so two layouts in
                        different districts can be compared on the same terms.
                    </p>
                </Reveal>

                <ul className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                        {
                            icon: BadgeCheck,
                            title: "Layout permission",
                            body: "The L.P. number and the approving authority, printed as issued. Where a layout is still at proposal stage, the page says so instead.",
                        },
                        {
                            icon: Ruler,
                            title: "Extent and plot count",
                            body: "The total extent and the number of plots or houses, as the developer publishes them.",
                        },
                        {
                            icon: ScrollText,
                            title: "Survey schedule",
                            body: "The full survey numbers, village, mandal and district, reproduced so they can be checked against the registered documents.",
                        },
                        {
                            icon: Layers,
                            title: "Layout plan",
                            body: "Where the sanctioned artwork has been supplied, the plan is shown with a zoom viewer so plot numbering can be read.",
                        },
                        {
                            icon: LandPlot,
                            title: "Plot sizes",
                            body: "The published size range, where the developer states one for that layout.",
                        },
                        {
                            icon: MapPin,
                            title: "Location",
                            body: "The locality and mandal, with a map of the site.",
                        },
                    ].map(({ icon: Icon, title, body }, index) => (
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

                <Reveal delay={160}>
                    <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                        <Link to="/projects" className="btn-primary">
                            Browse every development
                            <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                        <Link to="/property-guide" className="btn-secondary">
                            Read the property guide
                            <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                    </div>
                </Reveal>
            </div>
        </section>

        <PortfolioStats />
    </>
);

/* ============================================================
   CITY HUB — the district's own copy, its layouts, and the
   localities and permissions read off them.
   ============================================================ */
const CityBody = ({ location }) => {
    const projects = projectsInCity(location.slug);
    const localities = localitiesInCity(location.slug);
    const authorities = authoritiesInCity(location.slug);

    return (
        <>
            <section className="bg-white" aria-labelledby="district-overview">
                <div className="container-x section-pad">
                    <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
                        <div>
                            <Reveal>
                                <p className="eyebrow mb-3">The Portfolio Here</p>
                                <h2 id="district-overview" className="section-title mb-5">
                                    Plotted Development in {location.name}
                                </h2>
                            </Reveal>
                            <Reveal delay={90}>
                                <div className="flex flex-col gap-4 text-[15px] leading-[1.8] text-brand-muted sm:text-base">
                                    {location.body.map((paragraph) => (
                                        <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                                    ))}
                                </div>
                            </Reveal>
                        </div>

                        {/* Counted off the project entries, never typed. */}
                        <Reveal variant="left" delay={120}>
                            <dl className="flex flex-col divide-y divide-brand-border overflow-hidden rounded-panel border border-brand-border bg-brand-canvas">
                                <div className="flex items-baseline justify-between gap-4 px-5 py-4">
                                    <dt className="spec-label">Developments</dt>
                                    <dd className="numeric-data text-[17px] text-brand-navy">
                                        {projects.length}
                                    </dd>
                                </div>
                                <div className="flex flex-col gap-1.5 px-5 py-4">
                                    <dt className="spec-label">Localities</dt>
                                    <dd className="text-[14px] leading-[1.7] text-brand-navy">
                                        {localities.join(" · ")}
                                    </dd>
                                </div>
                                {authorities.length > 0 && (
                                    <div className="flex flex-col gap-1.5 px-5 py-4">
                                        <dt className="spec-label">Approving authorities named</dt>
                                        <dd className="text-[14px] leading-[1.7] text-brand-navy">
                                            {authorities.join(" · ")}
                                        </dd>
                                    </div>
                                )}
                            </dl>
                        </Reveal>
                    </div>
                </div>
            </section>

            <section className="bg-brand-canvas" aria-labelledby="district-projects">
                <div className="container-x section-pad">
                    <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <Reveal className="max-w-2xl">
                            <p className="eyebrow mb-3">Developments</p>
                            <h2 id="district-projects" className="section-title mb-4">
                                {projects.length === 1
                                    ? `The ${location.name} Development`
                                    : `All ${projects.length} ${location.name} Developments`}
                            </h2>
                            <p className="section-lede">
                                Each card carries the layout-permission number, the extent and the
                                plot count as published. Open a project for its survey schedule,
                                layout plan and location.
                            </p>
                        </Reveal>
                        <Reveal variant="fade" delay={120} className="shrink-0">
                            {/* The filtered list, not a canonical page — it
                                canonicalises to /projects by design. */}
                            <Link to={`/projects?city=${location.slug}`} className="btn-secondary">
                                Filter the projects list
                                <ArrowRight size={15} aria-hidden="true" />
                            </Link>
                        </Reveal>
                    </div>

                    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                        {projects.map((project, index) => (
                            <Reveal as="li" key={project.slug} delay={(index % 3) * 90}>
                                <ProjectCard project={project} />
                            </Reveal>
                        ))}
                    </ul>

                    <Reveal variant="fade" delay={200}>
                        <p className="mt-10 text-[14.5px] leading-[1.8] text-brand-muted">
                            Looking more widely? See{" "}
                            <Link
                                to={STATE.path}
                                className="font-medium text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4 transition-colors hover:text-brand-navy-hover"
                            >
                                residential plots across Andhra Pradesh
                            </Link>{" "}
                            or read{" "}
                            <Link
                                to="/property-guide"
                                className="font-medium text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4 transition-colors hover:text-brand-navy-hover"
                            >
                                what to check before buying a plot
                            </Link>
                            .
                        </p>
                    </Reveal>
                </div>
            </section>
        </>
    );
};

/* Shared with the home page's trust strip — the same four counted
   figures from COMPANY_STATS, not a second set of numbers. */
const STAT_ICONS = [Layers, Ruler, LandPlot, MapPinned];

const PortfolioStats = () => (
    <section
        aria-label="Portfolio at a glance"
        className="border-y border-brand-border bg-white"
    >
        <div className="container-x py-12 sm:py-14">
            <Reveal variant="fade" className="mb-8">
                <p className="eyebrow">Across the Three Districts</p>
            </Reveal>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
                {COMPANY_STATS.map((stat, index) => {
                    const Icon = STAT_ICONS[index] ?? BadgeCheck;
                    return (
                        <Reveal
                            as="li"
                            key={stat.label}
                            variant="fade"
                            delay={index * 70}
                            className={`flex items-start gap-3.5 ${
                                index < COMPANY_STATS.length - 1
                                    ? "lg:border-r lg:border-brand-border"
                                    : ""
                            }`}
                        >
                            <span className="mt-1 flex shrink-0 items-center justify-center text-brand-gold">
                                <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                            </span>
                            <div>
                                <span className="numeric-display block text-[26px] leading-none text-brand-navy sm:text-[32px] lg:text-[36px]">
                                    {stat.value}
                                </span>
                                <span className="mt-2 block font-sans text-[12.5px] font-medium leading-[1.4] text-brand-muted sm:text-[13.5px]">
                                    {stat.label}
                                </span>
                            </div>
                        </Reveal>
                    );
                })}
            </ul>
        </div>
    </section>
);

export default LocationPage;
