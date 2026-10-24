"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import NavLink from "./NavLink";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Layers, MapPin } from "lucide-react";
import { MENU_GROUPS, PROJECTS } from "../data/projects";

/* The three property-type destinations, shown as the mega-menu's
   fourth column. Routes are unchanged — these are the same paths the
   header dropdowns and the footer already point at. */
const TYPE_LINKS = [
    {
        label: "Residential Plots",
        note: "Sanctioned plotted layouts",
        path: "/projects?type=Plots",
    },
    {
        label: "Independent Houses",
        note: "Bhadradri, Visakhapatnam District",
        path: "/projects/independent-houses",
    },
    {
        label: "Project Videos",
        note: "Walkthroughs & drone footage",
        path: "/projects/videos",
    },
];

/* Lifecycle stage as a way in. These became linkable when the projects
   page moved its filters into the query string — before that there was
   no URL that meant "the ongoing layouts". The counts are read off the
   project data so a stage with nothing in it never appears. */
const STATUS_LINKS = [
    { label: "Ongoing Projects", note: "Approved and selling", path: "/projects?status=ongoing", category: "ongoing" },
    { label: "Upcoming Projects", note: "At proposal stage", path: "/projects?status=upcoming", category: "upcoming" },
    { label: "Completed Projects", note: "Delivered layouts", path: "/projects?status=completed", category: "completed" },
].map((link) => ({
    ...link,
    count: PROJECTS.filter((project) => project.category === link.category).length,
})).filter((link) => link.count > 0);

/* ============================================================
   PROJECTS MENU — two presentations over one data source:

   <ProjectsMegaMenu />  desktop mega-dropdown, opens on hover,
                         click or keyboard focus, closes on Escape,
                         outside click, blur and route change.

   <ProjectsAccordion /> mobile disclosure: Projects expands to a
                         list of cities, each city expands to its
                         projects. Heights animate with the
                         grid-rows 0fr/1fr technique so no fixed
                         max-height has to be guessed.
   ============================================================ */

const isProjectsRoute = (pathname: string) => pathname.startsWith("/projects");

/* ---------------- Desktop mega-dropdown ---------------- */
export const ProjectsMegaMenu = () => {
    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const panelId = useId();
    const pathname = usePathname();
    const [lastPathname, setLastPathname] = useState(pathname);
    const active = isProjectsRoute(pathname);

    // Close whenever the route changes — including on browser back/forward,
    // where no link handler runs.
    if (lastPathname !== pathname) {
        setLastPathname(pathname);
        setOpen(false);
    }

    useEffect(() => {
        if (!open) return undefined;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false);
        };
        const onPointerDown = (event: PointerEvent) => {
            if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
        };

        document.addEventListener("keydown", onKeyDown);
        document.addEventListener("pointerdown", onPointerDown);
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.removeEventListener("pointerdown", onPointerDown);
        };
    }, [open]);

    useEffect(() => () => clearTimeout(closeTimer.current), []);

    const cancelClose = () => clearTimeout(closeTimer.current);
    const scheduleClose = () => {
        cancelClose();
        closeTimer.current = setTimeout(() => setOpen(false), 140);
    };

    return (
        <div
            ref={containerRef}
            className="static"
            onMouseEnter={() => {
                cancelClose();
                setOpen(true);
            }}
            onMouseLeave={scheduleClose}
            onFocus={() => {
                cancelClose();
                setOpen(true);
            }}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
            }}
        >
            <NavLink
                href="/projects"
                onClick={() => setOpen(false)}
                aria-expanded={open}
                aria-haspopup="true"
                aria-controls={panelId}
                className={`flex items-center gap-1.5 whitespace-nowrap border-b-2 pb-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 ${active || open
                    ? "border-brand-gold font-semibold text-brand-navy"
                    : "border-transparent text-brand-navy hover:border-brand-gold/60"
                    }`}
            >
                PROJECTS
                <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                />
            </NavLink>

            <div
                id={panelId}
                role="group"
                aria-label="Projects by location"
                inert={!open}
                className={`absolute inset-x-0 top-full z-50 origin-top transition-all duration-300 ease-out ${open
                    ? "visible translate-y-0 opacity-100"
                    : "invisible -translate-y-2 opacity-0"
                    }`}
            >
                <div className="container-x pt-2">
                    <div className="overflow-hidden rounded-panel border border-brand-border bg-white shadow-menu">
                        <div className="h-0.5 w-full bg-brand-gold" aria-hidden="true" />

                        <div className="grid gap-8 p-7 md:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:p-9">
                            {/* ---- Column 1: the two non-geographic cuts ----
                                Status and property type share a column so the
                                grid stays at four; see the note above. */}
                            <div>
                                <p className="flex items-center gap-2 pb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-gold">
                                    <Layers size={13} aria-hidden="true" />
                                    By Status
                                </p>
                                <span className="mb-3 block h-px w-full bg-brand-border" aria-hidden="true" />
                                <ul className="flex flex-col gap-0.5">
                                    {STATUS_LINKS.map((item) => (
                                        <li key={item.path}>
                                            <Link
                                                href={item.path}
                                                onClick={() => setOpen(false)}
                                                className="group flex items-center justify-between gap-3 rounded-card px-3 py-2 transition-colors hover:bg-brand-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                                            >
                                                <span className="flex flex-col">
                                                    <span className="text-[14px] font-medium text-brand-navy transition-colors group-hover:text-brand-navy-hover">
                                                        {item.label}
                                                    </span>
                                                    <span className="numeric text-[11.5px] text-brand-muted">
                                                        {item.count} · {item.note}
                                                    </span>
                                                </span>
                                                <ArrowRight
                                                    size={14}
                                                    aria-hidden="true"
                                                    className="shrink-0 -translate-x-1 text-brand-gold opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                                                />
                                            </Link>
                                        </li>
                                    ))}
                                </ul>

                                <p className="flex items-center gap-2 pb-3 pt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-gold">
                                    <Layers size={13} aria-hidden="true" />
                                    Explore
                                </p>
                                <span className="mb-3 block h-px w-full bg-brand-border" aria-hidden="true" />
                                <ul className="flex flex-col gap-0.5">
                                    {TYPE_LINKS.map((item) => (
                                        <li key={item.path}>
                                            <Link
                                                href={item.path}
                                                onClick={() => setOpen(false)}
                                                className="group flex items-center justify-between gap-3 rounded-card px-3 py-2 transition-colors hover:bg-brand-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                                            >
                                                <span className="flex flex-col">
                                                    <span className="text-[14px] font-medium text-brand-navy transition-colors group-hover:text-brand-navy-hover">
                                                        {item.label}
                                                    </span>
                                                    <span className="text-[11.5px] text-brand-muted">
                                                        {item.note}
                                                    </span>
                                                </span>
                                                <ArrowRight
                                                    size={14}
                                                    aria-hidden="true"
                                                    className="shrink-0 -translate-x-1 text-brand-gold opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                                                />
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {MENU_GROUPS.map((group) => (
                                <div key={group.slug}>
                                    <p className="flex items-center gap-2 pb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-gold">
                                        <MapPin size={13} aria-hidden="true" />
                                        {group.name}
                                    </p>
                                    <span className="mb-3 block h-px w-full bg-brand-border" aria-hidden="true" />

                                    <ul className="flex flex-col gap-0.5">
                                        {group.projects.map((project) => (
                                            <li key={project.path}>
                                                <Link
                                                    href={project.path}
                                                    onClick={() => setOpen(false)}
                                                    className="group flex items-center justify-between gap-3 rounded-card px-3 py-2.5 transition-colors hover:bg-brand-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                                                >
                                                    <span className="flex flex-col">
                                                        <span className="text-[14px] font-medium text-brand-navy transition-colors group-hover:text-brand-navy-hover">
                                                            {project.menuLabel}
                                                        </span>
                                                        <span className="text-[11.5px] text-brand-muted">
                                                            {project.address}
                                                        </span>
                                                    </span>
                                                    <ArrowRight
                                                        size={14}
                                                        aria-hidden="true"
                                                        className="shrink-0 -translate-x-1 text-brand-gold opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                                                    />
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}

                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-border bg-brand-tint/70 px-7 py-4 lg:px-9">
                            <p className="text-[12.5px] italic text-brand-muted">
                                VMRDA &amp; VUDA approved layouts across three districts.
                            </p>
                            <Link
                                href="/projects"
                                onClick={() => setOpen(false)}
                                className="link-cta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                            >
                                View All Projects
                                <ArrowRight size={13} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

/* ---------------- Mobile accordion ---------------- */
export const ProjectsAccordion = ({ onNavigate }: { onNavigate?: () => void }) => {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [openCity, setOpenCity] = useState<string | null>(null);
    const panelId = useId();
    const active = isProjectsRoute(pathname);

    return (
        <div className="border-b border-brand-border pb-1">
            <div className="flex w-full items-center justify-between gap-2">
                <NavLink
                    href="/projects"
                    onClick={onNavigate}
                    className={`flex min-h-[44px] flex-1 items-center text-[15px] font-medium transition-colors ${active ? "font-semibold text-brand-navy" : "text-brand-navy"
                        }`}
                >
                    PROJECTS
                </NavLink>
                <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpen((value) => !value)}
                    className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center text-brand-navy"
                    aria-label="Toggle Projects dropdown"
                >
                    <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                    />
                </button>
            </div>

            <div
                id={panelId}
                inert={!open}
                className={`grid transition-all duration-300 ease-in-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
            >
                <div className="overflow-hidden">
                    <div className="mt-2 flex flex-col gap-1 rounded-card bg-white p-2">
                        {MENU_GROUPS.map((group) => {
                            const cityOpen = openCity === group.slug;
                            return (
                                <div key={group.slug}>
                                    <button
                                        type="button"
                                        aria-expanded={cityOpen}
                                        aria-controls={`${panelId}-${group.slug}`}
                                        onClick={() =>
                                            setOpenCity((current) =>
                                                current === group.slug ? null : group.slug
                                            )
                                        }
                                        className="flex w-full items-center justify-between rounded-control px-3 py-2.5 text-left transition-colors hover:bg-brand-tint"
                                    >
                                        <span className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-wide text-brand-gold">
                                            <MapPin size={13} aria-hidden="true" />
                                            {group.name}
                                        </span>
                                        <ChevronDown
                                            size={16}
                                            aria-hidden="true"
                                            className={`text-brand-navy transition-transform duration-300 ${cityOpen ? "rotate-180" : ""
                                                }`}
                                        />
                                    </button>

                                    <div
                                        id={`${panelId}-${group.slug}`}
                                        inert={!cityOpen}
                                        className={`grid transition-all duration-300 ease-in-out ${cityOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                                            }`}
                                    >
                                        <div className="overflow-hidden">
                                            <ul className="ml-4 flex flex-col border-l border-brand-border pl-2">
                                                {group.projects.map((project) => (
                                                    <li key={project.path}>
                                                        <Link
                                                            href={project.path}
                                                            onClick={onNavigate}
                                                            className="block rounded-control px-3 py-2 transition-colors hover:bg-brand-tint"
                                                        >
                                                            <span className="block text-[14px] font-medium text-brand-navy">
                                                                {project.menuLabel}
                                                            </span>
                                                            <span className="block text-[11.5px] text-brand-muted">
                                                                {project.address}
                                                            </span>
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                        <Link
                            href="/projects"
                            onClick={onNavigate}
                            className="link-cta mt-1 rounded-control px-3 py-2.5 hover:bg-brand-tint"
                        >
                            View All Projects
                            <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};
