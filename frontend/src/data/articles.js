import { LEGAL_NAME, ORG_ID } from "./site.js";

/* ============================================================
   ARTICLE SYSTEM ARCHITECTURE — Data Source of Truth

   Centralized article data model for Property Guides, educational
   real-estate content, location-linked articles, and future
   admin/API-managed publications.

   TAXONOMY & CATEGORIES
   ----------------------
   - Buying Guide
   - Plot Selection
   - Documents & Approvals
   - Site Visit
   - Locations
   - Property Basics

   STATUS & INDEXING RULES
   -----------------------
   - `published`: Visible in public index, sitemap.xml, indexable routes,
      prerendered HTML, and internal linking.
   - `draft`: Internal/preview state only. NEVER in sitemap, NEVER in
     indexable routes. Direct URL access returns NotFound (404).

   AUTHOR & PUBLISHER
   ------------------
   Represented accurately using the existing Organization entity.
   No fake individual authors are created.
   ============================================================ */

export const ARTICLE_CATEGORIES = [
    "Buying Guide",
    "Plot Selection",
    "Documents & Approvals",
    "Site Visit",
    "Locations",
    "Property Basics",
];

export const AUTHOR_ORGANIZATION = {
    name: LEGAL_NAME,
    type: "Organization",
    id: ORG_ID,
};

/**
 * Article Registry — Single Source of Truth
 *
 * Current state: 6 published articles, 1 draft test fixture.
 */
export const ARTICLES = [
    {
        slug: "how-to-choose-the-right-residential-plot",
        title: "How to Choose the Right Residential Plot",
        excerpt: "Key factors to evaluate when selecting a residential plot — from layout position, road width, and ground orientation to long-term accessibility.",
        category: "Plot Selection",
        author: AUTHOR_ORGANIZATION,
        publishedAt: "2026-09-01",
        updatedAt: "2026-09-08",
        status: "published",
        featured: true,
        heroImage: null,
        seoTitle: "How to Choose the Right Residential Plot | Buyer Guide",
        metaDescription: "Learn key factors for choosing a residential plot — from orientation and road width to layout position and approach accessibility.",
        canonical: "/property-guide/how-to-choose-the-right-residential-plot",
        readingTime: "5 min read",
        tags: ["Plot Selection", "Buying Guide", "Layout Position", "Facing"],
        relatedProjects: ["aero-connect", "bhadradri-ind-house"],
        relatedLocations: ["andhra-pradesh", "visakhapatnam"],
        relatedArticles: [
            "documents-to-check-before-buying-a-residential-plot",
            "how-to-compare-residential-plots-before-buying",
        ],
        content: [
            {
                type: "paragraph",
                text: "Choosing a residential plot involves evaluating how location, orientation, and layout design support your intended use — whether you plan to build a home immediately or hold the land for future development.",
            },
            {
                type: "heading",
                text: "1. Define Your Intended Use and Timeline",
            },
            {
                type: "paragraph",
                text: "Plots intended for immediate construction require immediate access to ground infrastructure such as paved approach roads, electricity lines, and water supply. Land intended for medium-term holding can be evaluated more on surrounding planned infrastructure and regional corridor growth.",
            },
            {
                type: "heading",
                text: "2. Position Within the Sanctioned Layout",
            },
            {
                type: "paragraph",
                text: "A plot's location within a master layout determines privacy, traffic flow, and natural light. Corner plots offer dual-road frontage but may have building setback requirements on two sides. Park-facing plots provide open space in front but may experience higher footfall.",
            },
            {
                type: "heading",
                text: "3. Approach Roads and Internal Road Widths",
            },
            {
                type: "paragraph",
                text: "Inspect both internal layout roads and primary approach roads leading from main highways. Internal 40-foot main roads provide easier vehicular turning and utility placement than narrower lanes. Ensure the approach road remains accessible during monsoon seasons.",
            },
            {
                type: "heading",
                text: "4. Plot Orientation and Ground Facing",
            },
            {
                type: "paragraph",
                text: "In many regional preferences, East and North-facing plots are highly sought after. Check orientation on site using a compass rather than relying solely on promotional sketches, and confirm how natural light will enter your future home.",
            },
            {
                type: "callout",
                text: "Always verify transaction-specific requirements, survey boundaries, and approved plans with a qualified advocate or local planning authority before paying a booking deposit.",
            },
        ],
    },
    {
        slug: "documents-to-check-before-buying-a-residential-plot",
        title: "Documents to Check Before Buying a Residential Plot",
        excerpt: "A procedural guide to reviewing title deeds, layout permission (L.P.) numbers, encumbrance certificates, and land schedules before paying.",
        category: "Documents & Approvals",
        author: AUTHOR_ORGANIZATION,
        publishedAt: "2026-09-02",
        updatedAt: "2026-09-08",
        status: "published",
        featured: false,
        heroImage: null,
        seoTitle: "Documents to Check Before Buying a Plot | Legal Checklist",
        metaDescription: "A essential buyer checklist of legal documents to review before buying a plot: title deed, sanctioned layout plan, L.P. number, and EC.",
        canonical: "/property-guide/documents-to-check-before-buying-a-residential-plot",
        readingTime: "6 min read",
        tags: ["Legal Documents", "LP Number", "Title Deed", "Encumbrance Certificate"],
        relatedProjects: ["ramabhanam", "royal-resorts"],
        relatedLocations: ["andhra-pradesh", "vizianagaram"],
        relatedArticles: [
            "how-to-read-a-plotted-layout-plan",
            "what-to-check-during-a-residential-plot-site-visit",
        ],
        content: [
            {
                type: "paragraph",
                text: "Before making any financial commitment or paying a booking deposit for a plot, reviewing core legal title and approval documentation is an essential safeguard.",
            },
            {
                type: "heading",
                text: "1. Title Deed and Chain of Ownership",
            },
            {
                type: "paragraph",
                text: "The title deed proves the seller's legal ownership of the property. Request prior link documents covering the historical chain of title to confirm clear ownership without gaps or unresolved inheritance claims.",
            },
            {
                type: "heading",
                text: "2. Sanctioned Layout Plan and L.P. Number",
            },
            {
                type: "paragraph",
                text: "The Layout Permission (L.P. number) is issued by urban development authorities (such as VMRDA or VUDA) when a layout plan is officially sanctioned. Verify that the plot number on the ground matches the sanctioned layout drawing exactly.",
            },
            {
                type: "heading",
                text: "3. Encumbrance Certificate (EC)",
            },
            {
                type: "paragraph",
                text: "An Encumbrance Certificate issued by the Sub-Registrar's Office details registered transactions, mortgages, or legal liabilities against the revenue survey numbers over a specified period.",
            },
            {
                type: "heading",
                text: "4. Land Schedule and Revenue Survey Numbers",
            },
            {
                type: "paragraph",
                text: "Check the revenue survey numbers listed in the layout permission against the registered title deed to confirm that all plots sit within the surveyed and approved boundary.",
            },
            {
                type: "callout",
                text: "This guide provides general educational information. Always have a practicing legal advocate examine original documents before entering into binding sale agreements.",
            },
        ],
    },
    {
        slug: "how-to-read-a-plotted-layout-plan",
        title: "How to Read a Plotted Layout Plan",
        excerpt: "Understand sanctioned layout drawings: plot numbering, road hierarchy, park reserves, public utility space, and official sanction stamps.",
        category: "Property Basics",
        author: AUTHOR_ORGANIZATION,
        publishedAt: "2026-09-03",
        updatedAt: "2026-09-08",
        status: "published",
        featured: false,
        heroImage: null,
        seoTitle: "How to Read a Plotted Layout Plan | Layout Drawings Guide",
        metaDescription: "Understand sanctioned layout plans: identifying plot numbers, road widths, park allocations, amenity reserves, and L.P. sanction details.",
        canonical: "/property-guide/how-to-read-a-plotted-layout-plan",
        readingTime: "4 min read",
        tags: ["Layout Plan", "Road Widths", "VMRDA", "Sanctioned Plan"],
        relatedProjects: ["aero-connect", "sai-vijaya"],
        relatedLocations: ["visakhapatnam", "vizianagaram"],
        relatedArticles: [
            "understanding-plot-size-dimensions-and-square-yards",
            "documents-to-check-before-buying-a-residential-plot",
        ],
        content: [
            {
                type: "paragraph",
                text: "A sanctioned layout plan is the official blueprint approved by an urban planning authority. Learning to read the plan helps buyers verify what is legally sanctioned.",
            },
            {
                type: "heading",
                text: "1. Identifying the Approval Stamp and Sanction Number",
            },
            {
                type: "paragraph",
                text: "Official layout plans display an administrative approval seal, the sanctioning authority's stamp (e.g., VMRDA or VUDA), the File/L.P. Number, and the signature of the sanctioning officer.",
            },
            {
                type: "heading",
                text: "2. Understanding Layout Road Hierarchy",
            },
            {
                type: "paragraph",
                text: "Layout drawings indicate road widths using clear legend markings (such as 40-foot main layout roads and 30-foot internal roads). Road width impacts utility placement and vehicular access.",
            },
            {
                type: "heading",
                text: "3. Locating Open Space and Amenity Allocations",
            },
            {
                type: "paragraph",
                text: "Sanctioned layouts mandate specific percentages of land for public parks, open space, and utility reservations (such as overhead tanks or transformer yards). These spaces are color-coded on official drawings.",
            },
            {
                type: "heading",
                text: "4. Matching Plot Numbers and Dimensions",
            },
            {
                type: "paragraph",
                text: "Each plot is numbered sequentially with its boundary dimensions (width × depth) printed on the plan. Compare the dimensions on the plan against the plot offered to you.",
            },
            {
                type: "callout",
                text: "Confirm that the layout drawing shown to you carries the official sanction seal rather than an unapproved draft proposal.",
            },
        ],
    },
    {
        slug: "what-to-check-during-a-residential-plot-site-visit",
        title: "What to Check During a Residential Plot Site Visit",
        excerpt: "A practical physical inspection guide for plot buyers: checking ground stone markers, road formation, drainage lines, and surrounding land.",
        category: "Site Visit",
        author: AUTHOR_ORGANIZATION,
        publishedAt: "2026-09-04",
        updatedAt: "2026-09-08",
        status: "published",
        featured: false,
        heroImage: null,
        seoTitle: "Site Visit Checklist for Residential Plots | Inspection Guide",
        metaDescription: "What to inspect during a plot site visit: ground boundaries, road development, drainage lines, utility access, and surrounding surroundings.",
        canonical: "/property-guide/what-to-check-during-a-residential-plot-site-visit",
        readingTime: "5 min read",
        tags: ["Site Visit", "Inspection Checklist", "Infrastructure", "Plot Boundaries"],
        relatedProjects: ["highway-city", "bhadradri-ind-house"],
        relatedLocations: ["andhra-pradesh", "anakapalli"],
        relatedArticles: [
            "how-to-choose-the-right-residential-plot",
            "how-to-compare-residential-plots-before-buying",
        ],
        content: [
            {
                type: "paragraph",
                text: "A site visit bridges the gap between layout drawings and ground reality. Walking the actual plot provides insights that paper plans cannot deliver.",
            },
            {
                type: "heading",
                text: "1. Locate the Exact Plot Boundary Stones",
            },
            {
                type: "paragraph",
                text: "Do not view the layout from a vehicle. Walk directly to the specific plot number being offered and inspect the physical boundary markers (demarcation stones) at all corners.",
            },
            {
                type: "heading",
                text: "2. Inspect Infrastructure Progress",
            },
            {
                type: "paragraph",
                text: "Check the physical state of internal blacktop or gravel roads, storm water drainage channels, avenue plantation, and street lighting poles. Distinguish between completed work and ongoing development.",
            },
            {
                type: "heading",
                text: "3. Evaluate Slope, Soil, and Drainage",
            },
            {
                type: "paragraph",
                text: "Observe the natural ground level relative to the main layout road. Plots situated in low-lying pockets may require additional filling during home construction.",
            },
            {
                type: "heading",
                text: "4. Observe Surrounding Land Uses",
            },
            {
                type: "paragraph",
                text: "Look beyond the layout boundaries. Check what borders the land on all four sides — noting nearby access roads, existing residential structures, or vacant land.",
            },
            {
                type: "callout",
                text: "Take photographs of the plot, surrounding roads, and boundary markers during your visit to reference during document review.",
            },
        ],
    },
    {
        slug: "understanding-plot-size-dimensions-and-square-yards",
        title: "Understanding Plot Size, Dimensions and Square Yards",
        excerpt: "Learn how to convert feet to Square Yards, calculate total plot area, and evaluate common plot frontage dimensions.",
        category: "Property Basics",
        author: AUTHOR_ORGANIZATION,
        publishedAt: "2026-09-05",
        updatedAt: "2026-09-08",
        status: "published",
        featured: false,
        heroImage: null,
        seoTitle: "Plot Size, Dimensions & Square Yards Conversion Guide",
        metaDescription: "Learn how to calculate plot area, convert feet to Square Yards, understand standard plot dimensions, and check plot frontage ratios.",
        canonical: "/property-guide/understanding-plot-size-dimensions-and-square-yards",
        readingTime: "4 min read",
        tags: ["Square Yards", "Plot Dimensions", "Area Calculation", "Plot Sizes"],
        relatedProjects: ["royal-resorts", "bhadradri-ind-house", "aero-connect"],
        relatedLocations: ["andhra-pradesh"],
        relatedArticles: [
            "how-to-read-a-plotted-layout-plan",
            "how-to-choose-the-right-residential-plot",
        ],
        content: [
            {
                type: "paragraph",
                text: "Land measurement terminology often mixes linear feet and area units like Square Yards. Understanding these calculations helps buyers evaluate plot proportions accurately.",
            },
            {
                type: "heading",
                text: "1. How Square Yards Are Calculated",
            },
            {
                type: "paragraph",
                text: "One Square Yard equals 9 square feet. To calculate the area of a rectangular plot, multiply length by width in feet, then divide by 9. For example: a 30 ft × 40 ft plot = 1,200 sq. ft ÷ 9 = 133.33 Sq. Yds.",
            },
            {
                type: "heading",
                text: "2. Common Standard Plot Dimensions",
            },
            {
                type: "paragraph",
                text: "Standard residential layouts often feature regular dimensions such as: 30 ft × 40 ft (133.33 Sq. Yds), 30 ft × 50 ft (166.66 Sq. Yds), 36 ft × 50 ft (200 Sq. Yds), or 40 ft × 60 ft (266.66 Sq. Yds).",
            },
            {
                type: "heading",
                text: "3. Frontage vs Depth Ratios",
            },
            {
                type: "paragraph",
                text: "A plot's frontage (width along the road) determines your building facade and gate placement. A plot with good frontage (e.g., 30 or 36 feet) allows flexible floor plans compared to a narrow, deep plot.",
            },
            {
                type: "heading",
                text: "4. Checking Irregular Plot Shapes",
            },
            {
                type: "paragraph",
                text: "Non-rectangular or corner-truncated plots require careful area calculation based on approved survey measurements rather than simple multiplication.",
            },
            {
                type: "callout",
                text: "Verify plot measurements on the sanctioned layout plan to confirm exact area calculations before completing registration agreements.",
            },
        ],
    },
    {
        slug: "how-to-compare-residential-plots-before-buying",
        title: "How to Compare Residential Plots Before Buying",
        excerpt: "A comparison framework for plot buyers: evaluating approval status, total ownership cost, road access, and layout development standards.",
        category: "Buying Guide",
        author: AUTHOR_ORGANIZATION,
        publishedAt: "2026-09-06",
        updatedAt: "2026-09-08",
        status: "published",
        featured: false,
        heroImage: null,
        seoTitle: "How to Compare Residential Plots | Buyer Comparison Guide",
        metaDescription: "A practical framework for comparing residential plots across approval status, total ownership cost, road access, and layout infrastructure.",
        canonical: "/property-guide/how-to-compare-residential-plots-before-buying",
        readingTime: "6 min read",
        tags: ["Plot Comparison", "Buying Guide", "Approval Status", "Ownership Cost"],
        relatedProjects: ["aero-connect", "ramabhanam", "highway-city"],
        relatedLocations: ["andhra-pradesh", "visakhapatnam", "vizianagaram"],
        relatedArticles: [
            "how-to-choose-the-right-residential-plot",
            "documents-to-check-before-buying-a-residential-plot",
        ],
        content: [
            {
                type: "paragraph",
                text: "Comparing multiple residential plot options requires looking beyond headline plot rates to evaluate full ownership value, legal security, and layout quality.",
            },
            {
                type: "heading",
                text: "1. Sanctioned Approval Status vs Proposal Stage",
            },
            {
                type: "paragraph",
                text: "Prioritize layouts with official permission numbers (such as VMRDA or VUDA sanctioned L.P. numbers). Sanctioned layouts offer legal certainty, clear road allocations, and bank loan eligibility.",
            },
            {
                type: "heading",
                text: "2. Total Cost of Ownership",
            },
            {
                type: "paragraph",
                text: "Compare total cost rather than per-yard rates alone. Factor in plot price, registration fees, stamp duty, layout maintenance charges, and utility connection costs.",
            },
            {
                type: "heading",
                text: "3. Quality of Infrastructure and Amenities",
            },
            {
                type: "paragraph",
                text: "Evaluate built infrastructure quality — blacktop road width (40-ft main roads vs 30-ft internal roads), underground or open drainage, street lighting, compound walls, and park developments.",
            },
            {
                type: "heading",
                text: "4. Accessibility and Connectivity Corridors",
            },
            {
                type: "paragraph",
                text: "Compare how easily each layout connects to primary national highways, public transport stops, and essential civic amenities like schools and healthcare centers.",
            },
            {
                type: "callout",
                text: "Use a structured comparison checklist when evaluating different layouts to make an informed, objective decision.",
            },
        ],
    },
    {
        slug: "draft-test-guide",
        title: "Draft Test Guide — Infrastructure Verification",
        excerpt: "An internal draft fixture used to verify draft isolation across routing, sitemaps, indexable routes, and public listings.",
        category: "Documents & Approvals",
        author: AUTHOR_ORGANIZATION,
        publishedAt: "2026-09-09",
        updatedAt: "2026-09-09",
        status: "draft", // Strictly draft — must not be indexable or visible in public sitemap/listings
        featured: false,
        heroImage: null,
        seoTitle: "Draft Test Guide | Sri Alakananda Townships",
        metaDescription: "Internal draft test fixture — verifying draft isolation across sitemap and routing.",
        canonical: "/property-guide/draft-test-guide",
        readingTime: "3 min read",
        tags: ["Draft", "Testing"],
        relatedProjects: ["aero-connect"],
        relatedLocations: ["visakhapatnam"],
        relatedArticles: [],
        content: [
            {
                type: "paragraph",
                text: "This is an internal draft fixture. It exists exclusively to verify that draft articles are excluded from the public index, sitemap.xml, prerendered heads, and indexable route registry.",
            },
        ],
    },
];

/** All articles in the registry (including drafts). */
export const getArticles = () => ARTICLES;

/**
 * Only published articles.
 * This is the SINGLE SOURCE OF TRUTH for:
 * - Public article listings
 * - Route SEO metadata registration
 * - Sitemap.xml generation
 * - Head prerendering
 * - Internal linking
 */
export const getPublishedArticles = () =>
    ARTICLES.filter((article) => article.status === "published");

/** Look up an article by slug (published or draft). */
export const getArticleBySlug = (slug) =>
    ARTICLES.find((article) => article.slug === slug) ?? null;

/** Look up published articles by category. */
export const getArticlesByCategory = (category) =>
    getPublishedArticles().filter((article) => article.category === category);

/** Get the primary featured published article (if any). */
export const getFeaturedArticle = () =>
    getPublishedArticles().find((article) => article.featured) ?? null;

/** Get the defined category taxonomy. */
export const getCategories = () => ARTICLE_CATEGORIES;

export default ARTICLES;
