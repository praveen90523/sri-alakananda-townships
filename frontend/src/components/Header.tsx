"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import NavLink from "./NavLink";
import { usePathname } from "next/navigation";
import { CalendarCheck, ChevronDown, Menu, Phone, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import Logo from "./Logo";
import "./header.css";
import { ProjectsAccordion, ProjectsMegaMenu } from "./ProjectsMenu";
import { IndHousesAccordion } from "./IndHousesMenu";
import {
  PHONE_TEL,
  SITE_VISIT_PATH,
  TAGLINE,
  WHATSAPP_URL,
} from "../data/site";

const NAV_LINKS = [
  { label: "Home", to: "/", end: true },
  { label: "Locations", to: "/locations" },
  /* Videos earned a top-level slot on 2026-09-08, when the walkthrough
       section was removed from every project page: /projects/videos is now
       the only place the videos exist, so it needs a way in that does not
       depend on opening the Projects mega-menu first. Not `end`, so the
       item stays active on the /projects/videos/:slug deep links too. */
  { label: "Gallery", to: "/gallery" },
  { label: "Videos", to: "/projects/videos" },
  /* A real route as of 2026-09-08, not the /#about home anchor it
       pointed at before. The company page now has a page of its own. */
  { label: "Blogs", to: "/blogs" },
  { label: "About", to: "/about" },
  { label: "Property Guide", to: "/property-guide" },
  { label: "Contact", to: "/contact" },
];

/* Projects is not in that list â€” it renders the mega-menu, and is
   slotted in after Home below. */
const [HOME_LINK, ...SECONDARY_LINKS] = NAV_LINKS;

/* An anchor into the home page is never "active" in the router's
   sense â€” it would light up on every scroll position â€” so these
   render as plain links with the same resting style. */
const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-[44px] items-center py-2.5 text-[15px] font-medium tracking-[0.04em] transition-colors ${
    isActive ? "font-semibold text-brand-navy" : "text-brand-navy"
  }`;

function NavGroup({
  label,
  links,
}: {
  label: string;
  links: typeof SECONDARY_LINKS;
}) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <div
      className="nav-group"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          e.currentTarget.querySelector("button")?.focus();
        }
      }}
    >
      <button
        aria-expanded={open}
        data-current={links.some((l) => path.startsWith(l.to))}
        onClick={() => setOpen(!open)}
      >
        {label} <ChevronDown size={12} aria-hidden="true" />
      </button>
      {open && (
        <div>
          {links.map((l) => (
            <Link key={l.to} href={l.to} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);

  // Collapse the mobile drawer whenever the route changes â€” including on
  // browser back/forward, where no link handler runs.
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const bar = header.current;
    if (!bar || pathname !== "/") return;
    const films = Array.from(document.querySelectorAll<HTMLElement>(".film"));
    let frame = 0;
    function update() {
      frame = 0;
      if (!bar) return;
      const midpoint = bar.getBoundingClientRect().bottom / 2;
      const film = films.find(section => {
        const rect = section.getBoundingClientRect();
        return rect.top <= midpoint && rect.bottom >= midpoint;
      });
      const night = film?.querySelector(".film-switch button:last-child")?.getAttribute("aria-pressed") === "true";
      bar.dataset.surface = film ? (night ? "night" : "day") : "page";
      bar.style.setProperty("--scroll-glass", String(Math.min(1, Math.max(0, window.scrollY / 320))));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const lighting = new MutationObserver(schedule);
    films.forEach(section => {
      const controls = section.querySelector(".film-switch");
      if (controls) lighting.observe(controls, { subtree: true, attributes: true, attributeFilter: ["aria-pressed"] });
    });
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      lighting.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      ref={header}
      data-surface={pathname === "/" ? "day" : "page"}
      onKeyDown={(e) => {
        if (e.key === "Escape") closeMenu();
      }}
      className={`site-head top-0 z-50 w-full font-sans ${pathname === "/" ? "fixed" : "sticky"}`}
    >
      {/* ---------- Main nav ---------- */}
      <div className="nav-shell">
        <div className="nav-row">
          {/* Logo lockup. The italic tagline is the widest line in
                        it, so below 2xl it steps aside for the nav â€” the
                        wordmark and the company line are untouched. */}
          <Link
            href="/"
            className="nav-brand"
          >
            <Logo
              preload
              className="nav-logo"
            />
            <span className="leading-tight">
              <span className="block whitespace-nowrap font-serif text-[17px] font-semibold tracking-wide sm:text-xl lg:text-[22px]">
                SRI ALAKANANDA
              </span>
              <span className="block whitespace-nowrap text-[8.5px] font-medium tracking-[0.24em] sm:text-[9.5px] lg:text-[10px]">
                TOWNSHIPS PVT. LTD.
              </span>
              <span className="mt-1 hidden items-center gap-2 2xl:flex">
                <span className="h-px w-5 bg-brand-gold" aria-hidden="true" />
                {/* From TAGLINE rather than typed again: the
                                    header and the footer print the same line,
                                    and this one was hardcoded, so changing the
                                    tagline used to mean finding both. */}
                <span className="whitespace-nowrap text-[11px] italic">
                  {TAGLINE}
                </span>
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Primary"
            className="primary-nav"
          >
            <NavLink href={HOME_LINK.to} end className="nav-item">
              {HOME_LINK.label}
            </NavLink>

            <NavLink href="/about" className="nav-item">
              About Us
            </NavLink>
            <ProjectsMegaMenu />
            <NavLink href="/locations" className="nav-item">
              Locations
            </NavLink>
            <NavGroup label="Media" links={SECONDARY_LINKS.slice(1, 3)} />
            <NavGroup
              label="Resources"
              links={[SECONDARY_LINKS[3], SECONDARY_LINKS[5]]}
            />
            <NavLink href="/contact" className="nav-item">
              Contact
            </NavLink>
          </nav>

          {/* ---------- CTA cluster ---------- */}
          <div className="flex shrink-0 items-center gap-2">
            {/* One CTA and the hamburger. Nothing else â€” the row
                            has to hold a 284px lockup and seven nav items
                            inside a 1288px frame at its widest. */}
            <Link href={SITE_VISIT_PATH} className="nav-visit" aria-label="Book a Site Visit">
              <span className="visit-full">Book a Site Visit</span>
              <span className="visit-short">Site Visit</span>
            </Link>

            <button
              type="button"
              className="nav-menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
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
            menuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <nav
              aria-label="Mobile"
              className="nav-drawer flex flex-col gap-1 overflow-y-auto"
            >
              <NavLink
                href={HOME_LINK.to}
                end
                onClick={closeMenu}
                className={mobileLinkClass}
              >
                {HOME_LINK.label}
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
                    {link.label}
                  </Link>
                ) : (
                  <NavLink
                    key={link.label}
                    href={link.to}
                    onClick={closeMenu}
                    className={mobileLinkClass}
                  >
                    {link.label}
                  </NavLink>
                ),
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
                    <FaWhatsapp
                      size={17}
                      aria-hidden="true"
                      className="text-white"
                    />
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

