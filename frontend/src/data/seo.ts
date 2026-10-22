import {
    AREAS_SERVED,
    DEFAULT_OG_IMAGE,
    DEFAULT_OG_IMAGE_ALT,
    EMAIL,
    LEGAL_NAME,
    ORG_ID,
    PHONE,
    SITE_NAME,
    absoluteImage,
    absoluteUrl,
    breadcrumbLd,
    faqLd,
    graph,
    organizationLd,
    webPageLd,
    websiteLd,
} from "./site";
import { CITIES, PROJECTS, getProjectsByCategory } from "./projects";
import { getPublishedArticles } from "./articles";
import media, { youtubeThumbnail } from "./media";
import type { FaqEntry, Project } from "../types/project";
import type { JsonLdNode, RouteSeo } from "../types/seo";

/* ============================================================
   SEO REGISTRY — every indexable route's metadata, in one place.

   Why a data module rather than props scattered across pages:

     1. Nothing can end up with a duplicate <title>. There is one
        table, and a test at the bottom of the build asserts the
        titles and descriptions in it are unique.
     2. The page metadata (src/lib/metadata.ts), the sitemap
        (src/app/sitemap.ts), the redirects (next.config.ts) and
        scripts/seo-check.ts all import this file directly, so a
        new project added to projects.ts appears in the sitemap, in
        the server-rendered <head> and in the internal linking
        without anyone remembering to update several places.

   This file is pure data and pure functions — no JSX, no React —
   precisely so plain Node tooling can import it. Keep it that way.

   Every fact quoted in a description or an FAQ answer comes from
   src/data/projects.ts, which was itself verified field by field
   against the official site. Nothing here introduces a new claim.
   ============================================================ */

const PLOT_PROJECTS = PROJECTS.filter((p) => p.type === "Plots");
const HOUSE_PROJECTS = PROJECTS.filter((p) => p.type === "Ind. Houses");

/* Narrowest and widest plot size the published ranges actually
   contain, computed rather than asserted. */
const plotSizeBounds = () => {
    const numbers = PROJECTS.flatMap((p) =>
        (p.size ?? "").match(/\d+/g)?.map(Number) ?? []
    );
    return numbers.length
        ? { min: Math.min(...numbers), max: Math.max(...numbers) }
        : null;
};

const SIZE_BOUNDS = plotSizeBounds();

const districtList = AREAS_SERVED.join(", ").replace(/, ([^,]*)$/, " and $1");

/* Counted, not asserted — and read once so the copy below can agree
   with itself grammatically whether the answer is one or several. */
const PROPOSED_COUNT = getProjectsByCategory("upcoming").length;

/* The localities the company actually has a layout in, grouped by
   district and built from the project entries — so this sentence can
   never name somewhere there is no project, and never misses one that
   is added. */
const LOCALITY_SENTENCE = AREAS_SERVED.map((district) => {
    const localities = [
        ...new Set(
            PROJECTS.filter((p) => p.cityName === district).map((p) =>
                p.locality.split(",")[0].trim()
            )
        ),
    ];
    return `${district}: ${localities.join(", ")}`;
}).join(". ") + ".";

/* Hero images that are a single URL rather than a responsive srcSet.
   Only these can be preloaded: issuing <link rel=preload as=image> for
   one URL of a srcSet makes the browser fetch that file and then fetch
   whichever the srcSet actually selects — two downloads instead of one.
   The pages using responsive heroes (resale plots, videos, contact) are
   deliberately absent. Both come from src/data/media.ts. */
const PROJECTS_HERO_IMAGE = media.projects.hero.src;

/* A page with no hero photograph gets no preload and no page-specific
   og:image — it falls back to the branded social card rather than
   claiming a picture it does not show. Both of these are null until
   the client's layout aerials arrive. */
const HOME_HERO_IMAGE = media.home.hero.src;

/* ---------- Shared answer fragments ---------- */
const CONTACT_ANSWER =
    `Call ${PHONE}, message the same number on WhatsApp, or email ${EMAIL}. ` +
    `Every project page also has an enquiry form that reaches the sales team directly.`;

/* ============================================================
   STATIC ROUTES
   ============================================================ */
export const STATIC_ROUTES: RouteSeo[] = [
    {
        path: "/",
        /* Brand + product + state. It said "Real Estate Projects in
           Visakhapatnam" until 2026-09-09, which mapped the site's most
           authoritative page to one city and to "real estate projects"
           rather than to the thing the company actually sells. The
           product is residential plots and the market is Andhra
           Pradesh; the districts belong to the description and to the
           city-level pages, not to the home title. */
        title: "Sri Alakananda Townships | Residential Plots in Andhra Pradesh",
        /* Kept under ~160 characters: past that Google truncates, and a
           description that ends mid-clause converts worse than a shorter
           one that finishes its sentence. Enforced by seo-check.mjs. */
        description:
            `Residential plotted layouts across ${districtList} in Andhra Pradesh. ` +
            `${PROJECTS.length} developments, each published with its L.P. number and extent.`,
        breadcrumb: [{ name: "Home", path: "/" }],
        ...(HOME_HERO_IMAGE ? { heroImage: HOME_HERO_IMAGE, image: HOME_HERO_IMAGE } : {}),
        priority: "1.0",
        changefreq: "weekly",
        faqs: [
            {
                q: "Which areas does Sri Alakananda Townships develop in?",
                a:
                    `${districtList} districts in Andhra Pradesh. Current layouts include Alakananda Highway City at Tallapalem in Anakapalli, ` +
                    `Bhadradri Individual Houses at Chinnapuram Junction in Visakhapatnam, and AERO Connect near Bhogapuram in Vizianagaram.`,
            },
            {
                q: "What type of property does Sri Alakananda Townships offer?",
                a:
                    `Residential plots in approved layouts and one individual-house development (Bhadradri, ${HOUSE_PROJECTS[0]?.plots ?? "50 Houses"}). ` +
                    `There are currently ${PLOT_PROJECTS.length} plotted layouts.`,
            },
            {
                q: "Are the layouts approved?",
                a:
                    `Each layout page publishes its approving authority and layout permission number — VMRDA, VUDA or AP RERA — exactly as the company states it. ` +
                    `${PROPOSED_COUNT === 1 ? "One layout is" : `${PROPOSED_COUNT} layouts are`} at proposal stage with no L.P. number issued yet, and ${PROPOSED_COUNT === 1 ? "it is" : "they are"} labelled as proposed rather than approved.`,
            },
            {
                q: "How can I contact Sri Alakananda Townships?",
                a: CONTACT_ANSWER,
            },
        ],
    },
    {
        path: "/projects",
        /* The discovery page for the whole portfolio, so it carries the
           state rather than one district — the districts have their own
           filtered views and the projects have their own pages. */
        title: "Residential Plot Projects in Andhra Pradesh | Sri Alakananda",
        description:
            `All ${PROJECTS.length} Sri Alakananda Townships plotted developments across ${districtList}, ` +
            `each with its L.P. number, extent and plot count.`,
        breadcrumb: [
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
        ],
        ...(PROJECTS_HERO_IMAGE
            ? { heroImage: PROJECTS_HERO_IMAGE, image: PROJECTS_HERO_IMAGE }
            : {}),
        priority: "0.9",
        changefreq: "weekly",
        faqs: [
            {
                q: "How many projects does Sri Alakananda Townships have?",
                a:
                    `${PROJECTS.length} in total: ${getProjectsByCategory("ongoing").length} approved and selling, ` +
                    `${getProjectsByCategory("upcoming").length} at proposal stage, and ${getProjectsByCategory("completed").length} earlier VUDA-approved layouts.`,
            },
            {
                q: "What plot sizes are available?",
                a: SIZE_BOUNDS
                    ? `Published plot sizes run from ${SIZE_BOUNDS.min} to ${SIZE_BOUNDS.max} square yards depending on the layout. Each project page lists that layout's own range.`
                    : "Each project page lists that layout's published plot-size range.",
            },
            {
                q: "Which projects are approved and which are proposed?",
                a:
                    `Layouts that carry a layout permission (L.P.) number show it on the card and on the project page. ` +
                    `${PROPOSED_COUNT === 1 ? "The one proposed layout" : "Proposed layouts"} — ${getProjectsByCategory("upcoming")
                        .map((p) => p.name)
                        .join(" and ")} — ${PROPOSED_COUNT === 1 ? "has" : "have"} no L.P. number issued and ${PROPOSED_COUNT === 1 ? "is" : "are"} marked as proposed.`,
            },
            {
                q: "How can I enquire about a project?",
                a: CONTACT_ANSWER,
            },
        ],
    },
    {
        path: "/projects/independent-houses",
        title: "Individual Houses in Visakhapatnam | Sri Alakananda Townships",
        description:
            `Bhadradri Individual Houses — ${HOUSE_PROJECTS[0]?.extent ?? "4 Acres"}, ${HOUSE_PROJECTS[0]?.plots ?? "50 Houses"} on plots of ` +
            `${HOUSE_PROJECTS[0]?.size ?? "133 - 167 Sq. Yds"} at Chinnapuram Junction, Visakhapatnam. VMRDA and AP RERA approved.`,
        breadcrumb: [
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: "Individual Houses", path: "/projects/independent-houses" },
        ],
        heroImage: HOUSE_PROJECTS[0]?.image,
        image: HOUSE_PROJECTS[0]?.image,
        priority: "0.8",
        changefreq: "monthly",
    },
    /* The /projects/resale-plots route entry was removed on 2026-09-08
       when Resale Plots was taken off the site. Dropping it here is what
       takes the URL out of the sitemap; the path itself now 301s to
       /projects (see ALIAS_REDIRECTS in next.config.ts) so existing
       inbound links land somewhere real instead of on a 404. */
    {
        path: "/projects/videos",
        title: "Project Walkthrough Videos | Sri Alakananda Townships",
        description:
            "Walkthrough and drone footage of Sri Alakananda Townships layouts — " +
            "Sai Vijaya, Ramabhanam, Sri Sai Nivas and Sri Shanti Nivas.",
        breadcrumb: [
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: "Project Videos", path: "/projects/videos" },
        ],
        priority: "0.5",
        changefreq: "monthly",
    },
    {
        /* ------------------------------------------------------------
           ABOUT — the company, not a project.

           A real route as of 2026-09-08. It was a home-page anchor
           (/#about) until then, which meant the one page whose subject
           is the business had no URL of its own to rank, no title, no
           description and nothing for anyone to link to from outside.
           ------------------------------------------------------------ */
        path: "/about",
        title: "About Sri Alakananda Townships | Residential Plot Development",
        description:
            "Sri Alakananda Townships Pvt. Ltd. is a residential plot development " +
            `company with plotted layouts across ${districtList}, Andhra Pradesh.`,
        breadcrumb: [
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
        ],
        priority: "0.8",
        changefreq: "monthly",
    },
    /* ------------------------------------------------------------
       LOCATION HUBS — the pages that own the geographic intent.

       /projects?city=… canonicalises to /projects on purpose, which
       left nothing owning "residential plots in Vizianagaram" as a
       page. These four do. Every figure quoted below is counted off
       src/data/projects.ts; none of them describes the district
       itself, because the site has no verified source for that.
       ------------------------------------------------------------ */
    {
        path: "/locations/andhra-pradesh",
        title: "Residential Plots in Andhra Pradesh | Sri Alakananda",
        description:
            `Sri Alakananda Townships residential plotted layouts in Andhra Pradesh — ` +
            `${PROJECTS.length} developments across ${districtList}.`,
        breadcrumb: [
            { name: "Home", path: "/" },
            { name: "Locations", path: "/locations" },
            { name: "Andhra Pradesh", path: "/locations/andhra-pradesh" },
        ],
        priority: "0.8",
        changefreq: "monthly",
    },
    ...CITIES.map((city): RouteSeo => {
        const inCity = PROJECTS.filter((p) => p.city === city.slug);
        const localities = [
            ...new Set(
                inCity.flatMap((p) => p.locality.split(",").map((s) => s.trim()))
            ),
        ];
        return {
            path: `/locations/${city.slug}`,
            title: `Residential Plots in ${city.name} | Sri Alakananda Townships`,
            /* Named localities rather than adjectives — the one thing
               that genuinely differentiates one district page from
               another, and it is read off the project entries. */
            description:
                `${inCity.length} Sri Alakananda Townships ${inCity.length === 1 ? "development" : "developments"} in ${city.name} district — ` +
                `${localities.slice(0, 3).join(", ")}. Layout permission and extent published.`,
            breadcrumb: [
                { name: "Home", path: "/" },
                { name: "Locations", path: "/locations" },
                { name: city.name, path: `/locations/${city.slug}` },
            ],
            priority: "0.8",
            changefreq: "monthly",
        };
    }),
    {
        /* ------------------------------------------------------------
           LOCATIONS — geography as a way in.

           A real route rather than the home-page anchor the header used
           to point at. Two reasons it earns one: "plots in Vizianagaram"
           is how people actually search, and a district card now has
           somewhere to send them (/projects?city=…) instead of dumping
           them on the unfiltered list.

           Every figure on it is counted off the project data, so the
           page cannot describe coverage the company does not have.
           ------------------------------------------------------------ */
        path: "/locations",
        title: "Project Locations | Visakhapatnam, Vizianagaram, Anakapalli",
        description:
            `Where Sri Alakananda Townships builds — plotted developments across ${districtList}. ` +
            `Browse every layout by district.`,
        breadcrumb: [
            { name: "Home", path: "/" },
            { name: "Locations", path: "/locations" },
        ],
        priority: "0.8",
        changefreq: "monthly",
        faqs: [
            {
                q: "Which districts does Sri Alakananda Townships build in?",
                a: `${districtList} in Andhra Pradesh. Each district page section lists the localities with a layout in them and links to those projects.`,
            },
            {
                q: "Which localities have Sri Alakananda Townships layouts?",
                a: LOCALITY_SENTENCE,
            },
            {
                q: "Can I visit a project in any of these locations?",
                a:
                    "Yes. Site visits are arranged on request for any layout in any of the three districts, and they are free and guided. " +
                    "Mention the project or the district when you call, message on WhatsApp or send the enquiry form.",
            },
            {
                q: "How do I find the projects in one district?",
                a: "Choose a district on this page, or use the location filter on the projects page — it narrows the list to that district and the link can be shared.",
            },
        ],
    },
    {
        /* ------------------------------------------------------------
           PROPERTY GUIDE — the educational route.

           Plot buying is the largest purchase most of these visitors
           will make and the one they have least practice at. This is
           general, checkable guidance on how the process works: what a
           layout permission is, what to look at on site, what to read
           before paying.

           It says nothing about any Sri Alakananda project, makes no
           claim about any layout, and states plainly that it is not
           legal advice. That is what keeps it useful rather than a
           thinly-disguised sales page.
           ------------------------------------------------------------ */
        path: "/property-guide",
        title: "Property Guide | Buying a Residential Plot in Andhra Pradesh",
        description:
            "A practical guide to buying a residential plot — how to read a layout approval, what to check on a site visit, and the documents to review before you pay.",
        breadcrumb: [
            { name: "Home", path: "/" },
            { name: "Property Guide", path: "/property-guide" },
        ],
        priority: "0.6",
        changefreq: "yearly",
        faqs: [
            {
                q: "What is a layout permission (L.P.) number?",
                a:
                    "It is the reference the planning authority issues when it sanctions a layout — the approval that says the land has been laid out as plots with roads, drainage and open space to the authority's requirements. " +
                    "It is not a RERA registration number, and one does not imply the other. Ask to see the sanctioned copy, and check that the number on it matches the number you were quoted.",
            },
            {
                q: "What should I check before buying a residential plot?",
                a:
                    "The layout approval and its number; the title and the chain of ownership; the survey numbers and the land schedule; that the plot you are shown on the ground is the plot on the sanctioned plan; " +
                    "any encumbrance on the land; and what infrastructure is actually built versus planned. Have your own advocate review the documents rather than relying on any seller's summary.",
            },
            {
                q: "What should I look at during a site visit?",
                a:
                    "Whether the roads, drainage and boundaries described are physically there; where the plot sits relative to the approach road, the open space and the corner; the approach in bad weather; " +
                    "and what surrounds the layout. Ask which plot numbers are being offered and walk to them.",
            },
            {
                q: "Which documents should I review before paying?",
                a:
                    "The sanctioned layout plan, the title deed and prior documents, the encumbrance certificate, the land schedule with survey numbers, and any approval or permission referenced in the sale material. " +
                    "This is general information, not legal advice — a property advocate should read them for you.",
            },
        ],
    },
    {
        path: "/contact",
        title: "Contact Sri Alakananda Townships | Visakhapatnam",
        description:
            `Plot availability, site visits and project enquiries across ${districtList}. ` +
            `Call ${PHONE} or email ${EMAIL}.`,
        breadcrumb: [
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
        ],
        priority: "0.6",
        changefreq: "yearly",
        faqs: [
            {
                q: "How can I contact Sri Alakananda Townships?",
                a: CONTACT_ANSWER,
            },
            {
                q: "Where is Sri Alakananda Townships located?",
                a: `The office is in Visakhapatnam, Andhra Pradesh. Layouts are spread across ${districtList} districts.`,
            },
            {
                q: "Can I arrange a site visit?",
                a:
                    "Yes. Site visits are arranged on request for any layout — mention the project you are interested in when you call, " +
                    "message on WhatsApp or send the enquiry form.",
            },
        ],
    },
];

/* ============================================================
   PROJECT ROUTES — metadata derived from the verified data
   ============================================================ */

/** Human-readable approval sentence for one project. */
const approvalSentence = (project: Project): string => {
    const proposed = /PROPOS/i.test(project.approval ?? "");
    if (proposed) {
        return (
            `${project.name} is at proposal stage. The approving authority is shown as ` +
            `${(project.approval ?? "").replace(/\s*PROPOSED\s*/i, "").trim() || "VMRDA"} (proposed) and no layout permission number has been issued yet.`
        );
    }

    /* A layout can publish a layout-permission number without the
       source naming an approving authority — Sri Lakshmi Narasimha
       Nagar is the case: the client supplied L.P. No. 2/2026 and the
       GVMC jurisdiction, but naming an authority as the approver would
       be our inference, not their statement. So the answer states the
       number that exists and nothing beyond it. */
    if (!project.approval) {
        return (
            `${project.name} is published under ${project.lpNo.replace(/^L\.P\.No\./, "L.P. No. ")}` +
            /* Not lower-cased: GVMC, VMRDA and VUDA are acronyms and
               "gvmc limits" reads as a typo in a search result. */
            `${project.jurisdiction ? `, within ${project.jurisdiction}` : ""}. ` +
            `Ask to see the sanctioned layout copy on your site visit and have it verified independently.`
        );
    }
    /* `approval` is stored upper-case for the card badge ("VMRDA & AP
       RERA APPROVED"); only the trailing verb is lower-cased so the
       authority acronyms stay readable in a sentence. */
    const authority = project.approval.replace(/\bAPPROVED\b/i, "approved");
    return `Yes. ${project.name} is ${authority}, under ${project.lpNo.replace(/^L\.P\.No\./, "L.P. No. ")}.`;
};

/**
 * The FAQs a project page shows — and therefore the exact strings its
 * FAQPage markup carries.
 *
 * A project may supply its own `faqs` array, which is used verbatim.
 * That is for a layout with enough confirmed data to answer a buyer
 * directly, and for questions the generic set cannot answer honestly:
 * Sri Lakshmi Narasimha Nagar has no single plot size, so the derived
 * "plots range from X to Y" answer would be wrong for it.
 *
 * Everything else falls through to the derived set below, built from
 * that project's own verified fields.
 */
export const projectFaqs = (project: Project): FaqEntry[] => {
    if (project.faqs?.length) return project.faqs;

    const unitWord = project.type === "Ind. Houses" ? "houses" : "plots";

    return [
        {
            q: `Where is ${project.name} located?`,
            a: `${project.name} is at ${project.siteAddress}.`,
        },
        {
            q: `What is the total extent of ${project.name}?`,
            a: project.plots
                ? `${project.extent}, ${project.category === "upcoming" ? "planned" : "developed"} as ${project.plots.toLowerCase()}.`
                : `${project.extent}. The number of ${unitWord} is not published for this layout.`,
        },
        project.size
            ? {
                  q: `What ${unitWord === "houses" ? "plot" : "plot"} sizes are available at ${project.name}?`,
                  a: `Plots range from ${project.size.replace(/\s*-\s*/, " to ").replace("Sq. Yds", "square yards")}.`,
              }
            : null,
        {
            q: `Is ${project.name} approved?`,
            a: approvalSentence(project),
        },
        {
            q: `How can I enquire about ${project.name}?`,
            a: CONTACT_ANSWER,
        },
    ].filter((entry): entry is FaqEntry => entry !== null);
};

/** Full SEO payload for one project detail page. */
export const projectSeo = (project: Project): RouteSeo => {
    const scale = [project.extent, project.plots, project.size]
        .filter(Boolean)
        .join(", ");

    /* Title: name + the first locality token, but only where the name
       does not already carry it and the result still fits inside the
       ~62 characters a search result actually shows. Otherwise the
       brand suffix alone — a truncated title helps nobody. */
    const BRAND = " | Sri Alakananda Townships";
    const primaryLocality = project.locality.split(",")[0].trim();
    const withLocality = `${project.name}, ${primaryLocality}${BRAND}`;
    const derivedTitle =
        project.name.toLowerCase().includes(primaryLocality.toLowerCase()) ||
        withLocality.length > 62
            ? `${project.name}${BRAND}`
            : withLocality;

    const derivedDescription =
        `${project.name} — ${scale} at ${project.address}. ${project.lpNo}.`;

    /* A project may hand-write its metadata. The generated pair is
       correct and unique for every layout, but it is assembled from
       fields rather than written for a person scanning a results page,
       and for the flagship layout that difference is worth the override.
       Only these two strings can be overridden — canonical, breadcrumb,
       OG, Twitter and JSON-LD are still built here, so an override can
       never put the page out of step with its own structured data.
       The uniqueness assertions in scripts/seo-check.mjs cover both
       paths equally. */
    return {
        path: project.path,
        title: project.seo?.title ?? derivedTitle,
        description: project.seo?.description ?? derivedDescription,
        /* Only claim an image — and only describe one — when the project
           HAS one. A layout whose photography has not been supplied falls
           back to the site-wide default in <Seo>, and that default gets
           its own honest alt text. Passing the project's alt through
           unconditionally captioned a photograph of a highway as this
           layout in every WhatsApp and LinkedIn preview. */
        ...(project.image
            ? {
                  image: project.image,
                  heroImage: project.image,
                  imageAlt: `${project.name} — ${project.type === "Ind. Houses" ? "individual houses" : "residential plots"} at ${project.address}`,
              }
            : {}),
        breadcrumb: [
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            /* The district level now points at that district's own hub
               rather than back at /projects. It pointed at /projects
               because no city page existed; one does now, so the trail
               Home › Projects › Vizianagaram › Ramabhanam finally has a
               real page at every step. */
            { name: project.cityName, path: `/locations/${project.city}` },
            { name: project.name, path: project.path },
        ],
        priority: "0.8",
        changefreq: "monthly",
        faqs: projectFaqs(project),
    };
};

export const PROJECT_ROUTES = PROJECTS.map(projectSeo);

export const ARTICLE_ROUTES: RouteSeo[] = getPublishedArticles().map((article): RouteSeo => {
    const articlePath = article.canonical || `/property-guide/${article.slug}`;
    return {
        path: articlePath,
        title: article.seoTitle || `${article.title} | Property Guide`,
        description: article.metaDescription || article.excerpt,
        breadcrumb: [
            { name: "Home", path: "/" },
            { name: "Property Guide", path: "/property-guide" },
            { name: article.title, path: articlePath },
        ],
        ...(article.heroImage ? { heroImage: article.heroImage, image: article.heroImage } : {}),
        priority: "0.7",
        changefreq: "monthly",
        article,
    };
});

/* Every canonical, indexable URL on the site. The sitemap and the
   prerenderer both read this — nothing else enumerates routes. */
export const INDEXABLE_ROUTES: RouteSeo[] = [
    ...STATIC_ROUTES,
    ...ARTICLE_ROUTES,
    ...PROJECT_ROUTES,
];

const ROUTE_INDEX = new Map(INDEXABLE_ROUTES.map((r) => [r.path, r]));

/** Metadata for a path, or null for a route that should not be indexed. */
export const getRouteSeo = (path: string): RouteSeo | null => ROUTE_INDEX.get(path) ?? null;

/** Metadata for a path that is KNOWN to be registered — a page's own
 *  route. Throws at build time rather than rendering a page whose
 *  breadcrumb or FAQ silently comes back empty. */
export const routeSeoFor = (path: string): RouteSeo => {
    const route = getRouteSeo(path);
    if (!route) throw new Error(`"${path}" is not in INDEXABLE_ROUTES (src/data/seo.ts)`);
    return route;
};

/* ============================================================
   JSON-LD per route
   ============================================================ */

/** The organisation + website nodes every page carries. */
export const rootNodes = (): JsonLdNode[] => [organizationLd(), websiteLd()];

/**
 * Build the complete @graph for a route.
 * @param route  an entry from INDEXABLE_ROUTES
 * @param extra  page-specific nodes (RealEstateListing, VideoObject…)
 */
export const routeGraph = (route: RouteSeo, ...extra: (JsonLdNode | null)[]): JsonLdNode => {
    const crumbs = route.breadcrumb ? breadcrumbLd(route.breadcrumb) : null;

    return graph(
        ...rootNodes(),
        webPageLd({
            path: route.path,
            title: route.title,
            description: route.description,
            breadcrumb: crumbs ? { "@id": `${absoluteUrl(route.path)}#breadcrumb` } : null,
        }),
        crumbs ? { ...crumbs, "@id": `${absoluteUrl(route.path)}#breadcrumb` } : null,
        route.faqs?.length ? faqLd(route.faqs) : null,
        ...extra
    );
};

/** Listing node for a project page — only fields the site publishes. */
export const projectListingLd = (project: Project): JsonLdNode => ({
    "@type": "Residence",
    "@id": `${absoluteUrl(project.path)}#residence`,
    name: project.name,
    description: project.overview?.[0],
    url: absoluteUrl(project.path),
    /* Omitted rather than emitted empty: a layout whose photography has
       not been supplied yet has no images, and `image: []` is a broken
       property, not an honest one. */
    ...(project.gallery.length ? { image: project.gallery } : {}),
    address: {
        "@type": "PostalAddress",
        addressLocality: project.locality,
        /* Mandal and district, where the project publishes them. Both
           are visible on the page, in the site-address block and in the
           land schedule. */
        ...(project.mandal || project.district
            ? { addressSubLocality: [project.mandal, project.district].filter(Boolean).join(", ") }
            : {}),
        addressRegion: "Andhra Pradesh",
        addressCountry: "IN",
    },
    ...(project.extent ? { additionalProperty: [
        { "@type": "PropertyValue", name: "Total Extent", value: project.extent },
        ...(project.plots
            ? [{ "@type": "PropertyValue", name: project.type === "Ind. Houses" ? "Total Houses" : "Total Plots", value: project.plots }]
            : []),
        ...(project.size ? [{ "@type": "PropertyValue", name: "Plot Size", value: project.size }] : []),
        { "@type": "PropertyValue", name: "Layout Permission", value: project.lpNo },
        /* Jurisdiction is NOT an approval and is not labelled as one —
           it says which authority the land falls under, which is exactly
           what the page's documentation section says in words. */
        ...(project.jurisdiction
            ? [{ "@type": "PropertyValue", name: "Jurisdiction", value: project.jurisdiction }]
            : []),
        { "@type": "PropertyValue", name: "Status", value: project.badge },
    ] } : {}),
});

/** VideoObject for a project that publishes a walkthrough. */
export const projectVideoLd = (project: Project): JsonLdNode | null => {
    if (!project.youtubeId) return null;
    return {
        "@type": "VideoObject",
        name: `${project.name} layout walkthrough`,
        description: `Walkthrough footage of ${project.name} at ${project.address}.`,
        thumbnailUrl: youtubeThumbnail(project.youtubeId),
        embedUrl: `https://www.youtube.com/embed/${project.youtubeId}`,
        contentUrl: `https://www.youtube.com/watch?v=${project.youtubeId}`,
    };
};

export { DEFAULT_OG_IMAGE, DEFAULT_OG_IMAGE_ALT, SITE_NAME, ORG_ID };

/* ============================================================
   ONE GRAPH PER PATH

   Both the React pages and scripts/prerender-head.mjs call this,
   so the JSON-LD a non-JS crawler reads in the static HTML is
   byte-identical to the JSON-LD React renders once it mounts.
   Split the two and they drift the first time anyone edits one.
   ============================================================ */

/** Page-specific nodes that sit alongside the shared root nodes. */
const extraNodesForPath = (path: string): (JsonLdNode | null)[] => {
    const project = PROJECTS.find((p) => p.path === path);
    if (project) {
        return [projectListingLd(project), projectVideoLd(project)];
    }

    const articleRoute = ARTICLE_ROUTES.find((r) => r.path === path);
    if (articleRoute?.article) {
        const a = articleRoute.article;
        return [
            {
                "@type": "Article",
                "@id": `${absoluteUrl(path)}#article`,
                headline: a.title,
                description: a.metaDescription || a.excerpt,
                datePublished: a.publishedAt,
                ...(a.updatedAt ? { dateModified: a.updatedAt } : {}),
                mainEntityOfPage: {
                    "@type": "WebPage",
                    "@id": absoluteUrl(path),
                },
                author: {
                    "@type": "Organization",
                    "@id": ORG_ID,
                    name: LEGAL_NAME,
                },
                publisher: {
                    "@id": ORG_ID,
                },
                ...(a.heroImage ? { image: absoluteImage(a.heroImage) } : {}),
            },
        ];
    }


    if (path === "/projects") {
        return [
            {
                "@type": "ItemList",
                name: "Sri Alakananda Townships projects",
                numberOfItems: PROJECTS.length,
                itemListElement: PROJECTS.map((p, index) => ({
                    "@type": "ListItem",
                    position: index + 1,
                    name: p.name,
                    url: absoluteUrl(p.path),
                })),
            },
        ];
    }

    /* A district hub lists that district's developments. ItemList is
       what the page visibly is — a list of projects with links — so
       the structured data describes the content rather than dressing
       the page up as something it is not. The state hub gets no
       ItemList: it lists districts, not projects. */
    const cityMatch = /^\/locations\/([a-z-]+)$/.exec(path);
    if (cityMatch) {
        const city = CITIES.find((c) => c.slug === cityMatch[1]);
        if (!city) return [];
        const inCity = PROJECTS.filter((p) => p.city === city.slug);
        return [
            {
                "@type": "ItemList",
                name: `Sri Alakananda Townships developments in ${city.name}`,
                numberOfItems: inCity.length,
                itemListElement: inCity.map((p, index) => ({
                    "@type": "ListItem",
                    position: index + 1,
                    name: p.name,
                    url: absoluteUrl(p.path),
                })),
            },
        ];
    }

    if (path === "/projects/independent-houses") {
        const house = PROJECTS.find((p) => p.type === "Ind. Houses");
        return house ? [projectListingLd(house)] : [];
    }

    if (path === "/projects/videos") {
        return PROJECTS.filter((p) => p.youtubeId).map(projectVideoLd);
    }

    if (path === "/contact") {
        return [
            {
                "@type": "ContactPage",
                "@id": `${absoluteUrl("/contact")}#contactpage`,
                mainEntity: { "@id": ORG_ID },
            },
        ];
    }

    return [];
};

/** Complete JSON-LD document for any indexable path. */
export const fullGraphForPath = (path: string): JsonLdNode | null => {
    const route = getRouteSeo(path);
    if (!route) return null;

    /* The Ind. Houses page shows the Bhadradri FAQs; its route entry
       carries no FAQ list of its own so the two cannot disagree. */
    const house = PROJECTS.find((p) => p.type === "Ind. Houses");
    const faqs =
        route.faqs ??
        (path === "/projects/independent-houses" && house ? projectFaqs(house) : null);

    return routeGraph({ ...route, faqs }, ...extraNodesForPath(path));
};

/** The FAQ list a path renders visibly (and therefore marks up). */
export const faqsForPath = (path: string): FaqEntry[] | null => {
    const route = getRouteSeo(path);
    if (route?.faqs) return route.faqs;
    const house = PROJECTS.find((p) => p.type === "Ind. Houses");
    if (path === "/projects/independent-houses" && house) {
        return projectFaqs(house);
    }
    return null;
};
