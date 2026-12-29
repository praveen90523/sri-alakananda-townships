import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Building2, LandPlot } from "lucide-react";

import Breadcrumbs from "../components/Breadcrumbs";
import HeroCanvas from "../components/HeroCanvas";
import PageHero from "../components/PageHero";
import Faq from "../components/Faq";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import SiteVisitCta from "../components/SiteVisitCta";
import { CITIES, LOCATION_GROUPS, PROJECTS } from "../data/projects";
import { routeSeoFor } from "../data/seo";

/* ============================================================
   LOCATIONS — geography as a way into the projects.

   "Plots in Vizianagaram" is how people search, and until now the
   only answer this site had was an anchor on the home page that
   dropped them at an unfiltered list of everything.

   The page is entirely derived. LOCATION_GROUPS in
   src/data/projects.ts counts the layouts per district, collects
   the localities and borrows a photograph from the district's
   first project, so this page can never name a district the
   company does not build in, never miss one that is added, and
   never show a picture of somewhere there is no project.

   This page is the DIRECTORY. Each district card links into that
   district's own hub at /locations/<slug>, which is where the
   geographic search intent lives and where the district's layouts
   are actually described. It used to link at /projects?city=<slug>
   — still a useful shareable view, but one that canonicalises to
   /projects, so it was never a page anything could rank.

   Keep this page short. Duplicating a district hub's copy here
   would put two of the site's own pages in competition.

   No distances. No travel times. Nothing about a locality that
   the project data does not already carry.
   ============================================================ */

const LOCATIONS_SEO = routeSeoFor("/locations");

/* Projects grouped by district, in the order CITIES declares. */
const projectsIn = (slug: string) => PROJECTS.filter((project) => project.city === slug);

const Locations = () => (
    <main className="w-full bg-brand-canvas">

        {/* ============ HEADER ============
            A typographic band rather than a photograph: there is no
            single honest image of "three districts", and the pictures
            that exist belong to individual projects further down. */}
        <PageHero
            eyebrow="Explore Our Locations"
            title="Find Developments in the Right Location"
            description="Sri Alakananda Townships develops in three districts — Visakhapatnam, Vizianagaram and Anakapalli. Choose one to see every layout in it, with its approval number, extent and plot count as published."
        />

        <div className="border-b border-brand-border bg-white">
            <div className="container-x py-3.5">
                <Breadcrumbs trail={LOCATIONS_SEO.breadcrumb} />
            </div>
        </div>

        {/* ============ DISTRICT CARDS ============ */}
        <section className="bg-white" aria-labelledby="districts-heading">
            <div className="container-x section-pad">
                <Reveal className="mb-10 max-w-2xl">
                    <h2 id="districts-heading" className="section-title mb-4">
                        Choose a District
                    </h2>
                    <p className="section-lede">
                        Each card opens that district&apos;s page, with its localities, its
                        approving authorities and every layout in it. The counts are of
                        developments published on this site, not a marketing figure.
                    </p>
                    <p className="section-lede mt-4">
                        For the whole picture, see{" "}
                        <Link
                            href="/locations/andhra-pradesh"
                            className="font-medium text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4 transition-colors hover:text-brand-navy-hover"
                        >
                            residential plots across Andhra Pradesh
                        </Link>
                        .
                    </p>
                </Reveal>

                <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {LOCATION_GROUPS.map((group, index) => (
                        <Reveal as="li" key={group.slug} delay={index * 90} className="h-full">
                            <Link
                                href={`/locations/${group.slug}`}
                                aria-label={`Residential plots in ${group.name} district — ${group.count} developments`}
                                className="card-premium group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
                            >
                                <div className="relative aspect-[16/10] overflow-hidden">
                                    {/* Borrowed from the district's first project,
                                        so it is null while that project has no
                                        photograph. The branded canvas stands in —
                                        never an <img> with a null src, which is a
                                        broken-image icon in every browser. */}
                                    {group.image ? (
                                        <Image
                                            src={group.image}
                                            alt={`Plotted developments by Sri Alakananda Townships in ${group.name} district`}
                                            width={900}
                                            height={600}
                                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                                            loading="lazy"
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
                                    <div>
                                        <p className="mb-1.5 flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-brand-muted">
                                            <MapPin size={12} aria-hidden="true" className="text-brand-gold" />
                                            Localities
                                        </p>
                                        <p className="text-[14px] leading-[1.7] text-brand-muted">
                                            {group.localities.join(" · ")}
                                        </p>
                                    </div>
                                    <span className="link-cta mt-auto border-t border-brand-border pt-4 group-hover:gap-2.5">
                                        Residential plots in {group.name}
                                        <ArrowRight size={13} aria-hidden="true" />
                                    </span>
                                </div>
                            </Link>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>

        {/* ============ PER-DISTRICT PROJECT RAILS ============
            The cards above answer "where"; these answer "which". A
            visitor who came for one district can get to the actual
            project from this page without a second hop. */}
        {CITIES.map((city) => {
            const cityProjects = projectsIn(city.slug);
            if (cityProjects.length === 0) return null;

            return (
                <section
                    key={city.slug}
                    id={city.slug}
                    className="scroll-mt-28 border-t border-brand-border bg-brand-canvas even:bg-white"
                    aria-labelledby={`${city.slug}-heading`}
                >
                    <div className="container-x section-pad">
                        <Reveal className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                            <div className="max-w-2xl">
                                <p className="eyebrow mb-3">{city.name} District</p>
                                <h2 id={`${city.slug}-heading`} className="section-title-sm mb-3">
                                    {cityProjects.length}{" "}
                                    {cityProjects.length === 1 ? "layout" : "layouts"} in{" "}
                                    {city.name}
                                </h2>
                                <p className="section-lede">
                                    {[
                                        ...new Set(cityProjects.map((p) => p.locality.split(",")[0].trim())),
                                    ].join(", ")}
                                    .
                                </p>
                            </div>
                            <Link
                                href={`/locations/${city.slug}`}
                                className="btn-secondary btn-sm shrink-0"
                            >
                                All {city.name} projects
                                <ArrowRight size={14} aria-hidden="true" />
                            </Link>
                        </Reveal>

                        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {cityProjects.map((project, index) => (
                                <Reveal as="li" key={project.path} delay={(index % 3) * 80}>
                                    <ProjectCard project={project} />
                                </Reveal>
                            ))}
                        </ul>
                    </div>
                </section>
            );
        })}

        {/* ============ PROPERTY TYPES ============
            The other two ways into the catalogue, so this page covers
            both axes a buyer thinks along — where, and what kind. */}
        <section className="border-t border-brand-border bg-white" aria-labelledby="types-heading">
            <div className="container-x section-pad">
                <Reveal className="mb-8 max-w-2xl">
                    <p className="eyebrow mb-3">By Property Type</p>
                    <h2 id="types-heading" className="section-title-sm">
                        Looking for something specific?
                    </h2>
                </Reveal>

                {/* Two columns, not three: the Resale Plots card was removed
                    on 2026-09-08 and a 3-column grid would leave an empty
                    cell beside the two that remain. */}
                <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {[
                        {
                            icon: LandPlot,
                            label: "Residential Plots",
                            body: "Sanctioned plotted layouts across all three districts.",
                            to: "/projects?type=Plots",
                        },
                        {
                            icon: Building2,
                            label: "Independent Houses",
                            body: "Bhadradri, at Chinnapuram Junction, Nerellavalasa, Visakhapatnam District.",
                            to: "/projects/independent-houses",
                        },
                    ].map((item, index) => (
                        <Reveal as="li" key={item.label} delay={index * 80} className="h-full">
                            <Link
                                href={item.to}
                                className="feature-card group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
                            >
                                <span className="icon-tile">
                                    <item.icon size={20} strokeWidth={1.5} aria-hidden="true" />
                                </span>
                                <h3 className="feature-title">{item.label}</h3>
                                <p className="feature-body">{item.body}</p>
                                <span className="link-cta mt-auto pt-2 group-hover:gap-2.5">
                                    Browse
                                    <ArrowRight size={13} aria-hidden="true" />
                                </span>
                            </Link>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>

        {/* ============ FAQ ============ */}
        <section className="border-t border-brand-border bg-brand-canvas">
            <div className="container-x section-pad">
                <div className="mx-auto max-w-3xl">
                    <Faq entries={LOCATIONS_SEO.faqs} eyebrow="Locations" />
                </div>
            </div>
        </section>

        <SiteVisitCta
            id="site-visit"
            showExplore
            eyebrow="See It For Yourself"
            title="Visit a Layout in Your District"
            body="Site visits are free and guided, in any of the three districts. Tell us which layout you would like to see and when suits you."
        />
    </main>
);

export default Locations;
