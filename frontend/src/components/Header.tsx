"use client";

import { useState } from "react";
import Link from "next/link";
import NavLink from "./NavLink";
import { usePathname } from "next/navigation";
import { CalendarCheck, Phone } from "lucide-react";
import { FaWhatsapp, FaBars, FaTimes } from "react-icons/fa";

import Logo from "./Logo";
import { ProjectsAccordion, ProjectsMegaMenu } from "./ProjectsMenu";
import { IndHousesAccordion } from "./IndHousesMenu";
import {
    EMAIL,
    PHONE_DISPLAY,
    PHONE_TEL,
    SITE_VISIT_PATH,
    TAGLINE,
    WHATSAPP_URL,
} from "../data/site";

/* ============================================================
   HEADER — premium, compact, conversion-first.

   THE SHAPE
   ---------
     ▸ a 34px navy utility strip (phone · email · districts),
       desktop only — a phone gets the same three actions from the
       persistent <MobileActionBar> instead, so repeating them here
       would only cost height above the fold;
     ▸ one white nav row, sticky, holding the lockup, six primary
       links and the CTA cluster.

   Total sticky height is ~114px on desktop and ~68px on a phone.
   Section anchors carry scroll-mt-24/28 to clear it.

   THE NAV
   -------
   Home · Projects · Locations · Videos · About · Property Guide ·
   Contact.

   Every one is a real route. About was the last home-page anchor
   (/#about) and became /about on 2026-09-08.

   The Projects mega-menu carries the rest of the catalogue —
   lifecycle stage, district and property type, including
   Independent Houses and Project Videos, which used
   to be three more top-level dropdowns. Folding them in is what
   keeps this row at six items and inside the 1288px the container
   ever gives it. The mobile drawer still lists all three as their
   own accordions, where there is room.

   THE CTA
   -------
   "Book a Site Visit" is the site's one primary action and it
   resolves to SITE_VISIT_PATH from every surface. It is the ONLY
   control in the nav row besides the hamburger: quick contact
   (call · WhatsApp · email) lives in the utility strip above,
   because two 40px circular buttons here pushed the row past the
   1288px the container ever gives it — a horizontal scrollbar on
   the whole page, not a cosmetic problem. Phones get the same
   three from <MobileActionBar>.
   ============================================================ */

/* Routes and in-page anchors, in reading order. `end` keeps Home
   from matching every path.

   Locations and the Property Guide were home-page anchors in the
   earlier phases, chosen over inventing thin pages to fill a menu.
   They have since earned real routes — /locations because "plots in
   Vizianagaram" is how people search and a district card needed
   somewhere to send them, /resources because the buying questions it
   answers are the ones every first-time buyer arrives with. Both now
   point at pages with substantial content of their own.

   "Why Alakananda" is the last home-page anchor left, and stays one:
   that content genuinely lives on the home page. About no longer does
   — it has its own route and its own page. */
const NAV_LINKS = [
    { label: "Home", to: "/", end: true },
    { label: "Locations", to: "/locations" },
    /* Videos earned a top-level slot on 2026-09-08, when the walkthrough
       section was removed from every project page: /projects/videos is now
       the only place the videos exist, so it needs a way in that does not
       depend on opening the Projects mega-menu first. Not `end`, so the
       item stays active on the /projects/videos/:slug deep links too. */
    { label: "Videos", to: "/projects/videos" },
    /* A real route as of 2026-09-08, not the /#about home anchor it
       pointed at before. The company page now has a page of its own. */
    { label: "Blogs", to: "/blogs" },
    { label: "About", to: "/about" },
    { label: "Property Guide", to: "/property-guide" },
    { label: "Contact", to: "/contact" },
];

/* Projects is not in that list — it renders the mega-menu, and is
   slotted in after Home below. */
const [HOME_LINK, ...SECONDARY_LINKS] = NAV_LINKS;

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap border-b-2 pb-1 tracking-[0.04em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 ${
        isActive
            ? "border-brand-gold font-semibold text-brand-navy"
            : "border-transparent text-brand-navy hover:border-brand-gold/60"
    }`;

/* An anchor into the home page is never "active" in the router's
   sense — it would light up on every scroll position — so these
   render as plain links with the same resting style. */
const anchorLinkClass =
    "whitespace-nowrap border-b-2 border-transparent pb-1 tracking-[0.04em] text-brand-navy transition-colors hover:border-brand-gold/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2";

/* py-2.5 gives the drawer rows a ~44px hit area. */
const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex min-h-[44px] items-center py-2.5 text-[15px] font-medium tracking-[0.04em] transition-colors ${
        isActive ? "font-semibold text-brand-navy" : "text-brand-navy"
    }`;

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();
    const [lastPathname, setLastPathname] = useState(pathname);

    // Collapse the mobile drawer whenever the route changes — including on
    // browser back/forward, where no link handler runs.
    if (lastPathname !== pathname) {
        setLastPathname(pathname);
        setMenuOpen(false);
    }

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="sticky top-0 z-50 w-full font-sans">
            {/* ---------- Utility strip ----------
                Desktop only. A phone reaches the same three things from
                the fixed action bar at the bottom of the screen, and
                every pixel here is a pixel of hero it would lose. */}
            <div className="hidden bg-brand-navy text-white lg:block">
                <div className="container-x flex h-9 items-center justify-between gap-6 text-[12.5px]">
                    {/* Quick contact. Call and WhatsApp live here rather than
                        in the nav row — see the note above the strip. */}
                    <div className="flex items-center gap-5">
                        <a
                            href={`tel:${PHONE_TEL}`}
                            className="flex items-center gap-2 text-brand-on-dark transition-colors hover:text-brand-gold"
                        >
                            <Phone size={12} aria-hidden="true" className="text-brand-gold" />
                            <span className="numeric-phone">{PHONE_DISPLAY}</span>
                        </a>
                        <span className="h-4 w-px bg-white/20" aria-hidden="true" />
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-brand-on-dark transition-colors hover:text-brand-gold"
                        >
                            <FaWhatsapp size={13} aria-hidden="true" className="text-whatsapp-green" />
                            WhatsApp
                        </a>
                        <span className="h-4 w-px bg-white/20" aria-hidden="true" />
                        <a
                            href={`mailto:${EMAIL}`}
                            className="text-brand-on-dark transition-colors hover:text-brand-gold"
                        >
                            {EMAIL}
                        </a>
                    </div>

                    {/* Not a claim — a statement of where the layouts are,
                        counted off the same data the project pages use. */}
                    <p className="text-brand-on-dark">
                        Plotted developments across{" "}
                        <span className="text-white">
                            Visakhapatnam · Vizianagaram · Anakapalli
                        </span>
                    </p>
                </div>
            </div>

            {/* ---------- Main nav ---------- */}
            <div className="border-b border-brand-border bg-white shadow-soft">
                <div className="container-x flex items-center justify-between gap-4 py-2.5 sm:py-3">
                    {/* Logo lockup. The italic tagline is the widest line in
                        it, so below 2xl it steps aside for the nav — the
                        wordmark and the company line are untouched. */}
                    <Link href="/" className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                        <Logo preload className="h-12 w-12 shrink-0 sm:h-14 sm:w-14 lg:h-16 lg:w-16" />
                        <span className="leading-tight">
                            <span className="block whitespace-nowrap font-serif text-[17px] font-semibold tracking-wide text-brand-navy sm:text-xl lg:text-[22px]">
                                SRI ALAKANANDA
                            </span>
                            <span className="block whitespace-nowrap text-[8.5px] font-medium tracking-[0.24em] text-brand-navy/80 sm:text-[9.5px] lg:text-[10px]">
                                TOWNSHIPS PVT. LTD.
                            </span>
                            <span className="mt-1 hidden items-center gap-2 2xl:flex">
                                <span className="h-px w-5 bg-brand-gold" aria-hidden="true" />
                                {/* From TAGLINE rather than typed again: the
                                    header and the footer print the same line,
                                    and this one was hardcoded, so changing the
                                    tagline used to mean finding both. */}
                                <span className="whitespace-nowrap text-[11px] italic text-brand-gold">
                                    {TAGLINE}
                                </span>
                            </span>
                        </span>
                    </Link>

                    {/* Desktop nav */}
                    <nav
                        aria-label="Primary"
                        className="hidden min-w-0 items-center gap-x-3 text-[12px] font-medium text-brand-navy xl:flex 2xl:gap-x-5 2xl:text-[13px]"
                    >
                        <NavLink href={HOME_LINK.to} end className={navLinkClass}>
                            {HOME_LINK.label.toUpperCase()}
                        </NavLink>

                        <ProjectsMegaMenu />

                        {SECONDARY_LINKS.map((link) =>
                            link.to.includes("#") ? (
                                <Link key={link.label} href={link.to} className={anchorLinkClass}>
                                    {link.label.toUpperCase()}
                                </Link>
                            ) : (
                                <NavLink key={link.label} href={link.to} className={navLinkClass}>
                                    {link.label.toUpperCase()}
                                </NavLink>
                            )
                        )}
                    </nav>

                    {/* ---------- CTA cluster ---------- */}
                    <div className="flex shrink-0 items-center gap-2">
                        {/* One CTA and the hamburger. Nothing else — the row
                            has to hold a 284px lockup and seven nav items
                            inside a 1288px frame at its widest. */}
                        <Link
                            href={SITE_VISIT_PATH}
                            className="btn-primary btn-sm hidden xl:inline-flex"
                        >
                            <CalendarCheck size={15} aria-hidden="true" />
                            Book a Site Visit
                        </Link>

                        {/* Phones get the CTA as a compact icon+label pill —
                            the full button and the hamburger cannot both fit
                            at 320px. */}
                        <Link
                            href={SITE_VISIT_PATH}
                            className="btn-primary btn-sm px-3.5 text-[10.5px] xl:hidden"
                        >
                            <CalendarCheck size={14} aria-hidden="true" />
                            <span className="hidden min-[420px]:inline">Site Visit</span>
                            <span className="min-[420px]:hidden sr-only">Book a site visit</span>
                        </Link>

                        <button
                            type="button"
                            className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center text-xl text-brand-navy xl:hidden"
                            onClick={() => setMenuOpen((open) => !open)}
                            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                            aria-expanded={menuOpen}
                            aria-controls="mobile-nav"
                        >
                            {menuOpen ? <FaTimes /> : <FaBars />}
                        </button>
                    </div>
                </div>

                {/* ---------- Mobile drawer ----------
                    Everything the desktop nav has, plus the three
                    property-type accordions that moved into the desktop
                    mega-menu. Nothing is unreachable on a phone. */}
                <div
                    id="mobile-nav"
                    inert={!menuOpen}
                    className={`grid transition-all duration-300 ease-in-out xl:hidden ${
                        menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                >
                    <div className="overflow-hidden">
                        <nav
                            aria-label="Mobile"
                            className="container-x flex max-h-[72vh] flex-col gap-1 overflow-y-auto border-t border-brand-border bg-brand-canvas py-3"
                        >
                            <NavLink
                                href={HOME_LINK.to}
                                end
                                onClick={closeMenu}
                                className={mobileLinkClass}
                            >
                                {HOME_LINK.label.toUpperCase()}
                            </NavLink>

                            <ProjectsAccordion onNavigate={closeMenu} />
                            <IndHousesAccordion onNavigate={closeMenu} />
                            {/* The Project Videos accordion was removed here on
                                2026-09-08: VIDEOS is now a top-level item in
                                NAV_LINKS and renders just below with the other
                                secondary links, so keeping the disclosure too
                                would list videos twice in one drawer. The
                                accordion listed individual videos, and the page
                                it now links to carries all of them. */}

                            {SECONDARY_LINKS.map((link) =>
                                link.to.includes("#") ? (
                                    <Link
                                        key={link.label}
                                        href={link.to}
                                        onClick={closeMenu}
                                        className="flex min-h-[44px] items-center py-2.5 text-[15px] font-medium tracking-[0.04em] text-brand-navy"
                                    >
                                        {link.label.toUpperCase()}
                                    </Link>
                                ) : (
                                    <NavLink
                                        key={link.label}
                                        href={link.to}
                                        onClick={closeMenu}
                                        className={mobileLinkClass}
                                    >
                                        {link.label.toUpperCase()}
                                    </NavLink>
                                )
                            )}

                            <div className="mt-2 flex flex-col gap-2 border-t border-brand-border pt-3">
                                <Link
                                    href={SITE_VISIT_PATH}
                                    onClick={closeMenu}
                                    className="btn-primary w-full"
                                >
                                    <CalendarCheck size={16} aria-hidden="true" />
                                    Book a Site Visit
                                </Link>
                                <div className="grid grid-cols-2 gap-2">
                                    <a href={`tel:${PHONE_TEL}`} className="btn-secondary w-full">
                                        <Phone size={15} aria-hidden="true" />
                                        Call
                                    </a>
                                    <a
                                        href={WHATSAPP_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={closeMenu}
                                        className="btn-whatsapp w-full"
                                    >
                                        <FaWhatsapp size={17} aria-hidden="true" className="text-white" />
                                        WhatsApp
                                    </a>
                                </div>
                            </div>
                        </nav>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
