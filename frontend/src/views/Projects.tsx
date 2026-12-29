"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
    ArrowRight,
    ChevronDown,
    Search,
    SlidersHorizontal,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

import Breadcrumbs from "../components/Breadcrumbs";
import PageHero from "../components/PageHero";
import Faq from "../components/Faq";
import MapEmbed from "../components/MapEmbed";
import ProjectCard from "../components/ProjectCard";
import { CITIES, COMPANY_STATS, PROJECTS, WHATSAPP_URL } from "../data/projects";
import { routeSeoFor } from "../data/seo";
import { useInView } from "../hooks/useInView";
import type { Project } from "../types/project";

/* ============================================================
   PROJECTS PAGE — Sri Alakananda Townships
   KumbhaSthala-inspired project organization, motion & scroll experience.
   Uses existing data from src/data/projects.ts.
   ============================================================ */

const CATEGORY_TABS = [
    { id: "all", label: "ALL PROJECTS" },
    { id: "ongoing", label: "ONGOING" },
    { id: "upcoming", label: "UPCOMING" },
    { id: "completed", label: "COMPLETED" },
    { id: "housing", label: "HOUSING" },
];

type SectionKey = "ongoing" | "upcoming" | "completed" | "housing";

const SECTION_META: Record<SectionKey, { eyebrow: string; heading: string; description: string }> = {
    ongoing: {
        eyebrow: "CURRENT DEVELOPMENTS",
        heading: "ONGOING PROJECTS",
        description:
            "Explore our currently active developments and available opportunities.",
    },
    upcoming: {
        eyebrow: "COMING SOON",
        heading: "UPCOMING PROJECTS",
        description: "Be among the first to discover our upcoming developments.",
    },
    completed: {
        eyebrow: "OUR JOURNEY",
        heading: "COMPLETED PROJECTS",
        description:
            "Communities and developments delivered with our commitment to quality.",
    },
    housing: {
        eyebrow: "INDIVIDUAL HOMES",
        heading: "HOUSING PROJECTS",
        description:
            "Thoughtfully designed individual houses built for luxury and comfort.",
    },
};

type FilterKey = "city" | "cardStatus" | "type";

interface FilterDefinition {
    id: FilterKey;
    label: string;
    options: { value: string; label: string }[];
}

const uniqueValues = (key: FilterKey): string[] =>
    [...new Set(PROJECTS.map((project) => project[key]))].filter(Boolean).sort();

const FILTERS: FilterDefinition[] = [
    {
        id: "city",
        label: "All Locations",
        options: CITIES.map((city) => ({ value: city.slug, label: city.name })),
    },
    {
        id: "cardStatus",
        label: "All project statuses",
        options: uniqueValues("cardStatus").map((value) => ({ value, label: value })),
    },
    {
        id: "type",
        label: "All Types",
        options: uniqueValues("type").map((value) => ({ value, label: value })),
    },
];

/* ---------- Animated Section Wrapper ---------- */
const ProjectSection = ({ categoryKey, projects }: { categoryKey: SectionKey; projects: Project[] }) => {
    const [ref, inView] = useInView<HTMLElement>({ threshold: 0.1 });
    const meta = SECTION_META[categoryKey];

    if (!projects || projects.length === 0) return null;

    /* Light / white alternation gives the page a calm rhythm without
       turning any section into a heavy colour block. */
    const tinted = categoryKey === "upcoming" || categoryKey === "housing";

    return (
        <section
            id={categoryKey}
            ref={ref}
            className={`py-12 lg:py-16 border-b border-brand-border last:border-b-0 ${tinted ? "bg-brand-canvas" : "bg-white"}`}
        >
            <div className="container-x">
                {/* Section Header */}
                <div
                    className={`max-w-3xl mb-10 transition-all duration-700 ease-out ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                        }`}
                >
                    <p className="eyebrow mb-3">{meta.eyebrow}</p>
                    <h2 className="section-title mb-3">{meta.heading}</h2>
                    <p className="section-lede">{meta.description}</p>
                </div>

                {/* Grid of Cards */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {projects.map((project, idx) => {
                        const delay = `${(idx % 3) * 100}ms`;
                        return (
                            <li
                                key={project.path}
                                className={`transition-all duration-700 ease-out ${inView
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-8"
                                    }`}
                                style={{ transitionDelay: delay }}
                            >
                                <ProjectCard
                                    project={project}
                                    imageLoading={idx < 3 ? "eager" : "lazy"}
                                />
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
};

const PROJECTS_SEO = routeSeoFor("/projects");

/* Query-string keys. Short, readable, and stable — they end up in
   links people paste to each other. */
const PARAM: Record<FilterKey | "tab" | "q", string> = {
    tab: "status",
    city: "city",
    cardStatus: "approval",
    type: "type",
    q: "q",
};

const Projects = () => {
    /* ------------------------------------------------------------
       FILTER STATE LIVES IN THE URL, not in useState.

       It used to be component state, which meant /projects looked the
       same however you arrived at it — so nothing could link INTO a
       filtered view. That was the blocker behind three separate things
       the site wanted: a location card that opens the projects in that
       district, a menu entry for "Ongoing projects", and a visitor
       being able to send someone the list they are looking at.

       Reading from useSearchParams fixes all three at once and costs a
       hook. It also gives back/forward navigation through filter
       changes for free, and replacing (not pushing) the history entry
       keeps that history from filling up with every keystroke in the
       search box.

       The URL is written with window.history.replaceState, which
       Next.js syncs into useSearchParams without a server round trip —
       router.replace() would re-render the page on the server for
       every character typed.

       The canonical URL is unaffected: the route's metadata builds it
       from the route entry's path, so every filtered view still
       canonicalises to /projects and none of them can become a
       duplicate page.
       ------------------------------------------------------------ */
    const searchParams = useSearchParams();
    const pathname = usePathname();

    const replaceParams = useCallback(
        (next: URLSearchParams) => {
            const qs = next.toString();
            window.history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname);
        },
        [pathname]
    );

    const activeTab = searchParams.get(PARAM.tab) ?? "all";
    const urlQuery = searchParams.get(PARAM.q) ?? "";

    /* The search box is bound to local state, not straight to the URL:
       the router applies a URL change in a transition, and a text input
       whose value lags a keystroke behind drops characters. The URL is
       still written on every change; back/forward re-syncs the box. */
    const [query, setQueryText] = useState(urlQuery);
    const [syncedQuery, setSyncedQuery] = useState(urlQuery);
    if (urlQuery !== syncedQuery) {
        setSyncedQuery(urlQuery);
        setQueryText(urlQuery);
    }

    const filters = useMemo<Record<FilterKey, string>>(
        () => ({
            city: searchParams.get(PARAM.city) ?? "",
            cardStatus: searchParams.get(PARAM.cardStatus) ?? "",
            type: searchParams.get(PARAM.type) ?? "",
        }),
        [searchParams]
    );

    /* One writer for the whole bar. An empty value drops its key rather
       than leaving `?city=` behind, so a cleared filter leaves a clean
       URL. */
    const setParam = useCallback(
        (key: string, value: string) => {
            const next = new URLSearchParams(searchParams.toString());
            if (value) next.set(key, value);
            else next.delete(key);
            replaceParams(next);
        },
        [searchParams, replaceParams]
    );

    const setActiveTab = useCallback(
        (value: string) => setParam(PARAM.tab, value === "all" ? "" : value),
        [setParam]
    );
    const setQuery = useCallback(
        (value: string) => {
            setQueryText(value);
            setSyncedQuery(value);
            setParam(PARAM.q, value);
        },
        [setParam]
    );

    // Filter projects based on dropdowns & search query
    const filteredProjects = useMemo(() => {
        const needle = query.trim().toLowerCase();

        return PROJECTS.filter((project) => {
            const matchesFilters = FILTERS.every(
                ({ id }) => !filters[id] || project[id] === filters[id]
            );
            const matchesQuery =
                !needle ||
                [project.name, project.locality, project.region, project.lpNo]
                    .join(" ")
                    .toLowerCase()
                    .includes(needle);

            return matchesFilters && matchesQuery;
        });
    }, [filters, query]);

    // Group filtered projects by section
    const groupedProjects = useMemo(() => {
        const groups: Record<SectionKey, Project[]> = {
            ongoing: [],
            upcoming: [],
            completed: [],
            housing: [],
        };

        filteredProjects.forEach((p) => {
            if (p.type === "Ind. Houses") {
                groups.housing.push(p);
            } else if (p.category === "upcoming") {
                groups.upcoming.push(p);
            } else if (p.category === "completed") {
                groups.completed.push(p);
            } else {
                groups.ongoing.push(p);
            }
        });

        return groups;
    }, [filteredProjects]);

    const hasActiveFilters =
        query.trim() !== "" || Object.values(filters).some(Boolean);

    /* Reset clears every key at once rather than four separate history
       entries. */
    const resetFilters = useCallback(() => {
        setQueryText("");
        setSyncedQuery("");
        replaceParams(new URLSearchParams());
    }, [replaceParams]);

    /* A filtered view describes a narrower thing than "all projects",
       and saying so is both clearer for a visitor who arrived from a
       location card and better for the snippet if one is ever shared.
       The <h1> itself is untouched — one per page, always. */
    const activeCity = CITIES.find((city) => city.slug === filters.city);

    /* Phones only. Measured on a real 390px viewport: the tabs, three
       full-width selects and the search field filled the entire screen
       below the breadcrumb, so a visitor scrolled past a wall of
       controls before seeing a single project. Collapsed by default
       there; from `sm` the `sm:grid` class below always shows the row
       and this state is irrelevant. */
    const [filtersOpen, setFiltersOpen] = useState(false);

    /* The hero no longer needs an observer — it is above the fold and
       paints with the page. Only the map section still reveals. */
    const [mapRef, mapInView] = useInView<HTMLElement>({ threshold: 0.1 });

    /* <main> deliberately carries no overflow-x-hidden. It was masking
       nothing — the page measures clean at every viewport — but it made
       <main> a scroll container, which silently broke the sticky filter
       bar below: the bar anchored to main's own scrollport instead of the
       viewport and scrolled away with the page. */
    return (
        <main className="w-full bg-brand-canvas">
            {/* No `image` override: this page has no banner photograph to
                share. The route entry in src/data/seo.ts still supplies the
                OG image, and the metadata falls back to the branded social
                card. */}

            {/* ============ HERO BANNER ============
                Shared <PageHero> — navy, no photograph. When the list is
                filtered to one district (?city=…) the banner names that
                district instead, which is what makes /projects?city=x
                read as the location page it functions as. Both strings
                come from CITIES; nothing here asserts anything about a
                district that the data does not already carry. */}
            <PageHero
                eyebrow={activeCity ? activeCity.name : "Explore Our Developments"}
                title={
                    activeCity
                        ? `Explore Developments in ${activeCity.name}`
                        : "Projects That Shape Tomorrow"
                }
                description={
                    activeCity
                        ? `Every Sri Alakananda Townships layout in ${activeCity.name} district — with its approval number, extent and plot count as published.`
                        : "Plotted residential developments and individual houses across Visakhapatnam, Vizianagaram and Anakapalli — each listed with its layout permission number, extent and plot count."
                }
            />

            {/* ============ BREADCRUMB ============
                Thin strip between the hero and the sticky filter bar —
                the same trail the BreadcrumbList JSON-LD describes. */}
            <div className="border-b border-brand-border bg-brand-canvas">
                <div className="container-x py-3">
                    <Breadcrumbs trail={PROJECTS_SEO.breadcrumb} />
                </div>
            </div>

            {/* ============ CATEGORY TABS & FILTERS BAR ============ */}
            <section className="lg:sticky lg:top-20 z-30 border-b border-brand-border bg-white/95 backdrop-blur-md">
                <div className="container-x py-4">
                    {/* Category Nav Tabs */}
                    <div className="no-scrollbar flex items-center gap-1 overflow-x-auto border-b border-brand-border pb-2 pt-1 sm:gap-2">
                        {CATEGORY_TABS.map((tab) => {
                            const isActive = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`relative shrink-0 rounded-control px-4 py-2 text-[12px] font-medium uppercase tracking-[0.12em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold sm:text-[13px] ${isActive
                                        ? "font-semibold text-brand-navy"
                                        : "text-brand-muted hover:text-brand-navy"
                                        }`}
                                >
                                    {tab.label}
                                    {isActive && (
                                        <span
                                            className="absolute -bottom-[9px] left-3 right-3 h-0.5 bg-brand-gold"
                                            aria-hidden="true"
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    {/* Filter Dropdowns + Search */}
                    <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center">
                        {/* Collapsed on phones, always open from `sm`. The
                            open attribute is set by the media query below via
                            `sm:[&>summary]:hidden` plus `sm:!block` on the
                            panel, so no JavaScript decides this. */}
                        <div className="flex-1">
                            <button
                                type="button"
                                onClick={() => setFiltersOpen((open) => !open)}
                                aria-expanded={filtersOpen}
                                aria-controls="project-filters"
                                className="flex min-h-[44px] w-full items-center justify-between rounded-control border border-brand-border bg-white px-4 text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-navy transition-colors hover:bg-brand-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold sm:hidden"
                            >
                                <span className="flex items-center gap-2">
                                    <SlidersHorizontal size={14} aria-hidden="true" className="text-brand-gold" />
                                    Filters
                                    {hasActiveFilters && (
                                        <span className="rounded-full bg-brand-navy px-2 py-0.5 text-[10px] tracking-normal text-white">
                                            on
                                        </span>
                                    )}
                                </span>
                                <ChevronDown
                                    size={16}
                                    aria-hidden="true"
                                    className={`text-brand-navy transition-transform duration-200 ${filtersOpen ? "rotate-180" : ""}`}
                                />
                            </button>
                            <div
                                id="project-filters"
                                className={`mt-3 grid-cols-1 gap-3 sm:mt-0 sm:grid sm:grid-cols-3 ${filtersOpen ? "grid" : "hidden"}`}
                            >
                            {FILTERS.map((filter) => (
                                <div key={filter.id} className="relative">
                                    <label htmlFor={`filter-${filter.id}`} className="sr-only">
                                        {filter.label}
                                    </label>
                                    <select
                                        id={`filter-${filter.id}`}
                                        value={filters[filter.id]}
                                        onChange={(event) =>
                                            setParam(PARAM[filter.id], event.target.value)
                                        }
                                        className="field cursor-pointer appearance-none py-2.5 pl-3.5 pr-9 text-base font-medium sm:text-[13px]"
                                    >
                                        <option value="">{filter.label}</option>
                                        {filter.options.map((option) => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                    <ChevronDown
                                        size={15}
                                        aria-hidden="true"
                                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-brand-navy"
                                    />
                                </div>
                            ))}
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 lg:w-96">
                            <div className="relative flex-1">
                                <label htmlFor="project-search" className="sr-only">
                                    Search projects
                                </label>
                                <Search
                                    size={16}
                                    aria-hidden="true"
                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted"
                                />
                                <input
                                    id="project-search"
                                    type="search"
                                    value={query}
                                    onChange={(event) => setQuery(event.target.value)}
                                    placeholder="Search by name, locality or LP No..."
                                    className="field py-2.5 pl-10 pr-3.5 text-base sm:text-[13px]"
                                />
                            </div>
                            {hasActiveFilters && (
                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="btn-secondary btn-sm shrink-0"
                                >
                                    <SlidersHorizontal size={14} aria-hidden="true" />
                                    Reset
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ PROJECT SECTIONS ============ */}
            <div className="min-h-[400px]">
                {filteredProjects.length === 0 ? (
                    <div className="container-x py-16 text-center">
                        <div className="panel mx-auto max-w-md p-10">
                            <p className="section-title-sm mb-2">No Matching Projects Found</p>
                            <p className="section-lede mb-6">
                                Try adjusting your location, status, or search keywords to view
                                available developments.
                            </p>
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="btn-primary"
                            >
                                Reset All Filters
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        {(activeTab === "all" || activeTab === "ongoing") && (
                            <ProjectSection
                                categoryKey="ongoing"
                                projects={groupedProjects.ongoing}
                            />
                        )}

                        {(activeTab === "all" || activeTab === "upcoming") && (
                            <ProjectSection
                                categoryKey="upcoming"
                                projects={groupedProjects.upcoming}
                            />
                        )}

                        {(activeTab === "all" || activeTab === "completed") && (
                            <ProjectSection
                                categoryKey="completed"
                                projects={groupedProjects.completed}
                            />
                        )}

                        {(activeTab === "all" || activeTab === "housing") && (
                            <ProjectSection
                                categoryKey="housing"
                                projects={groupedProjects.housing}
                            />
                        )}
                    </>
                )}
            </div>

            {/* ============ REGIONAL FOOTPRINT MAP SECTION ============ */}
            <section
                ref={mapRef}
                className="section-pad border-t border-brand-border bg-white"
            >
                <div className="container-x">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                        <div
                            className={`transition-all duration-700 ease-out ${mapInView
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-6"
                                }`}
                        >
                            <p className="eyebrow mb-2">LOCATION FOOTPRINT</p>
                            <h2 className="section-title mb-4">Strategic Regional Footprint</h2>
                            <p className="section-lede mb-6">
                                Our projects are strategically situated in high-growth corridors
                                across Visakhapatnam, Vizianagaram, and Anakapalli, ensuring
                                excellent connectivity to national highways, airports, and urban
                                hubs.
                            </p>

                            {/* The same counted figures the home page shows, from
                                COMPANY_STATS — not hand-typed. The tiles used to
                                read "10+ Townships / 3 Prime Regions / 100% Clear
                                Titles": the first two drifted from the data the
                                moment a project was added, and the third was a
                                guarantee about title quality that the purchaser
                                notice in the footer expressly does not make. */}
                            <div className="grid grid-cols-3 gap-4 border-t border-brand-border pt-6">
                                {COMPANY_STATS.slice(0, 3).map(({ value, label }) => (
                                    <div key={label}>
                                        <span className="numeric-display block text-[28px] leading-none text-brand-navy">
                                            {value}
                                        </span>
                                        <span className="mt-1.5 block text-[11px] font-medium uppercase tracking-[0.06em] text-brand-muted sm:text-[12px] sm:tracking-[0.12em]">
                                            {label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div
                            className={`h-[360px] overflow-hidden rounded-panel shadow-soft transition-all delay-200 duration-700 ease-out ${mapInView
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-6"
                                }`}
                        >
                            <MapEmbed
                                title="Sri Alakananda Regional Footprint Map"
                                locationName="Sri Alakananda Regional Network"
                                address="Plotted developments across Visakhapatnam, Vizianagaram & Anakapalli"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d486845.2891969446!2d83.00398485!3d17.84278485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3943138916973f%3A0x92d9c20395498468!2sVisakhapatnam%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                                directionsUrl="https://www.google.com/maps/search/?api=1&query=Visakhapatnam%2C+Andhra+Pradesh"
                                className="w-full h-full"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ FAQ ============ */}
            <section className="border-t border-brand-border bg-brand-canvas">
                <div className="container-x section-pad">
                    <div className="mx-auto max-w-3xl">
                        <Faq
                            entries={PROJECTS_SEO.faqs}
                            eyebrow="Common Questions"
                            title="About Our Projects"
                            headingId="projects-faq-heading"
                        />
                    </div>
                </div>
            </section>

            {/* ============ CTA STRIP ============ */}
            <section className="bg-brand-navy section-pad">
                <div className="container-x flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
                    <div>
                        <p className="eyebrow mb-2">
                            Start Your Journey
                        </p>
                        <h2 className="font-serif font-semibold text-white">
                            Find Your Ideal Plot Today
                        </h2>
                        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-brand-on-dark">
                            Speak with our site advisors or arrange a free guided site visit
                            to explore available opportunities.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-whatsapp"
                        >
                            <FaWhatsapp size={18} aria-hidden="true" className="text-white" />
                            WhatsApp Us
                        </a>
                        <Link
                            href="/contact"
                            className="btn-on-dark"
                        >
                            Contact Us
                            <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Projects;
