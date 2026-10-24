import {
    BadgeCheck,
    Banknote,
    Building2,
    Bus,
    Church,
    CircleDot,
    Compass,
    DoorOpen,
    Droplets,
    Factory,
    Fence,
    FileSignature,
    Footprints,
    GraduationCap,
    Landmark,
    Leaf,
    Lightbulb,
    MapPinned,
    Navigation,
    Plane,
    Route,
    Ruler,
    Shield,
    Sprout,
    Stethoscope,
    Store,
    Sun,
    TrainFront,
    TreePalm,
    Trees,
    Users,
    Waves,
    type LucideIcon,
} from "lucide-react";

import {
    projectAssetsFor,
    projectImage,
    youtubeThumbnail,
} from "./media";

/* The September 2026 client product sheets live in src/data/clientData.ts
   with their verification statuses and the conflict register. NOTHING in
   src/ imports that file — anything reachable from here ends up in the
   browser bundle, and it holds government values, booking amounts, vacant
   counts and named lenders that must not be in a public payload. (That was
   a real leak, not a hypothetical: importing a derived export from it kept
   the whole record alive and shipped 12 KB of it.)

   What the app imports instead is the one publishable slice, mirrored into
   its own tiny module. scripts/seo-check.mjs asserts on every build that
   the two agree and that the commercial markers are absent from dist/. */
import { PLOT_SIZE_EXAMPLES } from "./plotSizeExamples";
import type {
    City,
    Feature,
    Project,
    ProjectCategory,
    RawProject,
} from "../types/project";

/* ============================================================
   SHARED PROJECT DATA — Sri Alakananda Townships
   Single source of truth for the Projects listing, the Projects
   mega-menu in the Header, the Ind. Houses page and every
   /projects/:city/:slug detail page.

   SOURCE OF TRUTH
   ---------------
   Every figure below (venture name, L.P. number, approving
   authority, total extent, plot count, plot-size range, survey
   numbers, highlights, amenities, connectivity) was read off the
   official site, srialakanandatownship.in, on 22 Aug 2026 — from
   the project's own page, not from the homepage teaser card and
   not from any property portal. The page id each entry was taken
   from is recorded in `sourcePage` so any figure can be re-checked
   against the same page it came from.

   Where the official site does not publish a figure, the field is
   omitted and the UI hides that block. Nothing here is inferred,
   rounded or filled in for the sake of a tidy card.

   SECOND SOURCE — CLIENT PRODUCT SHEETS, SEPTEMBER 2026
   -----------------------------------------------------
   The client's team supplied product sheets for six developments
   in September 2026. They are recorded verbatim in
   src/data/clientData.ts, NOT merged in here, because most of what
   they carry is either commercially live (government values,
   booking amounts, vacant counts, loan providers) or in direct
   conflict with the figures on the company's own project pages.

   DATA_CONFLICTS in that file is the register of every
   disagreement. Nothing in it has been resolved in code: where the
   two sources differ, this file keeps publishing the figure that
   came off the official project page, and the conflict waits for a
   human with the actual document. Two are serious — Bhadradri's
   unit count and unit type, and Vrindhavan's survey numbers.

   The only thing that crossed over is PUBLISHABLE_PLOT_SIZES.

   KNOWN CONFLICTS IN THE OFFICIAL SOURCE
   --------------------------------------
   Recorded on the entries themselves in `verify` notes. Summary:

   1. Alakananda Highway City — RESOLVED. The page header gives
      L.P. No. 17/2025/1167/VMRDA/DPMS while the body copy repeats
      87/2023/1167/VMRDA/DPMS. The Land Survey Numbers block on the
      same page reconciles them: "TLP NO. 1167/0087/LP/VMRDA/2023
      FLP NO. 17/2025/1167/VMRDA/DPMS" — 87/2023 is the tentative
      layout-permission file number, 17/2025 is the final L.P.
      granted against it. The final number is what we publish; the
      tentative file number survives verbatim inside `surveyNumbers`.

   2. Sri Lakshmi Narasimha Nagar — SUPERSEDED by client material.
      The website at 22 Aug 2026 read "VMRDA, APRERA (Proposed)"
      with a blank L.P. number, while one line of the same page's
      highlights said "VMRDA Approved Layout" — a contradiction we
      resolved conservatively at the time by presenting the layout
      as proposed.
      In Sep 2026 the client supplied the layout directly: the full
      name, L.P. No. 2/2026, GVMC jurisdiction and Ongoing status.
      That is newer and more specific, so it wins on those fields.
      No approving authority is asserted either way — see the long
      note on the entry itself.
      The official homepage card also places this layout at
      "Gopalapatnam, NAD" while its own project page, its survey
      number and the client material all place it at Narava Village,
      Pendurthi Mandal. The survey-backed location wins.

   3. AERO Connect / Bhadradri / Royal Resorts — the headline
      extent and the extent recited in the survey block differ
      slightly (3 vs 2.4700 acres; 4 vs 3.5809; 11.50 vs 11.53).
      Both are published, and they measure different things — the
      venture extent versus the surveyed land schedule. Both are
      shown, each in its own place, neither reconciled by us.

   4. Sai Vijaya Phase-3 sits under Visakhapatnam here because the
      official navigation groups it there, while its own page names
      Vizianagaram District. Both readings are reproduced: the menu
      grouping follows the official menu, the survey line follows
      the official survey block.
   ============================================================ */

/* Company identity, NAP and the canonical origin live in
   src/data/site.ts — one place, so the footer, the Contact page and
   every JSON-LD block can never disagree. Re-exported here because
   these names were already imported from this module across the app.
   NOTE: SITE_URL now carries the www host, matching the origin the
   live site actually serves. */
export {
    SITE_URL,
    PHONE,
    PHONE_TEL,
    EMAIL,
    WHATSAPP_URL,
    SITE_VISIT_PATH,
    siteVisitWhatsappUrl,
} from "./site";

// Also imported locally — a re-export alone creates no local binding,
// and whatsappEnquiryUrl() below needs the value.
import { WHATSAPP_URL } from "./site";

/* Prefilled WhatsApp enquiry for one project, so the message that
   lands with the sales team already says which layout it is about.
   Everything else on the site keeps using the bare WHATSAPP_URL. */
export const whatsappEnquiryUrl = (project: Pick<Project, "name" | "address">): string =>
    `${WHATSAPP_URL}?text=${encodeURIComponent(
        `Hello Sri Alakananda Townships, I would like details about ${project.name} (${project.address}).`
    )}`;

// Branded fallback used when a project photo fails to load.
// Defined in src/data/media.ts with every other image; re-exported
// here because <ProjectImage> has always imported it from this module.
export { IMAGE_FALLBACK } from "./media";

/* ---------- Cities (menu groups + route segments) ---------- */
export const CITIES: City[] = [
    { slug: "anakapalli", name: "Anakapalli" },
    { slug: "visakhapatnam", name: "Visakhapatnam" },
    { slug: "vizianagaram", name: "Vizianagaram" },
];

export const CITY_NAMES: Record<string, string> = Object.fromEntries(
    CITIES.map((city) => [city.slug, city.name])
);

/* ---------- Feature icons ----------
   Highlight and amenity labels are copied verbatim from the
   official project pages, so the icon is chosen from the label
   rather than hand-assigned per project — a label can be corrected
   against the source without anyone having to re-pick an icon, and
   the same phrase always draws the same glyph site-wide.
   Order matters: the first matching rule wins, so the specific
   patterns sit above the general ones. */
const ICON_RULES: [RegExp, LucideIcon][] = [
    [/airport|aero/i, Plane],
    [/railway|rly\.?|rail station/i, TrainFront],
    [/bus stop|bus station|rtc complex/i, Bus],
    [/highway|nh[-\s]?\d|ring road|black ?top|feet road|approach|6 lane|roads?\b/i, Route],
    [/university|college|jntu|school|iim|institute/i, GraduationCap],
    [/hospital|medical|beds/i, Stethoscope],
    [/police|battalion|security|cctv|cameras/i, Shield],
    [/collector|sro|mro|govt|office/i, Landmark],
    [/bank loan|bank|loan/i, Banknote],
    [/vastu|vasthu|vaasthu/i, Compass],
    [/compound wall|boundary wall|fence/i, Fence],
    [/registration|clear title|title/i, FileSignature],
    [/arch/i, DoorOpen],
    [/drainage|water pipeline|water/i, Droplets],
    [/electricity|street light|solar|lighting/i, Lightbulb],
    [/swimming|pool|beach/i, Waves],
    [/club house|clubhouse/i, Building2],
    [/green house|greenhouse|agriculture/i, Sprout],
    [/master plan|connectivity|corridor|easy access|districts connecting/i, MapPinned],
    [/plantation|park|landscape|garden/i, Trees],
    [/temple|ramatheertham/i, Church],
    [/jogging|walkable|walk/i, Footprints],
    [/play area|children/i, TreePalm],
    [/gated community|community|colony|township|residential/i, Users],
    [/industr|pharma|laborator|steel plant|factory|software|it park/i, Factory],
    [/pollution free|environment/i, Leaf],
    [/petrol bunk|shopping|market|store/i, Store],
    [/approved|apprera|ap rera|rera|vmrda|vuda|proposed/i, BadgeCheck],
    [/stadium|cricket|studio/i, Sun],
    [/acres|extent|sq\.? ?yds|plot size/i, Ruler],
    [/town|city|nagar|village|junction/i, Navigation],
];

const iconFor = (label: string): LucideIcon =>
    ICON_RULES.find(([pattern]) => pattern.test(label))?.[1] ?? CircleDot;

/** Turn a verbatim official label into the {icon, label} pair the UI renders. */
const feature = (label: string): Feature => ({ icon: iconFor(label), label });
const features = (labels: string[]): Feature[] => labels.map(feature);

/* The standard amenity list the official pages repeat verbatim.
   Declared once; a project whose page differs supplies its own list
   instead — which is now every project except Ramabhanam. Alakananda
   Highway City left this list on 2026-09-08 when the client supplied
   its layout poster, and Sri Lakshmi Narasimha Nagar the same day. */
/*
const STANDARD_AMENITIES = [
    "Gated Community",
    "Attractive Arch",
    "Compound Wall",
    "40 Feet Blacktop Roads",
    "Electricity with Street Lighting",
    "Drainage System",
    "Avenue Plantation & Children Parks",
    "Spot Registrations",
    "Bank Loans Available",
];
*/

/* ⚠ TODO — CLIENT VERIFICATION REQUIRED: "100% Vaasthu and Clear Title"
   -------------------------------------------------------------------
   The client's wording, kept verbatim and NOT rewritten. What changed
   on 2026-09-08 is only where it renders.

   It used to sit in STANDARD_AMENITIES above, which draws each entry as
   a tile in the "Amenities & Infrastructure" grid — a grid a visitor
   reads as confirmed fact about the site. "Clear Title" there is not an
   amenity like a compound wall; it is a legal assurance about title
   quality, offered at 100%, on a page where a buyer is deciding whether
   to pay. The site cannot stand behind that: the purchaser notice in
   the footer says every figure is reproduced as published and is not
   independently verified, and the Narava project entry below already
   declines, in as many words, to reproduce the brochure's "100% clear
   title" line as fact. One page asserting what another expressly will
   not is the inconsistency this resolves.

   It moved to `amenityClaims`, which rendered in a "stated, to be
   confirmed" panel. That panel was itself removed on 2026-09-08 at the
   client's instruction, so as of now THIS STRING IS NOT DISPLAYED
   ANYWHERE. The data is kept because it is the client's own wording and
   deleting it would lose the record.

   Unverified and unshown is the correct resting state. Do NOT restore
   it by moving it back into STANDARD_AMENITIES to make it visible
   again — that would present an unconfirmed legal claim as a confirmed
   amenity, which is the one outcome every step here has avoided.

   TO PUBLISH IT: get the claim confirmed by the client in writing
   first. Then it can go into STANDARD_AMENITIES. Nothing else changes.

   NOT IN SCOPE, still to be ruled on by the client — the sibling
   strings on individual projects, which are the same class of claim:
   "100% Vaasthu" (bhadradri-ind-house, sai-vijaya, aero-connect,
   sri-sai-nivas, vrindhavan-layout), "Clear Title & Perfect Vaastu"
   (royal-resorts) and "Clear Title" (sri-shanti-nivas). Left untouched
   deliberately rather than swept up in a change nobody asked for.
const STANDARD_AMENITY_CLAIMS = ["100% Vaasthu and Clear Title"];
*/

/* ---------- Project lifecycle categories ----------
   `category` groups a project into one of the three sections on
   /projects:

     ongoing   — layout approved and actively selling (the official
                 page carries a granted L.P. number).
     upcoming  — approval at proposal stage, no L.P. number issued
                 (official header says "Proposed" / "Proposal").
     completed — approved and delivered under the earlier VUDA
                 authority (L.P. numbers from 2015 / 2018).

   The `completed` reading is the one inference here: the official
   site publishes no sold-out flag, so the two VUDA-era layouts are
   treated as delivered. Change the field on those entries if that
   is not right. */
export const PROJECT_CATEGORY_ORDER: ProjectCategory[] = ["ongoing", "upcoming", "completed"];

// Badge wording per lifecycle stage — deliberately different per stage.
export const CATEGORY_BADGE: Record<ProjectCategory, string> = {
    ongoing: "Now Selling",
    upcoming: "Upcoming",
    completed: "Completed",
};

/* ---------- Projects ---------- */
const RAW_PROJECTS: RawProject[] = [
    /* ===================== ANAKAPALLI ===================== */
    {
        slug: "highway-city",
        city: "anakapalli",
        name: "Alakananda Highway City",
        menuLabel: "Highway City",
        locality: "Tallapalem",
        region: "Anakapalli",
        mandal: "Kasimkota Mandal",
        district: "Anakapalli District",
        /* Final L.P. The page body still quotes the 2023 tentative
           file number — see the header note, conflict (1). */
        lpNo: "L.P.No.17/2025/1167/VMRDA/DPMS",
        /* Extent is deliberately absent from this description: the
           client sheet says 10.61 acres against the published 11, and a
           meta description is the last place to repeat a figure that is
           under question. Everything quoted here is uncontested. */
        seo: {
            title: "Alakananda Highway City | Plots at Tallapalem, Anakapalli",
            description:
                "Alakananda Highway City — VMRDA and AP RERA approved residential plots at Tallapalem, Anakapalli. 179 plots adjacent to National Highway 16. L.P. No. 17/2025.",
        },
        /* CLIENT SHEET, Sep 2026 — agrees on the L.P. number and the
           179-plot count. Conflicts on extent (10.61 vs 11 Acres), on the
           survey schedule (omits the entire 20/x series, adds 93/1), on
           the smallest plot size (167 vs a published 150 floor) and on the
           spelling of the locality. All four are in DATA_CONFLICTS in
           src/data/clientData.ts; none is applied here. */
        status: ["NEW", "VMRDA & AP RERA APPROVED"],
        cardStatus: "NEW VMRDA Approved",
        category: "ongoing",
        extent: "11 Acres",
        /* ⚠ TODO — CLIENT VERIFICATION REQUIRED: Highway City plot count
           ------------------------------------------------------------
           "Confirm whether the project should be marketed as 177
           residential plots or 179 total layout parcels."

           Read off the client's approved layout poster on 2026-09-08:
           the drawing numbers the residential plots 1 to 177 and then
           labels the last two parcels "Amenity - 178" and
           "Amenity - 179". So the layout shows 177 numbered residential
           plots plus two amenity parcels, while this field — and the
           site before today — says 179.

           Same shape as the AERO Connect count, and handled the same
           way: the value below is LEFT AS IT WAS rather than quietly
           reduced to 177, because whether 179 is a miscount or a
           deliberate count of all parcels is the client's call. The
           visible copy no longer says "179 plots"; the overview states
           what the drawing shows instead. Nothing offers parcel 178 or
           179 for sale.

           STILL CARRYING 179, reviewed rather than edited:
             · this field, which renders the "Plots 179" quick fact and
               the card figure;
             · the `seo.description` above ("179 plots adjacent to
               National Highway 16");
             · the auto-derived project FAQ in src/data/seo.ts, shared
               by every project.
           All three follow this one value.

           SEPARATE, ALSO FOR THE CLIENT — the poster labels several
           plot blocks "MORTGAGED PLOTS" (the blocks around 1-13, 14-27
           and 28-43). That is a real encumbrance status a buyer would
           want to know about, but the poster gives no legend for it and
           nothing else in the supplied data mentions it. It is
           deliberately NOT published: guessing at what it means, or
           treating those plots as available, would both be inventions.
           Ask the client what the label denotes before anything is
           said about it on the site. */
        plots: "179 Plots",
        size: "150 - 400 Sq. Yds",
        type: "Plots",
        sourcePage: "?page_id=10728",
        surveyNumbers:
            "Survey No. 91/3, 93/2A, 93/2B and Survey No. 20/1A1, 20/1A2, 20/1B1, 20/1B2, 20/1C1, 20/1C2, 20/2A1, 20/2A2, 20/2B1, 20/2B2, 20/3A, 20/3C1, 20/3C2, 20/4A1, 20/4A2, 20/4B1, 20/4B2 of Tallapalem Village and Gythulapalem Village, Kasimkota Mandal, Anakapalli District, to an extent of 11 Acres. File No. TLP No. 1167/0087/LP/VMRDA/2023, F.L.P.No. 17/2025/1167/VMRDA/DPMS — Visakhapatnam Metropolitan Region Development Authority.",
        overview: [
            "Alakananda Highway City is a VMRDA and AP RERA approved plotted development at Tallapalem Village and Gythulapalem Village, Kasimkota Mandal, Anakapalli District, laid out over 11 acres with plots ranging from 150 to 400 square yards.",
            "The approved layout shows 177 numbered residential plots and two amenity parcels marked 178 and 179. The plots are served by 40-feet blacktop roads and 30-feet internal roads, with park areas and a utility area marked on the drawing. Avenue plantation, children's parks, a drainage system, electricity with street lighting, an attractive entrance arch and a compound wall are planned — East, West, North and South facing plots, adjacent to National Highway 16.",
        ],
        highlights: features([
            "VMRDA Approved Layout",
            "AP RERA Approved",
            "Adjacent to National Highway-16",
        ]),
        /* ---- Amenities: FROM THE CLIENT LAYOUT POSTER, 2026-09-08 ----
           The thirteen items printed under "LAYOUT FEATURES" on the
           client's approved layout poster, in the poster's order and its
           wording. The client's instruction was that the site carry the
           poster's features and nothing else, so this project no longer
           uses the shared STANDARD_AMENITIES list — that list is still
           correct for the other layouts that publish it and is unchanged.

           "100% Vaastu and Clear Title" is item 12 on the poster and is
           therefore published here as a confirmed layout feature. Note
           that the same claim is still held back, unrendered, in
           STANDARD_AMENITY_CLAIMS for Ramabhanam: the client has
           confirmed it for THIS layout via this poster and has not done
           so for that one. Confirmation is per project, not global.

           Nothing was added that the poster does not print — no water
           supply, no security, no CCTV, no clubhouse, no landscaping. */
        amenities: features([
            "AP RERA Approved Layout",
            "VMRDA Approved Layout",
            "Gated Community",
            "Attractive Arch",
            "Compound Wall with Total Layout",
            "40' Feet Black Top Roads",
            "Electricity with Street Lighting",
            "Avenue Plantation",
            "Children Parks",
            "Spot Registrations",
            "Bank Loan Available",
            "100% Vaastu and Clear Title",
            "Drainage Facility",
        ]),
        /* ---- Location highlights: FROM THE POSTER ----
           Named places and the highway frontage the layout drawing
           shows. NO DISTANCES: the poster prints none, so none are
           published — not "5 km from Atchutapuram", not "10 minutes from
           the highway". Naming a place is not the same claim as
           measuring the distance to it.

           Only `landmarks` is set. The section heading falls back to
           "Location & Connectivity" and no intro paragraph is written,
           because writing one would mean composing prose the poster does
           not carry. */
        locationAdvantage: {
            landmarks: [
                "Highway-facing development",
                "Tallapalem Village",
                "Gythulapalem Village",
                "Kasimkota Mandal",
                "Anakapalli District",
                "National Highway connectivity",
                "Atchutapuram industrial/software corridor",
            ],
        },
        legacySlugs: ["alakananda-highway-city"],
    },

    /* =================== VISAKHAPATNAM ==================== */
    {
        slug: "bhadradri-ind-house",
        city: "visakhapatnam",
        name: "Bhadradri",
        menuLabel: "Bhadradri",
        housesMenuLabel: "Bhadradri",
        locality: "Chinnapuram Junction, Nerellavalasa",
        region: "Visakhapatnam",
        mandal: "Padmanabham Mandal",
        district: "Visakhapatnam District",
        lpNo: "L.P.No.124/2021/1167/VMRDA/DPMS",
        seo: {
            title: "Bhadradri | Residential Plots at Chinnapuram, Visakhapatnam",
            description:
                "Bhadradri — VMRDA and AP RERA approved residential plots at Chinnapuram Junction, Visakhapatnam. 4 acres, 54 plots, L.P. No. 124/2021.",
        },
        /* Roads, amenities and approvals confirmed by the client on
           24 Oct 2026: 54 plots, every road 40 ft wide and connected (no
           30 ft roads), open space park, walking track and children's
           play area, VMRDA (L.P. No. 124/2021) and AP RERA approved. */
        status: ["VMRDA & AP RERA APPROVED"],
        cardStatus: "VMRDA & AP RERA Approved",
        category: "ongoing",
        extent: "4 Acres",
        plots: "54 Plots",
        size: "133 - 167 Sq. Yds",
        type: "Ind. Houses",
        sourcePage: "?page_id=10542",
        surveyNumbers:
            "Survey No. 37/4, 6, 7, 10 & 40/1 of Chinnapuram Junction, Nerellavalasa locality/village, Padmanabham Mandal, Visakhapatnam District, to an extent of 3.5809 acres. L.P.No. 124/2021/1167/VMRDA/DPMS — Visakhapatnam Metropolitan Region Development Authority (VMRDA).",
        overview: [
            "Bhadradri (L.P. No. 124/2021) is a VMRDA and AP RERA approved plotted development at Chinnapuram Junction near Nerellavalasa, Padmanabham Mandal, Visakhapatnam District — 4 acres laid out as 54 plots from 133 to 167 square yards (30' × 40' = 133 Sq. Yds and other sizes).",
            "Every road in the approved layout is 40 feet wide and fully connected, with blacktop surfacing, street lighting, drinking water, avenue plantation, an open space park, a walking track, a children's play area, a drainage system and a gated community — with South, East, and North facing plots available.",
        ],
        highlights: features([
            "VMRDA Approved Layout",
            "AP RERA Approved Layout",
            "Near to Visakhapatnam International Airport",
            "Near to Railway Station",
            "Near to IT & Industrial Hubs",
            "Near to Educational Institutions",
            "Near to Multi Speciality Hospitals",
            "Near to Shopping Malls",
            "Well Connected by Wide Roads",
        ]),
        amenities: features([
            "40 ft Wide Black Top Roads",
            "Street Lighting",
            "Drinking Water",
            "Avenue Plantation",
            "Open Space Park",
            "Walking Track",
            "Children's Play Area",
            "Drainage System",
            "Gated Community",
        ]),
        locationAdvantage: {
            landmarks: [
                "Near to Visakhapatnam International Airport",
                "Near to Railway Station",
                "Near to IT & Industrial Hubs",
                "Near to Educational Institutions",
                "Near to Multi Speciality Hospitals",
                "Near to Shopping Malls",
                "Well Connected by Wide Roads",
            ],
        },
        connectivity: [
            { place: "Chelluru Highway", distance: "1 km" },
            { place: "JNTU University", distance: "10 min" },
            { place: "Medical College", distance: "10 min" },
            { place: "Collectorate", distance: "10 min" },
        ],
        masterPlanFacts: [
            { label: "Total Plots", value: "54 Plots" },
            { label: "Roads", value: "All Roads 40 ft Wide, Fully Connected" },
            { label: "Amenities", value: "Open Space Park, Walking Track & Children's Play Area" },
            { label: "Approvals", value: "VMRDA Approved (L.P. No. 124/2021) & AP RERA Approved" },
        ],
        legacySlugs: ["bhadradri"],
    },
    {
        /* Grouped under Visakhapatnam because the official navigation
           groups it there; the project's own page and survey block name
           Vizianagaram District — see the header note, conflict (4). */
        slug: "sai-vijaya",
        city: "visakhapatnam",
        name: "Sai Vijaya Phase-3",
        menuLabel: "Sai Vijaya",
        locality: "Nerallavalasa, Chinnapuram",
        region: "Visakhapatnam",
        mandal: "Padmanabham Mandal",
        district: "Vizianagaram District",
        lpNo: "L.P. No. awaited — VMRDA proposal",
        status: ["UPCOMING PROJECT", "VMRDA PROPOSED"],
        cardStatus: "Upcoming Project",
        category: "upcoming",
        extent: "5 Acres",
        plots: "60 Plots",
        size: "150 - 400 Sq. Yds",
        type: "Plots",
        sourcePage: "?page_id=10198",
        verify:
            "Official page shows the L.P. number as '____/2023/1167/VMRDA/DPMS' — the layout permission is at proposal stage and no number has been issued.",
        surveyNumbers:
            "Survey No. 57/1, Nerallavalasa, Padmanabham Mandal locality/village, Chinnapuram Junction, Vizianagaram District, to an extent of 5 Acres. L.P.No. ____/2023/1167/VMRDA/DPMS — Visakhapatnam Metropolitan Region Development Authority.",
        overview: [
            "Sai Vijaya Phase-3 is an upcoming layout near Chinnapuram, Nerallavalasa — 5 acres planned as 60 plots of 150 to 400 square yards. Approval is at VMRDA proposal stage; no layout permission number has been issued yet.",
            "The layout is planned with blacktop roads, avenue plantation, children's parks, solar street lighting, a gated approach with arch, drainage and a compound wall, with great connectivity to National Highway 26.",
        ],
        highlights: features([
            "Close to Greenfield International Airport",
            "Close to 6 Lane NH-5 & NH-43, in a residential zone surrounded by VUDA layouts",
            "Walkable distance to Chinnapuram Junction and Bus Stop",
            "Very close to Ramanarayana Project & Proposed Ring Road",
            "Surrounded by 18 engineering and medical colleges and international schools",
            "3 districts connecting junction — Srikakulam, Vizag & Vizianagaram",
            "Anandapuram International Institute of Management (IIM)",
        ]),
        /* ---- Amenities ----
           MERGED, not replaced, against the client's Phase III poster on
           2026-09-08. The poster's feature collage labels seven items:
           Sai Baba Temple, Gated Community, Children Play Area, 40 Feet
           BT Roads & Drainage, Solar Street Lighting, Guest House and
           Gym - Club House. Five were already carried below; "Guest
           House" and "Gym / Club House" were the two missing and are
           added in the poster's own wording.

           Nothing was removed. The poster does not contradict avenue
           plantation, vasthu, the arch, the compound wall or the jogging
           track — it simply does not picture them — and this brief said
           to preserve existing verified information the poster does not
           contradict.

           EVERY ITEM HERE IS PLANNED, NOT DELIVERED. This layout is at
           VMRDA PROPOSAL stage with no L.P. number issued (see `lpNo`
           and `verify` above), the card reads "Upcoming Project", and
           the overview says "planned with". That framing is what keeps
           a guest house and a club house on an unapproved 5-acre layout
           honest, and it must not be softened. */
        amenities: features([
            "VMRDA Approved (Proposed)",
            "Blacktop Roads",
            "Avenue Plantation",
            "Children Parks",
            "100% Vasthu",
            "Electricity with Solar Street Lighting",
            "Gated Community",
            "Arch",
            "Drainage System",
            "Compound Wall",
            "Jogging Track",
            "Sai Baba Temple",
            "Guest House",
            "Gym / Club House",
        ]),
        /* ⚠ TODO — CLIENT VERIFICATION REQUIRED: Sai Vijaya Phase III
           Four things the Phase III poster raised that are NOT applied
           here, because each needs the client to rule.

           1. "Confirm the district. This entry records
              district: 'Vizianagaram District' and the survey schedule
              repeats it, but the poster prints 'Padmanabham Mandal,
              Visakhapatnam Distt', and this project's own `city` and
              `region` fields already say Visakhapatnam. The existing
              value is left untouched rather than silently corrected."

           2. "Confirm the project name. The poster reads 'Sai Vijaya
              PHASE III'; this entry reads 'Sai Vijaya Phase-3'. Not
              renamed here — `name` drives the H1, the SEO title, the
              breadcrumb, the card and the JSON-LD, so it is not a
              data-only edit."

           3. "The poster's footer states 'AN ISO 9001:2008 CERTIFIED
              COMPANY'. Deliberately NOT published: ISO 9001:2008 was
              withdrawn in 2015 and certificates to it lapsed in
              September 2018, so publishing it in 2026 would advertise
              an expired certification. Supply a current certificate
              number and issuing body if this should appear."

           4. "The poster's location panel names third-party companies
              at the Miracle City IT park (IBM, Wipro, Kennexa,
              Symbiosis). Not published — naming other companies as a
              proximity draw is their trademark and their claim to
              make, and `connectivity` already carries the verified
              '10 km — Miracle City 900-Acre IT Park' entry without
              them." */
        connectivity: [
            { place: "5th Battalion Police Station", distance: "4 km" },
            { place: "International Cricket Stadium", distance: "4 km" },
            { place: "Vizianagaram RTC Complex & Railway Station", distance: "6 km" },
            { place: "Padmanabham Temple, Saraswathi Temple", distance: "6 km" },
            { place: "Miracle City 900-Acre IT Park", distance: "10 km" },
            { place: "Ramanaidu Studio & Madhurawada Cricket Stadium", distance: "15 km" },
            { place: "Visakhapatnam & Srikakulam", distance: "40 min drive" },
        ],
        youtubeId: "9OpS-Mw9PuM",
        legacySlugs: ["sai-vijaya-phase-3"],
    },
    {
        /* ============================================================
           PROJECT 01 — the prototype for the redesigned detail page.

           SOURCES, AND WHICH WINS
           -----------------------
           Two sources describe this layout and they disagree, so the
           precedence is written down rather than left to whoever edits
           next:

             1. CLIENT MATERIAL (Sep 2026) — the layout name, the L.P.
                number, the GVMC jurisdiction, the Ongoing status, the
                road widths, the plot numbering and the amenities were
                supplied directly by Sri Alakananda Townships together
                with the sanctioned layout artwork. This is the newer
                and more specific source and it wins.
             2. OFFICIAL WEBSITE (read 22 Aug 2026, page_id=11284) — at
                that date the page carried no L.P. number and showed the
                approval as proposed. Superseded on those fields. What
                it still supplies, because the client material does not
                restate it, is the plot-size range and the connectivity
                distances; both are kept verbatim below.

           WHAT IS DELIBERATELY NOT CLAIMED
           --------------------------------
           · No approving authority is asserted. The client gave the
             L.P. number and said the land sits within GVMC limits —
             which is a jurisdiction, not an approval. So `status`
             carries the L.P. number itself and nothing derives an
             "APPROVED" badge from it.
           · The brochure's legal claims ("100% clear title") are not
             reproduced as fact. They live in `documents` below,
             attributed to the developer, with the advice to verify.
           · No plot is described as 30 × 50. Several are drawn at about
             that on the master plan; they are not uniform, so no size
             is published for this layout at all.
           ============================================================ */
        /* Slug carries the full name so the URL matches the H1 and the
           title. The old two-segment path is 301'd — see
           LEGACY_PROJECT_CITY_PATHS at the foot of this file — and the
           old one-segment path via `legacySlugs` below. */
        slug: "sri-lakshmi-narasimha-nagar",
        city: "visakhapatnam",
        name: "Sri Lakshmi Narasimha Nagar",
        menuLabel: "Sri Lakshmi Narasimha Nagar",
        eyebrow: "Sri Alakananda Townships",
        tagline: "Premium Residential Plots in Narava",

        /* ---- Hand-written metadata ----
           projectSeo() in src/data/seo.ts generates a title and
           description for every project from its fields, which is right
           for nine of them. This one is the flagship, and the generated
           title led with the brand rather than with what a buyer types.
           These two strings override the generated pair; everything else
           about the route entry (canonical, breadcrumb, OG, JSON-LD) is
           still built by the same registry, so nothing can drift.

           Both are written for a person reading a search result, not for
           a crawler counting words: the name, the product, the place,
           the landmark, the two numbers that qualify interest, and the
           permission number. */
        seo: {
            title: "Sri Lakshmi Narasimha Nagar | Residential Plots in Narava",
            description:
                "Sri Lakshmi Narasimha Nagar — ongoing residential plots at Narava, near NAD Junction, Visakhapatnam. 5 acres, 69 plots, L.P. No. 2/2026. See the layout plan.",
        },
        locality: "Narava",
        landmark: "NAD Junction",
        region: "Visakhapatnam",
        mandal: "Pendurthi Mandal",
        district: "Visakhapatnam District",
        jurisdiction: "GVMC Limits",
        lpNo: "L.P. No. 2/2026",
        /* No APPROVED / PROPOSED token here on purpose — see the note
           above. `approval` therefore resolves to null and every badge,
           FAQ and JSON-LD field that reads it degrades to the L.P.
           number alone. */
        status: ["ONGOING", "L.P. NO. 2/2026"],
        cardStatus: "Ongoing",
        category: "ongoing",
        extent: "5 Acres",
        plots: "69 Plots",
        /* NO `size`. The 167–400 Sq. Yds range came from the official
           website, not from the client's confirmed data, and the layout
           itself has no uniform plot size — corner, road-facing and
           park-facing plots differ. Publishing a range we cannot stand
           behind, on the one figure a buyer converts into a price, is
           the worst place on this page to be approximately right.

           The field is ABSENT rather than empty, so every consumer
           omits it on its own: the card renders two spec cells instead
           of three, the Residence JSON-LD emits no Plot Size property,
           and the derived SEO description drops the clause. As of
           2026-09-09 nothing on the page answers the size question
           either: the FAQ pair and the plot-info callout that used to
           say "dimensions vary, ask us" were both removed at the
           client's instruction.

           Restore it ONLY with a figure the client has confirmed. */
        type: "Plots",
        sourcePage: "?page_id=11284",
        verify:
            "Client material (Sep 2026) supersedes the 22 Aug 2026 website reading on name, L.P. number (2/2026), jurisdiction (GVMC limits) and status (Ongoing). The website at that date showed no L.P. number and 'VMRDA, APRERA (Proposed)'. " +
            "REMOVED Sep 2026, on instruction: the website's plot-size range (167-400 Sq. Yds) and its seven connectivity distances (Simhachalam 3 km, Gopalapatnam 3 km, International Airport 4 km, Sheelanagar 5 km, Steel Plant 9 km, Pendurthi 10 km, Vizag Railway Station 12 km). Neither is part of the client's confirmed data for this layout, so neither is published — not in the page, the FAQs, the metadata or the structured data. They are recorded here, and only here, so the source reading is not lost if the client later confirms them. " +
            "The official homepage card places this layout at Gopalapatnam/NAD; its own project page, the survey number and the client material all place it at Narava, Pendurthi Mandal — the survey-backed location is used, and NAD Junction is carried as the nearby landmark it is.",
        surveyNumbers:
            "Sy. No. 210/1P of Narava Village, Pendurthi Mandal, GVMC Limits, Visakhapatnam District, to an extent of 5 Acres. L.P. No. 2/2026.",
        overview: [
            "Sri Lakshmi Narasimha Nagar is a residential plot development at Narava, in Pendurthi Mandal within GVMC limits, Visakhapatnam District. Five acres, sixty-nine plots, published under L.P. No. 2/2026, and currently under development.",
            "It is a city layout rather than an outlying one. Narava sits on Visakhapatnam's northern corridor near NAD Junction, with educational institutions, hospitals and shopping already established around it — and a quiet residential street pattern once you are off the main road. That combination is the whole argument for this address: you are not trading convenience for peace, or the other way round.",
            "Inside the venture the plan is built around a 40-foot main road and 30-foot internal roads off the existing 12-metre road, with park and open-space areas and a utility area set aside. Plots are numbered 1 to 69 and their dimensions vary across the layout.",
        ],

        /* ---- Why this project ----
           Four cards, each one a reason a buyer would actually give.
           Every claim traces to something on this page: the location
           copy the client supplied, the master plan, or the plot data.
           Nothing about infrastructure that has not been confirmed. */
        whyThisProject: [
            {
                icon: MapPinned,
                title: "Prime City Location",
                body: "Narava is inside GVMC limits on Visakhapatnam's northern corridor, close to NAD Junction — an established part of the city rather than land waiting for the city to reach it.",
            },
            {
                icon: Trees,
                title: "Peaceful Residential Setting",
                body: "The layout sits back from the main road, with park and open-space areas planned inside the venture. Quiet is designed in, not left to chance.",
            },
            {
                icon: Store,
                title: "Everyday Convenience Nearby",
                body: "Educational institutions, hospitals and shopping are already established around Narava, so daily life does not depend on the layout maturing first.",
            },
            {
                icon: Ruler,
                title: "A Planned 5-Acre Layout",
                body: "Sixty-nine plots on a 40 ft main road and 30 ft internal roads, with a utility area set aside. The full layout plan is on this page — read it before you decide.",
            },
        ],
        highlights: features([
            "Inside GVMC limits at Narava, Pendurthi Mandal",
            "Close to NAD Junction",
            "Near educational institutions and hospitals",
            "40 ft main road and 30 ft internal roads",
            "Park and open spaces within the layout",
            "Security",
        ]),
        /* ---- Amenities: CONFIRMED ----
           The five items on the client-approved poster, in the poster's
           own order and wording.

           Four of these — blacktop roads, water supply, street lights
           and open drainage — sat in `amenityClaims` until 2026-09-08,
           held back because the site had only promotional material for
           them. The client's poster is that confirmation, so they move
           into the amenity grid, which is where a confirmed amenity
           belongs. `amenityClaims` is gone from this entry rather than
           left behind duplicating them.

           "Security" and "Utility Area" are no longer listed here: the
           poster is now the source for this layout's amenities and does
           not carry them. The utility area is unaffected as a MASTER
           PLAN fact — it is drawn on the sanctioned plan and still
           appears in `masterPlanFacts` below, which is a different
           claim entirely from calling it an amenity. */
        amenities: features([
            "Wide Blacktop Roads",
            "Water Supply",
            "Street Lights",
            "Open Drainage",
            "Parks & Open Spaces",
        ]),
        /* ---- Location advantage (client copy, refined) ----
           No distance is stated here that the sources do not carry;
           the measured distances live in `connectivity` below. */
        locationAdvantage: {
            heading: "Connected to the City. Designed for Peaceful Living.",
            intro:
                "The site is in the heart of the city rather than on its edge. Educational institutions, hospitals and shopping destinations are already established around Narava, and the layout itself sits back from the main road on a quiet residential stretch — close enough to everything, far enough from the noise of it.",
            /* The five location highlights on the client-approved
               poster, in its wording. Rendered as labelled highlights,
               never as proximity measurements.

               STILL NO DISTANCES. The poster names these landmarks and
               gives no figures, so none are published — the seven
               distances the old website carried (Simhachalam 3 km,
               International Airport 4 km, Pendurthi 10 km and the rest)
               remain unpublished, recorded only in the conflict note at
               the top of this entry. Naming a landmark is not the same
               claim as measuring the distance to it, and only the first
               is sourced.

               The mandal, district and GVMC jurisdiction still appear
               where they are documented facts rather than proximity
               claims: the quick-facts strip, the site-address block,
               the land schedule and the documentation table. */
            landmarks: [
                "Near NAD Junction",
                "Near Simhachalam Temple",
                "Near Visakha Airport",
                "Pendurthi",
                "High Growth Corridor",
            ],
        },

        /* ---- Master plan callouts ----
           The four things a buyer looks for in the drawing, listed
           beside it so the plan is readable before it is opened. Each
           is visible in the sanctioned layout itself. */
        masterPlanFacts: [
            { label: "Plots", value: "69, numbered 1 – 69" },
            { label: "Main Road", value: "40 ft wide" },
            { label: "Internal Roads", value: "30 ft wide" },
            { label: "Existing Road", value: "12 m wide" },
            { label: "Open Space", value: "Park areas" },
            { label: "Services", value: "Utility area" },
        ],
        /* ---- Plot information ----
           Everything here is read off the sanctioned layout the client
           supplied. The note is the important part: the master plan
           shows varying dimensions and nothing on this page may imply
           otherwise. */
        /* `plotInfo` was removed on 2026-09-09 at the client's
           instruction: its note read "Plot dimensions vary. Contact us
           to enquire about specific plot numbers and dimensions." and
           rendered as the callout under the master plan. The field is
           optional — ProjectDetail guards on `plotInfo?.note` — so the
           callout simply no longer renders. The same sentence was also
           the answer to a "What size are the plots?" FAQ below, and
           that pair went with it. */
        /* ---- Approval & documentation ----
           Facts and claims are separated on purpose. The first three
           rows are particulars the client supplied and that appear on
           the sanctioned layout. The fourth is the developer's own
           statement, labelled as such. */
        documents: [
            {
                label: "Layout Permission (L.P.) No.",
                value: "2/2026",
                note: "As supplied by Sri Alakananda Townships. Ask to see the sanctioned layout copy on your site visit.",
            },
            {
                label: "Survey Number",
                value: "Sy. No. 210/1P, Narava Village",
                note: "As recorded on the layout supplied by the developer.",
            },
            {
                label: "Jurisdiction",
                value: "GVMC Limits, Visakhapatnam District",
                note: "Pendurthi Mandal. This states which authority the land falls under — it is not, on its own, a statement that any authority has approved the layout.",
            },
            {
                label: "Total Extent",
                value: "5 Acres · 69 Plots",
                note: "Plots numbered 1 to 69 on the sanctioned layout, with park, open space and utility areas.",
            },
            {
                label: "Title",
                value: "Stated as clear by the developer",
                note: "This is the developer's own statement, reproduced as given. It is not an independent verification. Have the title and the land schedule checked by your own advocate before any payment.",
            },
        ],
        /* NO `connectivity`. The seven distances the official website
           publishes for this layout are not part of the client's
           confirmed data, and an attribution line under a table of
           kilometres does not undo the fact that a buyer has already
           read them as project facts. They are recorded in `verify`
           above and published nowhere.

           The section falls back to what IS confirmed: the location
           copy, the five landmark chips, the site address and the map.
           Restore this array only with distances the client confirms.

           (Other layouts keep their connectivity tables — those figures
           were verified against their own project pages and are not
           affected by this.) */

        /* ---- FAQ, written rather than generated ----
           projectSeo() derives a five-question set from a project's
           fields, which is right where the fields are all there is. This
           layout has confirmed data worth answering directly, and one
           question — plot dimensions — that has to be answered carefully
           rather than by formula.

           These exact strings are what the page renders AND what the
           FAQPage JSON-LD carries; src/data/seo.ts uses this array for
           both, so the markup can never describe an answer the page does
           not show. No question is asked here whose answer we do not
           have. */
        faqs: [
            {
                q: "Where is Sri Lakshmi Narasimha Nagar located?",
                a: "At Narava, in Pendurthi Mandal within GVMC limits, Visakhapatnam District, Andhra Pradesh. The nearest landmark is NAD Junction.",
            },
            {
                q: "How large is Sri Lakshmi Narasimha Nagar?",
                a: "The layout extends to 5 acres, on survey number 210/1P of Narava Village.",
            },
            {
                q: "How many plots are there?",
                a: "Sixty-nine. They are numbered 1 to 69 on the layout plan shown on this page.",
            },
            {
                q: "What is the status of the project?",
                a: "Ongoing. The layout is under development and plots are currently available.",
            },
            {
                q: "What is the L.P. number?",
                a: "L.P. No. 2/2026, as supplied by Sri Alakananda Townships. Ask to see the sanctioned layout copy on your site visit and have it verified independently before any payment.",
            },
            {
                /* Rewritten 2026-09-08 with the amenity list above. The
                   previous answer described blacktop roads, water supply,
                   street lights and open drainage as unconfirmed — it
                   would now contradict the amenity grid on the same page,
                   and this text is also the FAQPage JSON-LD, so the
                   contradiction would have been indexed. */
                q: "What amenities are confirmed at Sri Lakshmi Narasimha Nagar?",
                a: "Wide blacktop roads, water supply, street lights, open drainage, and parks and open spaces within the layout, as listed in the developer's project material. Please check the current stage of each on a site visit.",
            },
            {
                q: "How can I visit the site or enquire?",
                a: "Book a site visit from this page, message us on WhatsApp, or call +91 9848811433. Site visits are free and guided, and there is no obligation afterwards.",
            },
        ],

        legacySlugs: ["sri-narasimha-nagar"],
    },

    /* ==================== VIZIANAGARAM ==================== */
    {
        slug: "aero-connect",
        city: "vizianagaram",
        name: "AERO Connect",
        locality: "Bhogapuram",
        region: "Vizianagaram",
        mandal: "Pusapatirega Mandal",
        district: "Vizianagaram District",
        lpNo: "L.P.No.1/2024/1167/VMRDA/DPMS",
        /* Extent omitted — 3 Acres published, 2.5 on the client sheet,
           2.4700 in the official survey block. Three numbers, so none
           of them goes in the description. */
        seo: {
            title: "AERO Connect | Residential Plots near Bhogapuram",
            description:
                "AERO Connect — VMRDA approved residential plots at Kopperla near Bhogapuram, Vizianagaram. 27 plots adjacent to the 6-lane National Highway 16. L.P. No. 1/2024.",
        },
        /* CLIENT SHEET, Sep 2026 — agrees on the L.P. number, the
           27-plot count and the locality. Its 36×70 (280 Sq. Yds) example
           sits inside the published 169–460 range, so that example is
           published. Conflicts on extent (2.5 vs 3 Acres; the official
           survey block says 2.4700). See src/data/clientData.ts. */
        status: ["NEW", "VMRDA & AP RERA APPROVED"],
        cardStatus: "NEW VMRDA Approved",
        category: "ongoing",
        extent: "3 Acres",
        /* ⚠ TODO — CLIENT VERIFICATION REQUIRED: AERO Connect plot count
           ------------------------------------------------------------
           "Confirm whether the project should be marketed as 26
           residential plots or 27 total layout parcels."

           The client's approved layout poster numbers the residential
           plots 1 to 26 and labels parcel 27 "Amenity - 27". So the
           drawing shows 26 numbered residential plots plus one amenity
           parcel, while this field — and the site before 2026-09-08 —
           says 27.

           The value below is deliberately LEFT AS IT WAS. It is not
           silently reduced to 26, because whether 27 is a miscount or a
           deliberate count of all layout parcels is the client's call,
           not ours, and quietly changing a published plot count is
           exactly the kind of edit a buyer cannot audit.

           What DID change is the visible copy: the overview no longer
           says "27 plots", and instead states what the drawing shows —
           26 numbered residential plots and an amenity parcel marked 27.
           Nothing on the site offers parcel 27 for sale.

           STILL CARRYING 27, and reviewed rather than edited:
             · this field, which renders the "Plots 27" quick fact and
               the card figure;
             · the `seo.description` above ("27 plots adjacent to the
               6-lane National Highway 16");
             · the auto-derived project FAQ in src/data/seo.ts, which
               composes "3 Acres, developed as 27 plots." from this
               field and is shared by every project.
           All three follow this one value, so confirming the count
           fixes them together. */
        plots: "27 Plots",
        size: "169 - 460 Sq. Yds",
        type: "Plots",
        sourcePage: "?page_id=10977",
        surveyNumbers:
            "S.No. 168/9, 169/5B, 171/1Bp, 175/1 of Kopperla locality/village, Pusapatirega Mandal, Vizianagaram District, to an extent of 2.4700 Acres. F.L.P.No. 1/2024/1167/VMRDA/DPMS and L.P.No. 1/2024/1167/VMRDA/DPMS.",
        overview: [
            "AERO Connect is a VMRDA and AP RERA approved layout at Kopperla, Pusapatirega Mandal, near Bhogapuram — 3 acres laid out as plots from 169 to 460 square yards, adjacent to the 6-lane National Highway 16.",
            "The approved layout shows 26 numbered residential plots and an amenity parcel marked 27. The plots are served by 40-feet wide roads, with a park, a children's park and a utility area shown on the drawing, and the APSW Residential School standing alongside the layout. East, West, North and South facing plots are available.",
        ],
        highlights: features([
            "Adjacent to 6 Lane National Highway (NH-16)",
            "Bhogapuram Greenfield International Airport",
            "Easy access to Vizag, Srikakulam & Vizianagaram",
            "Superior Connectivity as per New VMRDA Master Plan",
        ]),
        /* ---- Amenities: FROM THE CLIENT LAYOUT POSTER, 2026-09-08 ----
           Only what the poster states in words or labels on the layout
           drawing. The client's instruction was that the site carry the
           poster's features and no others.

           REMOVED, and why — each was on the page before and is NOT
           stated on this poster:
             100% Complete Vastu            not mentioned anywhere
             Gated Community / Entrance Arch not mentioned
             Compound Wall for Entire Layout only a photo in the collage
             Avenue Plantation               trees are drawn, not stated
             Electricity Facility            only a street-light photo
             Pollution Free Environment      not mentioned
             24 Hours Security               not mentioned

           The bottom-left collage on the poster shows a compound wall, a
           road, a street light, a swimming pool and a play area. Those
           are marketing photographs, not a feature list — reading them
           as amenities is how a swimming pool this layout does not have
           would end up on the page. Nothing from the collage is here.

           "Sustainable Living" is the poster's tagline, not a feature. */
        amenities: features([
            "AP RERA",
            "VMRDA Approved",
            "40 Feet Wide Road",
            "Park",
            "Children's Park",
            "Spot Registration",
            "Bank Loan Facility",
        ]),
        /* ---- Location highlights: FROM THE POSTER ----
           The places and orientation the poster prints. NO DISTANCES
           here: the poster gives none. The measured drive times below in
           `connectivity` are separate, pre-existing published data and
           are left exactly as they were.

           "Towards Visakhapatnam" / "Towards Srikakulam" are the two
           arrows on the highway, nothing more. The school is described
           as standing alongside the layout, which is what the drawing
           shows — the poster does not say it belongs to the venture. */
        locationAdvantage: {
            landmarks: [
                "Bhogapuram @ International Airport",
                "National Highway connectivity",
                "Towards Visakhapatnam",
                "Towards Srikakulam",
                "APSW Residential School alongside the layout",
            ],
        },
        connectivity: [
            { place: "Greenfield Airport, Bhogapuram", distance: "10 min drive" },
            { place: "Miracle Software", distance: "10 min drive" },
            { place: "Dr. Reddy's Laboratories & Aurobindo Pharma", distance: "10 min drive" },
            { place: "Chintapalli Beach", distance: "15 min drive" },
            { place: "Bhogapuram Metro Corridor", distance: "15 min drive" },
            { place: "Oakridge International School", distance: "20 min drive" },
            { place: "Vizianagaram", distance: "20 min drive" },
            { place: "Dr. B.R. Ambedkar University & Engg. College", distance: "25 min drive" },
        ],
    },
    {
        slug: "ramabhanam",
        city: "vizianagaram",
        name: "Ramabhanam",
        locality: "Gotlam",
        region: "Vizianagaram",
        mandal: "Bondapalli Mandal",
        district: "Vizianagaram District",
        lpNo: "L.P.No.23/2022/1167/VMRDA/DPMS",
        status: ["NEW", "VMRDA & AP RERA APPROVED"],
        cardStatus: "NEW VMRDA Approved",
        category: "ongoing",
        extent: "7 Acres",
        plots: "88 Plots",
        size: "150 - 400 Sq. Yds",
        type: "Plots",
        sourcePage: "?page_id=7195",
        surveyNumbers:
            "Survey No. 17 Part, Ayyannagraharam Village, Bondapalli Mandal, Vizianagaram District, to an extent of 7 Acres. File No. 1167/0030/LP/VMRDA/2022/Mortgage, F.L.P.No. 23/2022/1167/VMRDA/DPMS and L.P.No. 23/2022/1167/VMRDA/DPMS — Visakhapatnam Metropolitan Region Development Authority.",
        overview: [
            "Ramabhanam is a VMRDA and AP RERA approved residential layout at S.No. 17 part of Ayyannagraharam Village, Bondapalli Mandal, Vizianagaram District (L.P. No. 23/2022).",
            "The layout features 40-feet blacktop roads, a 180-feet proposed road approach, gated community with an attractive arch, compound wall with total layout, concrete drainage facility, electricity with street lighting, 100% vaasthu and clear title, avenue plantation & children's parks, spot registrations and bank loan facility.",
        ],
        highlights: features([
            "VMRDA Approved Layout",
            "AP RERA Approved Layout",
            "180 Feet Proposed Road",
            "1 km from Ring Road",
            "1 km from Gotlam Highway",
            "10 min to JNTU University",
            "10 min to Medical College",
            "10 min to Collectorate",
            "15 min to RTC Complex & Rly Station",
            "20 min to Intern. Airport",
            "Near to 400 Acres YSR Colony",
            "Near to Gotlam Railway Station",
            "Near to 5th Battalion Police Station",
            "Nearby Industries",
            "Near to Andhra University",
            "Near to Central Tribal University",
            "Near to Centurion University",
        ]),
        amenities: features([
            "Gated Community, Attractive Arch",
            "Compound Wall with Total Layout",
            "40 Feet Blacktop Roads",
            "Electricity with Street Lighting",
            "100% Vaasthu and Clear Title",
            "Concrete Drainage Facility",
            "Avenue Plantation & Children Parks",
            "Spot Registrations",
            "Bank Loans Available",
        ]),
        locationAdvantage: {
            landmarks: [
                "1 km from Ring Road",
                "1 km from Gotlam Highway",
                "10 min to JNTU University",
                "10 min to Medical College",
                "10 min to Collectorate",
                "15 min to RTC Complex & Rly Station",
                "20 min to Intern. Airport (15 km)",
                "Near to 400 Acres YSR Colony",
                "Near to Gotlam Railway Station",
                "Near to 5th Battalion Police Station",
                "Nearby Industries",
                "Near to Andhra University",
                "Near to Central Tribal University",
                "Near to Centurion University",
            ],
        },
        connectivity: [
            { place: "Ring Road", distance: "1 km" },
            { place: "Gotlam Highway", distance: "1 km" },
            { place: "JNTU University", distance: "10 min" },
            { place: "Medical College", distance: "10 min" },
            { place: "Collectorate", distance: "10 min" },
            { place: "RTC Complex & Rly Station", distance: "15 min" },
            { place: "International Airport", distance: "20 min (15 km)" },
        ],
        masterPlanFacts: [
            { label: "Main Road", value: "180 Feet Proposed Road" },
            { label: "Internal Roads", value: "40 Feet Blacktop Roads" },
            { label: "Location", value: "S.No. 17 Part, Ayyannagraharam Village" },
            { label: "Approval", value: "VMRDA & AP RERA Approved (L.P. No. 23/2022)" },
        ],
        youtubeId: "o9YBVwnMAF8",
    },
    {
        slug: "royal-resorts",
        city: "vizianagaram",
        name: "Royal Resorts",
        locality: "Nellimarla",
        region: "Vizianagaram",
        mandal: "Gurla Mandal",
        district: "Vizianagaram District",
        lpNo: "L.P.No.47/2021/1167/VMRDA/DPMS",
        seo: {
            title: "Royal Resorts | Residential Plots in Nellimarla",
            description:
                "Royal Resorts — VMRDA approved residential plots at Nellimarla, Vizianagaram. 11.50 acres, 120 plots, L.P. No. 47/2021, with club house, pool and parks.",
        },
        /* CLIENT SHEET, Sep 2026 — the only one of the six with nothing
           in dispute: L.P. number, 11.50-acre extent, 120-plot count and
           locality all agree. Its 30×50 (167 Sq. Yds) example is the floor
           of the published 167–655 range, so that example is published. */
        status: ["NEW", "VMRDA & AP RERA APPROVED"],
        cardStatus: "NEW VMRDA Approved",
        category: "ongoing",
        extent: "11.50 Acres",
        plots: "120 Plots",
        size: "167 - 655 Sq. Yds",
        type: "Plots",
        sourcePage: "?page_id=7659",
        surveyNumbers:
            "Survey No. 58/3, 4A, 4B, 5A, 5B, 6A, 6B, 7, 8A, 8B, 9A, 9B, 10, 11, 12, 35/A, 35Bp; 59/4p, 8, 11p, 12p, 13, 14, 15, 16, 17, 18, 19, 20, 21p, 22, 23p, 24, 25, 26, 27, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42 of Solipisomarajupeta Village, Gurla Mandal, Vizianagaram District, to an extent of 11.53 Acres. File No. 1167/0050/LP/VMRDA/2021/Mortgage, F.L.P.No. 47/2021/1167/VMRDA/DPMS and L.P.No. 47/2021/1167/VMRDA/DPMS — Visakhapatnam Metropolitan Region Development Authority.",
        overview: [
            "Royal Resorts is a VMRDA and AP RERA approved layout at Solipisomarajupeta Village, Gurla Mandal, near Nellimarla in Vizianagaram District — 11.50 acres laid out as 120 plots from 167 to 655 square yards.",
            "The approved layout is planned around 40-feet wide roads, with utility areas and a commercial parcel marked on the drawing. North, South, East and West facing plots are available.",
        ],
        highlights: features([
            "VMRDA Approved Layout",
            "Engineering & Medical College",
            "Govt. Polytechnic College",
            "Govt. Junior College",
            "Near M.R. P.G. & Law College",
            "Near Nellimarla Town",
            "Near MRO Office & Police Station",
            "Near Railway Station & Bus Stop",
            "Near Ramatheertham",
        ]),
        /* ---- Amenities: FROM THE CLIENT LAYOUT POSTER, 2026-09-08 ----
           Only what the poster's layout drawing actually labels. The
           poster carries no "LAYOUT FEATURES" list of the kind the
           Highway City and AERO Connect posters have, so the only
           features it supports are the ones drawn and named on the
           plan itself: the roads and the utility areas.

           VMRDA and AP RERA are NOT listed here. They are approvals,
           not amenities, and they already appear as credentials in
           `status`, `highlights` and the documentation section.

           ⚠ REMOVED, and every one of them needs a client ruling —
           see the TODO below. Each came from the official project page
           (sourcePage ?page_id=7659), not from nowhere, but none is
           visible on this poster:
             Beautiful Arch with Blacktop Roads
             24X7 Security & Cameras
             Clear Title & Perfect Vaastu
             Maintained by Agriculture Experts
             Club House
             Children Park
             Swimming Pool
             Avenue Plantation
             Total Venture Boundary Wall with Security
             Green House

           ⚠ TODO — CLIENT VERIFICATION REQUIRED: Royal Resorts amenities
           "The ten amenities previously published for Royal Resorts —
           club house, swimming pool, children's park, green house,
           24x7 security and cameras, boundary wall, avenue plantation,
           arch and blacktop roads, agriculture-expert maintenance,
           clear title and vaastu — are not shown on the supplied
           layout poster. Confirm whether they are still current for
           this layout. They were removed from the page pending that
           confirmation and can be restored verbatim."

           ⚠ RELATED, NOT FIXED: `seo.description` above still reads
           "...with club house, pool and parks". It is the meta
           description Google shows, and it now describes amenities the
           page no longer lists. Left alone deliberately rather than
           silently rewritten — it moves with the ruling above. */
        amenities: features([
            "40 Feet Wide Roads",
            "Utility Area",
        ]),
        /* ---- Location highlights: FROM THE POSTER ----
           Only the two road directions the layout drawing marks with
           confidence. NO DISTANCES — the poster prints none.

           DELIBERATELY NOT PUBLISHED, and why:
             · "Ramanarayanam" and "PROPOSED STEEL PLANT" are captioned
               promotional photographs on the poster, not landmarks
               plotted against this layout. A chip in a location row
               reads as "this is near you", which neither photograph
               supports. The steel plant is in any case labelled
               PROPOSED and must never be shown as existing.
             · The aircraft and railway-station images are decoration;
               no airport or station distance is inferred from them.
             · Two further road labels read as "GOPALAPATNAM ROAD" and
               "GVMC BYPASS ROAD". Both name Visakhapatnam features
               (GVMC is the Greater Visakhapatnam Municipal Corporation)
               on a layout the verified data places in Gurla Mandal,
               Vizianagaram District. Rather than guess at a misreading
               or publish a geography that may be wrong, they are left
               out — see the TODO below. */
        locationAdvantage: {
            landmarks: [
                "Towards Vizianagaram Town",
                "Towards Somaraju Peta",
            ],
        },
        /* ⚠ TODO — CLIENT VERIFICATION REQUIRED: Royal Resorts poster
           readings that could not be resolved from the image alone.

           1. "Confirm the two road labels on the south and east edges
              of the layout. They read as 'Gopalapatnam Road' and 'GVMC
              Bypass Road', which are Visakhapatnam names, while the
              verified survey schedule places this layout in Gurla
              Mandal, Vizianagaram District."

           2. "Confirm the saleable plot count. The drawing numbers
              parcels to 120, matching the published 120-plot figure,
              but it also marks parcels as UTILITY and one as
              COMMERCIAL within that numbering — so the number of
              saleable residential plots may be fewer than 120. The
              published count is unchanged pending this."

           3. "Confirm what the 'MORTGAGED PLOTS' blocks denote. The
              drawing labels four blocks that way, and the layout's own
              file number (1167/0050/LP/VMRDA/2021/Mortgage) carries the
              same word. Nothing about it is published, because
              treating those plots as freely available — or explaining
              the label without knowing — would both be inventions." */
        connectivity: [
            { place: "500-Bed Hospital", distance: "5 min drive" },
            { place: "Vizianagaram Town", distance: "10 min drive" },
            { place: "Bhogapuram International Airport", distance: "15 km" },
        ],
    },
    {
        slug: "sri-sai-nivas",
        city: "vizianagaram",
        name: "Sri Sai Nivas",
        locality: "Korukonda",
        region: "Vizianagaram",
        mandal: "Vizianagaram Mandal",
        district: "Vizianagaram District",
        lpNo: "L.P.No.55/2018/VUDA",
        status: ["VUDA APPROVED"],
        cardStatus: "VUDA Approved",
        category: "completed",
        extent: "32 Acres",
        plots: "371 Plots",
        size: "90 - 400 Sq. Yds",
        type: "Plots",
        sourcePage: "?page_id=9394",
        surveyNumbers:
            "Sy.Nos. 80, 81, 82, B3 part of Attada Village, Jami Mandal and Sy.No. 165 part of Korukonda Village, Vizianagaram Mandal & District. L.P.No. 55/2018/VUDA — Visakhapatnam Metropolitan Region Development Authority.",
        overview: [
            "Sri Sai Nivas is a VUDA approved layout near Korukonda Village, Vizianagaram District — 32 acres laid out as 371 plots from 90 to 400 square yards, with great connectivity to National Highway 26.",
            "The approved layout is planned with 40-feet black top roads and 30-feet wide roads, two entrances and an arch, a modern concrete drainage system with an underground pipeline, an overhead water tank of 1.5 lakh litres, and fruits and mango plantation. A function hall, a children's park and open areas are marked on the drawing. East, West, North and South facing plots.",
        ],
        highlights: features([
            "VUDA Approved Layout",
            "Near Bhogapuram Greenfield International Airport",
            "Superior Connectivity as per New VMRDA Master Plan",
        ]),
        /* ---- Amenities: FROM THE CLIENT LAYOUT POSTER, 2026-09-08 ----
           The nine entries printed in the poster's "AMENITIES" panel, in
           its own wording and order, followed by the three parcels the
           layout drawing itself labels — the function hall, the
           children's park and the open areas.

           Two of the nine were missing from the brief that came with the
           poster and are included because the panel prints them: "Two
           Entrances & One Arch" and "Under Ground Pipe Line System".

           REMOVED — on the old list, absent from this poster:
             Gated Community
             Attractive Arch          → poster says "Two Entrances & One Arch"
             Compound Wall
             Avenue Plantation & Children Parks
                                      → poster says fruits/mango plantation,
                                        and the park is a drawing label
             Spot Registrations
             Bank Loans Available

           "100% Vaasthu and Clear Title" is published here because this
           client poster prints it in its amenity panel — the same basis
           on which it is published for Alakananda Highway City, and the
           same reason it stays unpublished for Ramabhanam, whose
           material does not. Confirmation is per project. */
        amenities: features([
            "100% Vaasthu and Clear Title",
            "Modern Concrete Drainage System",
            "Electricity with Street Lighting",
            "40 Feet Black Top Roads",
            "Two Entrances & One Arch",
            "Under Ground Pipe Line System",
            "Fruits Plantation",
            "Mango Plantation",
            "Overhead Water Tank 1.5 lakh Litres",
            "Function Hall",
            "Children Park",
            "Open Area",
        ]),
        /* ⚠ TODO — CLIENT VERIFICATION REQUIRED: Sri Sai Nivas
           Read off the layout poster on 2026-09-08 and NOT applied,
           because each needs the client to rule.

           1. "Confirm the published plot-size range. This entry
              publishes 90 - 400 Sq. Yds. The poster's own plot-size
              table lists seven sizes — 65×75 (542), 60×75 (500), 40×60
              (267), 30×45 (150), 20×40 (89), 18×45 (90) and 18×36 (72)
              Sq. Yds — so four of them fall outside the published
              range, at both ends. The range is left unchanged rather
              than widened to 72 - 542 on our own reading."

              Because of that conflict the seven dimensions are also NOT
              added to src/data/plotSizeExamples.ts. That file's rule is
              that an example is published only where it agrees with the
              range the project already shows, and scripts/seo-check.mjs
              asserts the file matches the client record exactly. Adding
              them now would print two different answers to one question
              and would fail the build check.

           2. "Confirm whether a Guest House belongs to this layout. The
              brief listed one; the poster's drawing labels a FUNCTION
              HALL and no guest house, so the function hall is what is
              published."

           3. "The poster's stamp reads VUDA — 'APPROVED VUDA LAYOUT,
              LP No. 55/2018'. The brief described it as VMRDA approved.
              The existing VUDA wording matches the poster and the
              survey schedule and is unchanged." */
        connectivity: [
            { place: "Korukonda Sainik School", distance: "2 km" },
            { place: "Chinnapuram Jn.", distance: "10 min" },
            { place: "Vizag International School", distance: "10 min" },
            { place: "National Highway", distance: "15 min" },
        ],
        youtubeId: "2aGWbhAQzJI",
        legacySlugs: ["sai-nivas"],
    },
    {
        slug: "sri-shanti-nivas",
        city: "vizianagaram",
        name: "Sri Shanti Nivas",
        locality: "Duppada",
        region: "Vizianagaram",
        district: "Vizianagaram District",
        lpNo: "L.P.No.82/2015/VUDA",
        status: ["VUDA APPROVED"],
        cardStatus: "VUDA Approved",
        category: "completed",
        extent: "11.8 Acres",
        plots: "154 Plots",
        size: "150 - 400 Sq. Yds",
        type: "Plots",
        sourcePage: "?page_id=10112",
        surveyNumbers:
            "Survey No. 129P / 132P Part, Duppada locality/village, Siriyalapeta Village, Vizianagaram District, to an extent of 11.8 Acres. L.P.No. 82/2015/VUDA — Visakhapatnam Metropolitan Region Development Authority.",
        overview: [
            "Sri Shanti Nivas is a VUDA approved layout at Duppada, near Siriyalapeta Village, Vizianagaram District — 11.8 acres with 154 plots from 150 to 400 square yards (plotting ranges from 71.11 to 555.55 Sq. Yds), close to Vizianagaram town and National Highway 26.",
            "The layout features 40-feet and 30-feet wide internal roads, open space areas, a tank, a compound wall with arch, water pipeline, jogging track, children's play area, avenue plantation and electricity, on clear title. East, West, North and South facing plots.",
        ],
        highlights: features([
            "VUDA Approved Layout",
            "Walkable to Astalakshmi Temple",
            "Near to National Highway",
            "Very close to banks, hotels, hospitals and theatres",
        ]),
        amenities: features([
            "Compound Wall with Arch",
            "Water Pipeline",
            "Jogging Track",
            "Children Play Area",
            "Clear Title",
            "40 Feet Black Top Roads",
            "Electricity",
            "Avenue Plantation",
        ]),
        connectivity: [
            { place: "New 220 Feet Ring Road", distance: "1.5 km" },
            { place: "VUDA Colony", distance: "2 km" },
            { place: "R&B Junction", distance: "3 km" },
            { place: "Vizianagaram Collector Office", distance: "3.5 km" },
        ],
        masterPlanFacts: [
            { label: "Total Plots", value: "154 Plots" },
            { label: "Internal Roads", value: "40 ft & 30 ft Wide Roads" },
            { label: "Open Space", value: "Open Space Areas & Tank" },
            { label: "Approval", value: "VUDA Approved (L.P. No. 82/2015)" },
        ],
        youtubeId: "fFyYWc3L-Kw",
    },
    {
        /* Not in the official header menu, so it stays off ours too —
           it is listed on the official homepage project grid only. */
        slug: "vrindhavan-layout",
        city: "vizianagaram",
        name: "Vrindhavan Gunupuru Layout",
        menuLabel: "Vrindhavan",
        locality: "Gunupuru, Denkada",
        region: "Vizianagaram",
        district: "Vizianagaram District",
        lpNo: "L.P.No.28/2025/1167/VMRDA/DPMS",
        /* Neither extent nor plot size appears in this description —
           both are in dispute. The L.P. number, the plot count and the
           Ring Road adjacency are not. */
        seo: {
            title: "Vrindhavan Gunupuru Layout | Plots in Vizianagaram",
            description:
                "Vrindhavan Gunupuru Layout — VMRDA and AP RERA approved residential plots at Gunupuru, Denkada, Vizianagaram. 36 plots adjacent to the Ring Road. L.P. No. 28/2025.",
        },
        /* CLIENT SHEET, Sep 2026 — agrees on the L.P. number, the
           36-plot count and the locality. Conflicts on extent (2.7581 vs
           2.5 Acres), on the plot-size range (150–406 vs 167–400) and —
           seriously — on the SURVEY NUMBERS: 144/1, 2P, 3, 4, 8, 9, 10P &
           11 against the published S.No. 83p, 84p and 1p. Those are not
           variants of each other; one of them is different land. Nothing
           applied. See DATA_CONFLICTS in src/data/clientData.ts. */
        status: ["NEW", "VMRDA & AP RERA APPROVED"],
        cardStatus: "NEW VMRDA Approved",
        category: "ongoing",
        extent: "2.5 Acres",
        plots: "36 Plots",
        size: "167 - 400 Sq. Yds",
        type: "Plots",
        inMenu: false,
        sourcePage: "?page_id=11439",
        surveyNumbers:
            "S.No. 83p & 84p of Gunupuru Village and S.No. 1p of Gunupuru Denkada locality/village, Vizianagaram Mandal, Vizianagaram District. F.L.P.No. 28/2025/1167/VMRDA/DPMS and L.P.No. 28/2025/1167/VMRDA/DPMS. (Total extent left blank in the official survey block; the venture extent is 2.5 acres.)",
        overview: [
            "Vrindhavan Gunupuru Layout is a VMRDA and AP RERA approved plotted development near Gunupuru, Denkada, Vizianagaram — 2.5 acres laid out as 36 plots from 167 to 400 square yards, adjacent to the Ring Road.",
            "A Vaastu-completed layout with 40 and 30 feet blacktop roads, avenue plantation, a designed entrance arch and compound wall around the entire layout, children's play area, landscape parks and electricity, with great connectivity to the 6-lane National Highway.",
        ],
        highlights: features([
            "Adjacent to Ring Road",
            "Bhogapuram Greenfield International Airport",
            "Superior Connectivity as per New VMRDA Master Plan",
        ]),
        amenities: features([
            "VMRDA and AP RERA Approved Layout",
            "100% Complete Vastu",
            "Gated Community and Designed Entrance Arch",
            "Bank Loan Facility & Spot Registration",
            "40 & 30 Feet Blacktop Roads",
            "Compound Wall for Entire Layout",
            "Children's Play Area",
            "Landscape Parks",
            "Avenue Plantation",
            "Electricity Facility",
            "Pollution Free Environment",
        ]),
        connectivity: [
            { place: "Vizianagaram Ring Road, Denkada Petrol Bunk", distance: "5 min" },
            { place: "Multi-speciality Hospital", distance: "5 min" },
            { place: "School, Dasannapeta SRO Office", distance: "7 min" },
            { place: "Vizianagaram Fort Rly. Station & Bus Station", distance: "7 min" },
            { place: "Bhogapuram International Airport", distance: "20 min" },
        ],
    },
];

/* ---------- Derived, normalised project list ---------- */
export const PROJECTS: Project[] = RAW_PROJECTS.map((project): Project => {
    /* The location line shown everywhere a project is listed: the
       published locality plus the district from the project's own
       record ("Tallapalem, Anakapalli District"). `district` is the
       survey-backed district, so Sai Vijaya Phase-3 reads Vizianagaram
       District even though the menus group it under Visakhapatnam —
       see the header note, conflict (4). */
    const address = `${project.locality}, ${project.district ?? `${project.region} District`}`;
    /* The map search keeps the locality + region query it has always
       used, so no pin moves. */
    const mapQuery = encodeURIComponent(`${project.locality}, ${project.region}, Andhra Pradesh`);
    /* The card / hero photograph comes from src/data/media.ts, keyed by
       slug — this file owns project facts, that file owns imagery. */
    const image = projectImage(project.slug);

    /* Documentary assets — master plan, before/after, site gallery,
       brochure. Always the same shape, every slot null until the
       client supplies the file, so a page can read `assets.masterPlan`
       without guarding and render the awaiting-asset frame when it is
       empty. Owned by src/data/media.ts. */
    const assets = projectAssetsFor(project.slug);

    /* Gallery precedence: an explicit list on the entry, then real
       site photography from the asset table, then the fallback of the
       card photograph plus the video still. A project with no
       photography therefore still has a gallery rather than a gap. */
    const assetGallery = assets.gallery
        .map((photo) => photo?.src)
        .filter((src): src is string => Boolean(src));

    const gallery =
        project.gallery ??
        (assetGallery.length
            ? assetGallery
            : [image, project.youtubeId ? youtubeThumbnail(project.youtubeId) : null].filter(
                  (src): src is string => Boolean(src)
              ));

    /* The approving-authority line shown on the card ("VMRDA & AP RERA
       APPROVED", "VUDA APPROVED", "VMRDA & AP RERA PROPOSED"…) is the
       entry already present in `status`, not a new label. */
    const approval =
        project.status.find((label) => /APPROV|PROPOS/i.test(label)) ?? null;

    /* Site address line: locality, mandal (where published), district. */
    const siteAddress = [
        project.locality,
        project.mandal,
        project.district ?? `${project.region} District`,
        "Andhra Pradesh",
    ]
        .filter(Boolean)
        .join(", ");

    return {
        ...project,
        image,
        assets,
        approval,
        badge: CATEGORY_BADGE[project.category],
        menuLabel: project.menuLabel ?? project.name,
        inMenu: project.inMenu ?? true,
        address,
        siteAddress,
        /* Optional editorial blocks. Declared here so every project
           carries the key and a page can test it instead of testing
           whether the key exists — a section with no data hides
           itself rather than rendering an empty shell. */
        eyebrow: project.eyebrow ?? null,
        tagline: project.tagline ?? null,
        landmark: project.landmark ?? null,
        jurisdiction: project.jurisdiction ?? null,
        plotInfo: project.plotInfo ?? null,
        masterPlanFacts: project.masterPlanFacts ?? null,
        locationAdvantage: project.locationAdvantage ?? null,
        documents: project.documents ?? null,
        /* Claims go through the same icon mapper as amenities, so the
           two blocks read as the same kind of information — the
           difference between them is stated in words on the page, not
           smuggled in through a different visual language. */
        amenityClaims: project.amenityClaims ? features(project.amenityClaims) : null,
        whyThisProject: project.whyThisProject ?? null,
        connectivityNote: project.connectivityNote ?? null,
        seo: project.seo ?? null,
        faqs: project.faqs ?? null,
        /* Example plot dimensions from the client sheet, but ONLY where
           they agree with `size` above — the filtering happens in
           src/data/clientData.ts, not here. A layout whose example
           contradicts its published range gets null and shows nothing. */
        plotSizeExamples: PLOT_SIZE_EXAMPLES[project.slug] ?? null,
        path: `/projects/${project.city}/${project.slug}`,
        cityName: CITY_NAMES[project.city],
        plots: project.plots ?? null,
        size: project.size ?? null,
        surveyNumbers: project.surveyNumbers ?? null,
        overview: project.overview,
        highlights: project.highlights ?? [],
        amenities: project.amenities ?? [],
        connectivity: project.connectivity ?? null,
        gallery,
        mapEmbedUrl: `https://www.google.com/maps?q=${mapQuery}&output=embed`,
        mapLinkUrl: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
    };
});

/* ---------- Lookups & helpers ---------- */
const PROJECT_INDEX = new Map(PROJECTS.map((project) => [project.path, project]));

export const getProject = (city: string, slug: string): Project | null =>
    PROJECT_INDEX.get(`/projects/${city}/${slug}`) ?? null;

/** A project the caller KNOWS exists — a page built around it, or a
 *  route that has already answered 404 for an unknown pair. Throws
 *  rather than rendering a page with every field missing. */
export const requireProject = (city: string, slug: string): Project => {
    const project = getProject(city, slug);
    if (!project) throw new Error(`No project at /projects/${city}/${slug}`);
    return project;
};

// Old single-segment URLs (/projects/:slug) -> canonical two-segment path.
export const LEGACY_PROJECT_PATHS = PROJECTS.reduce<Record<string, string>>((acc, project) => {
    acc[project.slug] = project.path;
    (project.legacySlugs ?? []).forEach((legacy) => {
        acc[legacy] = project.path;
    });
    return acc;
}, {});

/* Two-segment URLs that used to be right and no longer are, because a
   project moved city once its district was checked against the official
   project page. Kept so an existing link or bookmark still lands. */
export const LEGACY_PROJECT_CITY_PATHS: Record<string, string> = {
    "/projects/visakhapatnam/vrindhavan-layout":
        "/projects/vizianagaram/vrindhavan-layout",
    /* Slug renamed to carry the layout's full name, so the URL matches
       the H1 and the title. The old path 301s rather than 404-ing. */
    "/projects/visakhapatnam/sri-narasimha-nagar":
        "/projects/visakhapatnam/sri-lakshmi-narasimha-nagar",
};

// Cities in menu order, each with the projects shown in the mega-menu.
export const MENU_GROUPS = CITIES.map((city) => ({
    ...city,
    projects: PROJECTS.filter((p) => p.city === city.slug && p.inMenu),
})).filter((group) => group.projects.length > 0);

/* ---------- Location discovery ----------
   The home page's "Where We Build" section. One entry per district,
   with the figures COUNTED off the entries above rather than written
   by hand — add a project and the district it belongs to updates
   itself. `localities` is the list of places the company actually has
   a layout in, which is what a buyer scans for.

   The lead photograph is borrowed from the district's first project,
   so this section never needs an image of its own and can never show
   a picture of somewhere the company does not build. */
export const LOCATION_GROUPS = CITIES.map((city) => {
    const projects = PROJECTS.filter((project) => project.city === city.slug);

    return {
        ...city,
        count: projects.length,
        image: projects[0]?.image ?? null,
        localities: [...new Set(projects.map((project) => project.locality.split(",")[0].trim()))],
        selling: projects.filter((project) => project.category === "ongoing").length,
    };
}).filter((group) => group.count > 0);

/* ---------- Ind. Houses menu ----------
   The Ind. Houses page is the canonical destination for the
   individual-house development, so the header dropdown points there
   rather than at the project detail page. If a second individual-house
   project is ever added it will need its own page before this path
   stops being right for every entry. */
export const IND_HOUSES_PATH = "/projects/independent-houses";

export const IND_HOUSES_MENU_GROUPS = CITIES.map((city) => ({
    ...city,
    houses: PROJECTS.filter(
        (p) => p.city === city.slug && p.type === "Ind. Houses"
    ).map((project) => ({
        key: project.slug,
        label: project.housesMenuLabel ?? project.name,
        locality: project.address,
        path: project.path,
    })),
})).filter((group) => group.houses.length > 0);

export const getRelatedProjects = (project: Project, limit: number = 3): Project[] => {
    const sameCity = PROJECTS.filter(
        (p) => p.city === project.city && p.slug !== project.slug
    );
    const otherCities = PROJECTS.filter(
        (p) => p.city !== project.city && p.slug !== project.slug
    );
    return [...sameCity, ...otherCities].slice(0, limit);
};

/* Projects for one lifecycle stage, in the order they appear above. */
export const getProjectsByCategory = (category: ProjectCategory): Project[] =>
    PROJECTS.filter((project) => project.category === category);

// Individual-house developments — the optional Housing section on /projects.
export const HOUSING_PROJECTS = PROJECTS.filter(
    (project) => project.type === "Ind. Houses"
);

/* Featured projects displayed on the homepage.
   Six, in a three-across grid: enough to show the range of extents,
   districts and lifecycle stages without turning the home page into
   the projects listing. Sri Lakshmi Narasimha Nagar leads because it
   is the layout currently selling inside the city. */
export const FEATURED_PROJECT_SLUGS = [
    "sri-lakshmi-narasimha-nagar",
    "highway-city",
    "aero-connect",
    "royal-resorts",
    "vrindhavan-layout",
    "ramabhanam",
];

export const FEATURED_PROJECTS: Project[] = FEATURED_PROJECT_SLUGS.map((slug) =>
    PROJECTS.find((p) => p.slug === slug)
).filter((project): project is Project => Boolean(project));

/* ============================================================
   COMPANY STATISTICS — counted from the data above, not asserted.

   The official site publishes no company-level statistics: no
   years-in-business figure, no customer count, no square-footage
   developed, no project totals. The numbers that used to sit in
   the home page stats strip ("15+ Years", "1,500+ Happy Customers",
   "5M+ Sq.ft. Developed Land", "25+ Premium Projects", "20+
   Upcoming Projects") appear nowhere on srialakanandatownship.in
   and could not be verified anywhere official — on a property site
   that is a fabricated statistic, so they are gone.

   What replaces them is arithmetic over the verified project data:
   every figure below is a sum or count of numbers published on the
   official project pages, and moves on its own the moment a project
   entry changes. Where a project does not publish a plot count, it
   simply contributes nothing — which is why the plot and acreage
   figures are floors ("+"), never estimates.
   ============================================================ */
const parseLeadingNumber = (value: string | null | undefined): number =>
    value ? Number.parseFloat(String(value).replace(/[^\d.]/g, "")) || 0 : 0;

const TOTAL_ACRES = PROJECTS.reduce(
    (sum, project) => sum + parseLeadingNumber(project.extent),
    0
);

const TOTAL_UNITS = PROJECTS.reduce(
    (sum, project) => sum + parseLeadingNumber(project.plots),
    0
);

/** Round down to the nearest step, so "+" is always literally true. */
const floorTo = (value: number, step: number): number => Math.floor(value / step) * step;

export const COMPANY_STATS = [
    {
        value: `${PROJECTS.length}`,
        label: "Approved & Proposed Layouts",
    },
    {
        value: `${floorTo(TOTAL_ACRES, 10)}+ Acres`,
        label: "Total Land Extent",
    },
    {
        value: `${floorTo(TOTAL_UNITS, 100).toLocaleString("en-IN")}+`,
        label: "Plots & Houses Planned",
    },
    {
        value: `${CITIES.length}`,
        label: "Districts in North Andhra",
    },
];
