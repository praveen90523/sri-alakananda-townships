import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, ChevronDown, MapPin } from "lucide-react";
import { VIDEOS_PATH, VIDEO_MENU_GROUPS } from "../data/videos";

/* ============================================================
   PROJECT VIDEOS MENU — deliberately built to the same spec as
   ProjectsMenu: identical panel geometry, grid, type scale,
   borders, hover affordances and open/close behaviour. Keep the
   two in step when either one is restyled.

   <VideosDropdown />  desktop mega-dropdown spanning the header
                       width, three region columns, opens on hover,
                       click or keyboard focus, closes on Escape,
                       outside click, blur and route change.

   <VideosAccordion /> mobile disclosure: Project Videos expands to
                       the regions, each region expands to its
                       walkthroughs.

   Every item links to the Project Videos page, which is left
   exactly as it was — it publishes no per-video URLs.
   ============================================================ */

const isVideosRoute = (pathname) => pathname.startsWith(VIDEOS_PATH);

const EMPTY_NOTE = "Walkthroughs coming soon";

/* ---------------- Desktop dropdown ---------------- */
export const VideosDropdown = () => {
    const [open, setOpen] = useState(false);
    const containerRef = useRef(null);
    const closeTimer = useRef(null);
    const panelId = useId();
    const { pathname } = useLocation();
    const [lastPathname, setLastPathname] = useState(pathname);
    const active = isVideosRoute(pathname);

    // Close whenever the route changes — including on browser back/forward,
    // where no link handler runs.
    if (lastPathname !== pathname) {
        setLastPathname(pathname);
        setOpen(false);
    }

    useEffect(() => {
        if (!open) return undefined;

        const onKeyDown = (event) => {
            if (event.key === "Escape") setOpen(false);
        };
        const onPointerDown = (event) => {
            if (!containerRef.current?.contains(event.target)) setOpen(false);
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
                to={VIDEOS_PATH}
                onClick={() => setOpen(false)}
                aria-expanded={open}
                aria-haspopup="true"
                aria-controls={panelId}
                className={`flex items-center gap-1.5 whitespace-nowrap border-b-2 pb-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 ${active || open
                    ? "border-brand-gold font-semibold text-brand-navy"
                    : "border-transparent text-brand-navy hover:border-brand-gold/60"
                    }`}
            >
                PROJECT VIDEOS
                <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                />
            </NavLink>

            <div
                id={panelId}
                role="group"
                aria-label="Project videos by location"
                inert={!open}
                className={`absolute inset-x-0 top-full z-50 origin-top transition-all duration-300 ease-out ${open
                    ? "visible translate-y-0 opacity-100"
                    : "invisible -translate-y-2 opacity-0"
                    }`}
            >
                <div className="container-x pt-2">
                    <div className="overflow-hidden rounded-panel border border-brand-border bg-white shadow-menu">
                        <div className="h-0.5 w-full bg-brand-gold" aria-hidden="true" />

                        <div className="grid gap-8 p-7 md:grid-cols-3 lg:gap-10 lg:p-9">
                            {VIDEO_MENU_GROUPS.map((group) => (
                                <div key={group.slug}>
                                    <p className="flex items-center gap-2 pb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-gold">
                                        <MapPin size={13} aria-hidden="true" />
                                        {group.name}
                                    </p>
                                    <span className="mb-3 block h-px w-full bg-brand-border" aria-hidden="true" />

                                    {group.videos.length > 0 ? (
                                        <ul className="flex flex-col gap-0.5">
                                            {group.videos.map((video) => (
                                                <li key={video.slug}>
                                                    <Link
                                                        to={video.path || `${VIDEOS_PATH}/${video.slug}`}
                                                        onClick={() => setOpen(false)}
                                                        className="group flex items-center justify-between gap-3 rounded-card px-3 py-2.5 transition-colors hover:bg-brand-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                                                    >
                                                        <span className="flex flex-col">
                                                            <span className="text-[14px] font-medium text-brand-navy transition-colors group-hover:text-brand-navy-hover">
                                                                {video.title}
                                                            </span>
                                                            <span className="text-[11.5px] text-brand-muted">
                                                                {video.location}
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
                                    ) : (
                                        <p className="px-3 py-2.5 text-[12.5px] italic text-brand-muted/70">
                                            {EMPTY_NOTE}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-border bg-brand-tint/70 px-7 py-4 lg:px-9">
                            <p className="text-[12.5px] italic text-brand-muted">
                                Watch layout walkthroughs and drone footages.
                            </p>
                            <Link
                                to={VIDEOS_PATH}
                                onClick={() => setOpen(false)}
                                className="link-cta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                            >
                                All Project Videos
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
export const VideosAccordion = ({ onNavigate }) => {
    const { pathname } = useLocation();
    const [open, setOpen] = useState(false);
    const [openRegion, setOpenRegion] = useState(null);
    const panelId = useId();
    const active = isVideosRoute(pathname);

    return (
        <div className="border-b border-brand-border pb-1">
            <div className="flex w-full items-center justify-between gap-2">
                <NavLink
                    to={VIDEOS_PATH}
                    onClick={onNavigate}
                    className={`flex min-h-[44px] flex-1 items-center text-[15px] font-medium transition-colors ${active ? "font-semibold text-brand-navy" : "text-brand-navy"
                        }`}
                >
                    PROJECT VIDEOS
                </NavLink>
                <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpen((value) => !value)}
                    className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center text-brand-navy"
                    aria-label="Toggle Project Videos dropdown"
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
                        {VIDEO_MENU_GROUPS.map((group) => {
                            const regionOpen = openRegion === group.slug;
                            const hasVideos = group.videos.length > 0;

                            // A region with nothing filmed yet has nothing to expand.
                            if (!hasVideos) {
                                return (
                                    <div key={group.slug} className="px-3 py-2.5">
                                        <span className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-wide text-brand-gold">
                                            <MapPin size={13} aria-hidden="true" />
                                            {group.name}
                                        </span>
                                        <span className="mt-1 block text-[12px] italic text-brand-muted/70">
                                            {EMPTY_NOTE}
                                        </span>
                                    </div>
                                );
                            }

                            return (
                                <div key={group.slug}>
                                    <button
                                        type="button"
                                        aria-expanded={regionOpen}
                                        aria-controls={`${panelId}-${group.slug}`}
                                        onClick={() =>
                                            setOpenRegion((current) =>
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
                                            className={`text-brand-navy transition-transform duration-300 ${regionOpen ? "rotate-180" : ""
                                                }`}
                                        />
                                    </button>

                                    <div
                                        id={`${panelId}-${group.slug}`}
                                        inert={!regionOpen}
                                        className={`grid transition-all duration-300 ease-in-out ${regionOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                                            }`}
                                    >
                                        <div className="overflow-hidden">
                                            <ul className="ml-4 flex flex-col border-l border-brand-border pl-2">
                                                {group.videos.map((video) => (
                                                    <li key={video.slug}>
                                                        <Link
                                                            to={video.path || `${VIDEOS_PATH}/${video.slug}`}
                                                            onClick={onNavigate}
                                                            className="block rounded-control px-3 py-2 transition-colors hover:bg-brand-tint"
                                                        >
                                                            <span className="block text-[14px] font-medium text-brand-navy">
                                                                {video.title}
                                                            </span>
                                                            <span className="block text-[11.5px] text-brand-muted">
                                                                {video.location}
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
                            to={VIDEOS_PATH}
                            onClick={onNavigate}
                            className="link-cta mt-1 rounded-control px-3 py-2.5 hover:bg-brand-tint"
                        >
                            View All Videos
                            <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};
