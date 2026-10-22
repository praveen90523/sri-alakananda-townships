import media from "./media";
import type { Blog, BlogSeo } from "../types/blog";
import type { FaqEntry } from "../types/project";
import type { Crumb, JsonLdNode } from "../types/seo";

/* ============================================================
   SITE IDENTITY — Sri Alakananda Townships Pvt. Ltd.

   The single home for the company's identity: name, NAP (Name,
   Address, Phone), canonical origin, social profiles and the
   JSON-LD builders that express them. Everything that renders a
   phone number, an address or an @id reads from here, so the
   details a search engine reconciles against a Google Business
   Profile cannot drift between the footer, the contact page and
   the structured data.

   Nothing in this file may be invented. Each field below is
   marked with where it came from.
   ============================================================ */

/* ---------- Canonical origin ----------
   ONE origin, with the www host and no trailing slash. Every
   canonical, og:url, sitemap entry and JSON-LD @id is built from
   this, which is what keeps http/https, www/non-www and
   trailing-slash variants from becoming duplicate URLs. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.srialakanandatownship.in";

/** Absolute URL for an app path. `/` collapses to the bare origin. */
export const absoluteUrl = (path: string = "/"): string => {
    if (/^https?:\/\//i.test(path)) return path;
    const clean = `/${String(path).replace(/^\/+/, "").replace(/\/+$/, "")}`;
    return clean === "/" ? `${SITE_URL}/` : `${SITE_URL}${clean}`;
};

/* ---------- Names ---------- */
export const LEGAL_NAME = process.env.NEXT_PUBLIC_LEGAL_NAME || "Sri Alakananda Townships Pvt. Ltd.";
export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || "Sri Alakananda Townships";
export const TAGLINE = process.env.NEXT_PUBLIC_TAGLINE || "Building Tomorrow, Together";

/* ---------- Contact (the "N" and "P" of NAP) ---------- */
export const PHONE = process.env.NEXT_PUBLIC_PHONE || "+91 7997741233";
export const PHONE_TEL = process.env.NEXT_PUBLIC_PHONE_TEL || "+917997741233";
export const PHONE_DISPLAY = process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+91 79977 41233";
export const EMAIL = process.env.NEXT_PUBLIC_EMAIL || "srialakanandatpl@gmail.com";
export const WHATSAPP_URL = process.env.NEXT_PUBLIC_WHATSAPP_URL || "https://wa.me/917997741233";

/* ---------- Office Address & Maps ---------- */
export const OFFICE_ADDRESS = process.env.NEXT_PUBLIC_OFFICE_ADDRESS || "Sri Alakananda Township Pvt Ltd, Dondaparthy, Visakhapatnam, Andhra Pradesh 530035";
export const MAP_EMBED_URL = process.env.NEXT_PUBLIC_MAP_EMBED_URL || "https://maps.google.com/maps?q=Sri%20Alakananda%20Township%20Pvt%20Ltd%2C%20Visakhapatnam&t=&z=15&ie=UTF8&iwloc=&output=embed";
export const MAP_DIRECTIONS_URL = process.env.NEXT_PUBLIC_MAP_DIRECTIONS_URL || "https://maps.app.goo.gl/41M8DE5jmK1rYfAc9";

/* ---------- Conversion targets ----------
   "Book a Site Visit" is the site's primary call to action and it
   resolves to ONE place from every header, hero, card and footer:
   the site-visit form on the Contact page. Declared here so the
   day it becomes its own route or a booking widget, one edit moves
   every button on the site.

   There is deliberately no backend. The form composes a WhatsApp
   message with a mailto fallback — the behaviour the site already
   had — so a visitor always completes a real action. */
export const SITE_VISIT_PATH = "/contact#site-visit";

/**
 * WhatsApp with the message already written. `subject` is the
 * project name where the context has one, so the enquiry that
 * lands with the sales team says which layout it is about.
 */
export const siteVisitWhatsappUrl = (subject?: string | null): string =>
    `${WHATSAPP_URL}?text=${encodeURIComponent(
        subject
            ? `Hello Sri Alakananda Townships, I would like to book a site visit for ${subject}.`
            : "Hello Sri Alakananda Townships, I would like to book a site visit."
    )}`;

/* ---------- Address (the "A" of NAP) ----------
   ⚠ NEEDS VERIFICATION — srialakanandatownship.in publishes only
   "Visakhapatnam" as its location, together with the phone number
   and email. No street address appears anywhere on the official
   site, including its Contact page. The street line below predates
   this work and is reproduced here because structured data must
   match what the pages visibly say; it is NOT independently
   verified. Confirm against the Google Business Profile, then
   either keep it or cut back to locality + region. Changing it
   here changes the footer, the Contact page and every JSON-LD
   block at once. */
export const ADDRESS = {
    street: "Dondaparthy",
    locality: "Visakhapatnam",
    region: "Andhra Pradesh",
    postalCode: "530035",
    country: "IN",
    verified: false,
};

/** One-line address used in visible copy. */
export const ADDRESS_LINE = [
    ADDRESS.street,
    ADDRESS.locality,
    ADDRESS.region,
    ADDRESS.postalCode ? `- ${ADDRESS.postalCode}` : null,
]
    .filter(Boolean)
    .join(", ");

/* ---------- Districts the company actually develops in ----------
   Source: the official site's own project pages. Not a keyword
   list — every district here has at least one published layout. */
export const AREAS_SERVED = ["Visakhapatnam", "Vizianagaram", "Anakapalli"];

/* ---------- Social profiles ----------
   ⚠ NEEDS VERIFICATION — the official website links to none of
   these; they were already present in this project's footer. They
   all resolve, and the YouTube handle matches the company name.
   They feed schema.org `sameAs`, which search engines use to
   reconcile the business entity, so a wrong profile here is worse
   than no profile. Confirm ownership before relying on them. */
export const SOCIAL_URLS = {
    instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || "https://www.instagram.com/srialakananda_townshipspvt_ltd/",
    facebook: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || "https://www.facebook.com/p/SRI-Alakananda-Township-Pvtlimiteds-100083059434618/",
    youtube: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || "https://www.youtube.com/@srialakanandatownship",
    linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "https://www.linkedin.com/in/alakananda-sites-7b450912a/",
};

export const SOCIAL_PROFILES = [
    SOCIAL_URLS.instagram,
    SOCIAL_URLS.facebook,
    SOCIAL_URLS.youtube,
    SOCIAL_URLS.linkedin,
].filter(Boolean);

/* ---------- Social image URLs must be absolute ----------
   og:image and twitter:image are read by crawlers that have no page
   context to resolve a relative path against — a "/images/x.png"
   silently yields no preview at all on WhatsApp and Facebook.

   Everything worked while every image was a full CDN URL. The moment
   the client's photography lands in public/images (which is the next
   phase) every project would have shipped a relative path and every
   share would have lost its card, with nothing failing loudly enough
   to notice. So both <Seo> and the head prerenderer run image URLs
   through this. */
export const absoluteImage = (url?: string | null): string | null =>
    !url ? null : /^https?:\/\//i.test(url) ? url : absoluteUrl(url);

/* ---------- Default sharing image ----------
   Used when a page has no image of its own — which, until real project
   photography arrives, is every page.

   It is a branded typographic card, not a photograph. The previous
   fallback was the home hero, so every share of this site previewed as
   a stock photograph of another developer's apartment towers. See the
   note on media.social.card. */
export const DEFAULT_OG_IMAGE = absoluteUrl(media.social.card.src);

export const DEFAULT_OG_IMAGE_ALT = media.social.card.alt;

/* ---------- Stable JSON-LD node ids ----------
   Giving the organisation and the website fixed @ids lets every
   other node on every page point at the same two entities instead
   of re-declaring them, which is what makes the graph resolvable. */
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/* ---------- Organisation ----------
   Typed RealEstateAgent: a subtype of LocalBusiness, and the
   accurate one for a developer that sells plots and houses
   directly. No aggregateRating, no review, no priceRange, no geo —
   none of those are published, and inventing them is exactly the
   structured-data spam the guidelines warn about. */
export const organizationLd = (): JsonLdNode => ({
    "@type": "RealEstateAgent",
    "@id": ORG_ID,
    name: LEGAL_NAME,
    alternateName: SITE_NAME,
    slogan: TAGLINE,
    url: `${SITE_URL}/`,
    /* The official registered logo — same file src/components/Logo.tsx
       renders in the header and footer. Added 7 Sep 2026 when real
       artwork first existed; previously there was nothing to point
       this at, so the field was omitted rather than left pointing at
       a placeholder. */
    logo: absoluteImage("/images/sri-alakananda-townships-logo.png"),
    telephone: PHONE_TEL,
    email: EMAIL,
    address: {
        "@type": "PostalAddress",
        ...(ADDRESS.street ? { streetAddress: ADDRESS.street } : {}),
        addressLocality: ADDRESS.locality,
        addressRegion: ADDRESS.region,
        ...(ADDRESS.postalCode ? { postalCode: ADDRESS.postalCode } : {}),
        addressCountry: ADDRESS.country,
    },
    areaServed: AREAS_SERVED.map((name) => ({
        "@type": "AdministrativeArea",
        name,
    })),
    sameAs: SOCIAL_PROFILES,
});

/* ---------- Website ----------
   No SearchAction: the site has no site-wide search results URL to
   point one at. Declaring one that does not resolve is a common
   way to earn a structured-data error for no benefit. */
export const websiteLd = (): JsonLdNode => ({
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
});

/* ---------- Breadcrumbs ----------
   @param trail  the crumbs, root first */
export const breadcrumbLd = (trail: Crumb[]): JsonLdNode => ({
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        ...(crumb.path ? { item: absoluteUrl(crumb.path) } : {}),
    })),
});

/* ---------- FAQ ----------
   Only ever built from the same question/answer pairs the page
   renders visibly. */
export const faqLd = (entries: FaqEntry[]): JsonLdNode => ({
    "@type": "FAQPage",
    mainEntity: entries.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
    })),
});

/* ---------- Page node ----------
   Ties a page to the website and the organisation so the graph on
   every page resolves to the same two root entities. */
interface WebPageInput {
    path: string;
    title: string;
    description: string;
    breadcrumb?: JsonLdNode | null;
}

export const webPageLd = ({ path, title, description, breadcrumb }: WebPageInput): JsonLdNode => ({
    "@type": "WebPage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: title,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-IN",
    ...(breadcrumb ? { breadcrumb } : {}),
});

/** Wrap nodes into one @graph document — one script tag per page. */
export const graph = (...nodes: (JsonLdNode | null | undefined)[]): JsonLdNode => ({
    "@context": "https://schema.org",
    "@graph": nodes.filter(Boolean),
});

/* ---------- Blog post (BlogPosting) ----------
   Unlike the rest of this file, a blog post's content comes from the
   admin-managed `blogs` table at runtime, not from a verified static
   data file — so this builder trusts whatever the admin actually
   entered in the SEO/AEO/GEO studio (backend/server.js already
   strips unsafe URLs and clamps enum fields before it is stored) and
   emits nothing beyond it. No rating, price, review or award is ever
   attached here, matching item #10/#25 of the CMS brief: structured
   data must describe only what the page genuinely shows.
   @param blog  the post as the API returns it
   @param seo   parsed seoData for the post, or null */
export const blogPostingLd = (blog: Blog, seo?: Partial<BlogSeo> | null): JsonLdNode => {
    const path = `/blog/${blog.permalink}`;
    const author = seo?.author;
    return {
        "@type": "BlogPosting",
        "@id": `${absoluteUrl(path)}#blogposting`,
        headline: blog.title,
        description: blog.metaDescription || undefined,
        image: blog.image ? [absoluteImage(blog.image)] : undefined,
        url: absoluteUrl(path),
        datePublished: author?.publishedDate || blog.createdAt,
        dateModified: author?.updatedDate || blog.updatedAt || blog.createdAt,
        mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(path) },
        /* A named author is a real, admin-entered Person; with none
           entered, attribution falls back to the organisation itself
           rather than inventing a person. */
        author: author?.name
            ? { "@type": "Person", name: author.name, ...(author.role ? { jobTitle: author.role } : {}) }
            : { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        ...(author?.reviewerName
            ? { reviewedBy: { "@type": "Person", name: author.reviewerName, ...(author.reviewerRole ? { jobTitle: author.reviewerRole } : {}) } }
            : {}),
        ...(seo?.geo?.keyFacts?.length
            ? { additionalProperty: seo.geo.keyFacts
                .filter((f) => f.label && f.value)
                .map((f) => ({ "@type": "PropertyValue", name: f.label, value: f.value })) }
            : {}),
    };
};
