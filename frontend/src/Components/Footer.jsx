import { Link } from "react-router-dom";
import {
    FaWhatsapp,
    FaEnvelope,
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaYoutube,
} from "react-icons/fa6";
import { Phone, MapPin } from "lucide-react";
import { PROJECTS, WHATSAPP_URL } from "../data/projects";
import Logo from "./Logo";
import {
    ADDRESS,
    EMAIL,
    LEGAL_NAME,
    PHONE_DISPLAY,
    PHONE_TEL,
    TAGLINE,
} from "../data/site";

const QUICK_LINKS = [
    { label: "Home", path: "/" },
    { label: "Projects", path: "/projects" },
    { label: "Locations", path: "/locations" },
    { label: "Blogs", path: "/blogs" },
    { label: "Property Guide", path: "/property-guide" },
    { label: "Ind. Houses", path: "/projects/independent-houses" },
    { label: "Project Videos", path: "/projects/videos" },
    { label: "Contact Us", path: "/contact" },
];

// Deep links into the individual project pages, from the shared data.
const PROJECT_LINKS = [
    ...PROJECTS.filter((project) => project.inMenu)
        .slice(0, 6)
        .map((project) => ({ label: project.menuLabel, path: project.path })),
    { label: "All Projects", path: "/projects" },
];

/* Each platform keeps its own brand colour — a row of identical
   navy or white circles is not recognisable as Instagram, YouTube
   or WhatsApp at 36px. The `tone` class is defined once in
   src/index.css alongside the brand colour tokens. */
const SOCIAL_LINKS = [
    {
        icon: FaInstagram,
        href: "https://www.instagram.com/srialakananda_townshipspvt_ltd/",
        label: "Instagram",
        tone: "social-instagram",
    },
    {
        icon: FaFacebookF,
        href: "https://www.facebook.com/p/SRI-Alakananda-Township-Pvtlimiteds-100083059434618/",
        label: "Facebook",
        tone: "social-facebook",
    },
    {
        icon: FaYoutube,
        href: "https://www.youtube.com/@srialakanandatownship",
        label: "YouTube",
        tone: "social-youtube",
    },
    {
        icon: FaLinkedinIn,
        href: "https://www.linkedin.com/in/alakananda-sites-7b450912a/",
        label: "LinkedIn",
        tone: "social-linkedin",
    },
    {
        icon: FaWhatsapp,
        href: WHATSAPP_URL,
        label: "WhatsApp",
        tone: "social-whatsapp",
    },
];

const Footer = () => {
    return (
        <footer className="w-full bg-brand-navy-deep font-sans">
            {/* The "Find the Right Place for Your Future." CTA banner that
                used to open the footer — heading, copy, the three buttons and
                the city photograph beside them — was removed on 2026-09-08 at
                the client's instruction. It sat on every page, so this takes
                it off the whole site.

                Nothing else moved: the footer now starts at its link columns.
                Booking a site visit, WhatsApp and Explore Projects all remain
                reachable from the header CTA, the mobile action bar and the
                closing site-visit band on the home, Locations, Property Guide
                and project detail pages. */}

            {/* ---------- Footer links ---------- */}
            <div className="border-t border-white/10 py-10 sm:py-12">
                {/* Two columns from the narrowest phone up, four at `lg`.
                    Fully stacked, these four blocks ran 1143px tall at 320px
                    and the footer alone was 2.4 screens. Phones put the brand
                    and contact blocks across both columns and pair the two
                    link lists; from `sm` the four blocks form a 2x2 grid with
                    no empty cell. The `lg` row is unchanged. */}
                <div className="container-x grid grid-cols-2 gap-x-6 gap-y-9 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
                    {/* Brand column — full width on phones, then one cell of a
                        2x2 grid from `sm` (each column is ~272px there, wide
                        enough for the lockup), then its own column at `lg`. */}
                    <div className="col-span-2 flex flex-col gap-4 sm:col-span-1">
                        <Link to="/" className="flex items-center gap-3">
                            <Logo className="h-12 w-12 shrink-0" />
                            <span className="leading-tight">
                                <span className="block font-serif text-lg font-semibold tracking-wide text-brand-gold sm:text-xl">
                                    SRI ALAKANANDA
                                </span>
                                <span className="block text-white text-[10px] sm:text-[11px] tracking-[0.2em] font-medium">
                                    TOWNSHIPS PVT. LTD.
                                </span>
                                <span className="mt-0.5 block text-[11px] text-brand-on-dark sm:text-xs">
                                    {TAGLINE}
                                </span>
                            </span>
                        </Link>
                        <p className="max-w-xs text-sm leading-relaxed text-brand-on-dark">
                            Sanctioned, plotted residential developments across
                            Visakhapatnam, Vizianagaram and Anakapalli — each published here
                            with its layout-permission number, extent and survey schedule.
                        </p>
                        {/* flex-wrap so five circles never overflow the column
                            on a 320px viewport. */}
                        <ul className="mt-1 flex flex-wrap items-center gap-2.5">
                            {SOCIAL_LINKS.map(({ icon: Icon, href, label, tone }) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Sri Alakananda Townships on ${label}`}
                                        title={label}
                                        className={`social-icon ${tone}`}
                                    >
                                        <Icon size={15} aria-hidden="true" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-4 font-serif text-[17px] font-semibold text-white">
                            Quick Links
                            <span className="rule-accent mt-2.5" aria-hidden="true" />
                        </h3>
                        <ul className="flex flex-col gap-1">
                            {QUICK_LINKS.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        to={item.path}
                                        className="block py-1 text-sm text-brand-on-dark transition-colors hover:text-white"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Projects */}
                    <div>
                        <h3 className="mb-4 font-serif text-[17px] font-semibold text-white">
                            Projects
                            <span className="rule-accent mt-2.5" aria-hidden="true" />
                        </h3>
                        <ul className="flex flex-col gap-1">
                            {PROJECT_LINKS.map((item) => (
                                <li key={item.path}>
                                    <Link
                                        to={item.path}
                                        className="block py-1 text-sm text-brand-on-dark transition-colors hover:text-white"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact — spans both columns only on phones, where it
                        would otherwise leave an empty cell beside it. */}
                    <div className="col-span-2 sm:col-span-1">
                        <h3 className="mb-4 font-serif text-[17px] font-semibold text-white">
                            Contact
                            <span className="rule-accent mt-2.5" aria-hidden="true" />
                        </h3>
                        <ul className="grid grid-cols-2 gap-x-6 gap-y-4 sm:flex sm:flex-col">
                            <li>
                                <a
                                    href={`tel:${PHONE_TEL}`}
                                    className="flex items-start gap-3 text-brand-on-dark text-sm transition-colors hover:text-white"
                                >
                                    <Phone className="mt-0.5 shrink-0" size={14} />
                                    <span className="numeric-phone">{PHONE_DISPLAY}</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={`mailto:${EMAIL}`}
                                    className="flex items-start gap-3 text-brand-on-dark text-sm transition-colors hover:text-white break-all"
                                >
                                    <FaEnvelope className="mt-0.5 shrink-0" size={14} />
                                    {EMAIL}
                                </a>
                            </li>
                            <li className="col-span-2 sm:col-span-1">
                                <Link
                                    to="/contact"
                                    className="flex items-start gap-3 text-brand-on-dark text-sm transition-colors hover:text-white"
                                >
                                    <MapPin className="mt-0.5 shrink-0" size={14} />
                                    <span>
                                        {ADDRESS.street}, {ADDRESS.locality},
                                        <br />
                                        {ADDRESS.region} - {ADDRESS.postalCode}
                                    </span>
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* ---------- Bottom bar ----------
                Was the only band with no max width at all, so on a 1920
                screen the copyright sat at 56px while the links grid above
                it sat at 260px. Now on the same frame as everything else. */}
            {/* ---------- Purchaser notice ----------
                Not boilerplate. Every figure on this site is reproduced from
                the developer's own material, and the site says so in the one
                place a buyer looks for the small print. */}
            <div className="border-t border-white/10 py-6">
                <div className="container-x">
                    <p className="max-w-4xl text-[12px] leading-[1.7] text-brand-on-dark/75">
                        Layout permission numbers, survey schedules, extents, plot counts and
                        amenity lists on this site are reproduced as published by{" "}
                        {LEGAL_NAME} and are not independently verified. Images are
                        indicative unless captioned otherwise. Please verify all approvals,
                        titles and land schedules against the sanctioned layout and the
                        registered documents, with your own legal advisor, before any
                        payment.
                    </p>
                </div>
            </div>

            <div className="border-t border-white/10 py-5">
                <div className="container-x flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
                    <p className="text-xs text-brand-on-dark sm:text-sm">
                        © {new Date().getFullYear()} {LEGAL_NAME} All Rights Reserved.
                    </p>
                    <div className="flex items-center gap-3 text-brand-on-dark text-xs sm:text-sm">
                        <Link to="/privacy-policy" className="py-1 transition-colors hover:text-white">
                            Privacy Policy
                        </Link>
                        <span className="h-4 w-px bg-white/20" />
                        <Link to="/terms" className="py-1 transition-colors hover:text-white">
                            Terms &amp; Conditions
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;