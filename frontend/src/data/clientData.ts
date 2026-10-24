import type { PlotSizeExamples } from "../types/project";

/* ============================================================
   CLIENT PRODUCT SHEETS — September 2026
   Sri Alakananda Townships Pvt. Ltd.

   WHAT THIS FILE IS
   -----------------
   The product knowledge the client's team supplied directly in
   September 2026, recorded VERBATIM, for six developments. It is a
   SOURCE RECORD, not a publishing surface.

   src/data/projects.ts is still the single source of truth for what
   the website says. This file is the second source that feeds it,
   kept separate for one reason: almost none of it can be published
   as-is, and mixing verified page data with unverified sales-team
   notes in the same object is how an unverified figure ends up on a
   page six months later because nobody could tell them apart.

   WHY IT IS NOT SIMPLY MERGED
   ---------------------------
   Three kinds of field arrive together in a team-leader sheet:

     1. Facts that agree with the published project page.
        Nothing to do — the page already says it.

     2. Facts that CONFLICT with the published page.
        Recorded in DATA_CONFLICTS below, published NOWHERE, and
        resolved by a human with the actual documents. A layout's
        extent and survey numbers are what a sale deed is written
        from; picking the newer number because it is newer is not a
        resolution, it is a coin toss with someone's money.

     3. Commercial and availability figures — government value,
        booking amount, vacant count, loan providers, maximum loan.
        These move weekly, they are quoted to buyers by a person who
        knows the current position, and a stale one on a public page
        is a promise the company did not mean to make. They are
        recorded here and rendered nowhere.

   WHAT ACTUALLY REACHES THE SITE FROM THIS FILE
   ---------------------------------------------
   One thing: `plotSizes`, and only for the three layouts where the
   client's example dimensions AGREE with the plot-size range the
   project page already publishes. See PUBLISHABLE_PLOT_SIZES.

   HOW TO PROMOTE A FIELD
   ----------------------
   Confirm it with the client against a document, move the value
   into the project's entry in src/data/projects.ts, and delete it
   from the `unverified` block here. Nothing is promoted by editing
   a status string in this file — the status describes reality, it
   does not create it.
   ============================================================ */

/* ---------- Verification vocabulary ----------
   One closed set, so a status can be filtered on rather than read. */
export const VERIFICATION = {
    /** Agrees with the published project page. Safe to publish. */
    CONFIRMED: "confirmed",
    /** Only the client's sales material says it. Not published. */
    NEEDS_VERIFICATION: "client-supplied-needs-verification",
    /** Contradicts the published page. Not published, human decides. */
    CONFLICT: "conflicts-with-published-data",
    /** Asked for, not supplied. */
    MISSING: "missing",
};

/* ============================================================
   THE SHEETS — verbatim, keyed by the slug in projects.ts.

   `raw` holds exactly what was written on the sheet, including its
   own spelling and punctuation, so nothing is lost in transcription
   and a later correction can be checked against what we were given.
   ============================================================ */
type VerificationStatus = (typeof VERIFICATION)[keyof typeof VERIFICATION];

/** One supplied product sheet. `raw` is the sheet verbatim; the other
 *  blocks record what was checked against the published page. Sheets
 *  differ in which of those blocks they carry, hence the open tail. */
interface ClientSheet {
    suppliedOn: string;
    source: string;
    raw: Record<string, string>;
    agrees?: string[];
    plotSizes?: PlotSizeExamples & { status: VerificationStatus };
    [block: string]: unknown;
}

export const CLIENT_SHEETS: Record<string, ClientSheet> = {
    "royal-resorts": {
        suppliedOn: "2026-09",
        source: "Client team-leader product sheet",
        raw: {
            name: "Royal Resorts",
            approvals: "VMRDA, Approved.",
            lpNo: "47/2021",
            area: "Nellimarla, Vizianagaram",
            totalExtent: "11.50 Acres",
            totalPlots: "120",
            govtValue: "2500",
            plotSizes: "30×50 = 167 Sq. Yards / Another sizes also",
            facings: "North, South, East & West",
            loan: "Tata Capital, Axis Bank loan provide on CIBIL",
            bookingAmount: "2 Lakhs",
        },
        /* Agrees with the published page — extent, plot count, L.P.
           number and locality all match. Nothing to change. */
        agrees: ["lpNo", "totalExtent", "totalPlots", "area"],
        plotSizes: {
            examples: [{ dimensions: "30 × 50 ft", area: "167 Sq. Yds" }],
            note: "Other sizes are also available.",
            /* 167 is exactly the floor of the published 167–655 range,
               so the example sits inside what the page already says. */
            status: VERIFICATION.CONFIRMED,
        },
        unverified: {
            /* Fewer facings than the layout was built with usually means
               "these are what is left", not "the layout only has these" —
               which makes it availability data, and availability is
               quoted live, never published. */
            facings: { value: "North, South, East & West", status: VERIFICATION.NEEDS_VERIFICATION },
            commercial: {
                status: VERIFICATION.NEEDS_VERIFICATION,
                govtValue: "2500",
                bookingAmount: "2 Lakhs",
                registrationCost: null,
            },
            loan: {
                status: VERIFICATION.NEEDS_VERIFICATION,
                providers: ["Tata Capital", "Axis Bank"],
                condition: "Subject to CIBIL",
                maximumAmount: null,
            },
            availability: { vacantPlots: null, status: VERIFICATION.MISSING },
            approval: {
                authority: "VMRDA",
                statedStatus: "Client states approved",
                rera: null,
                verificationStatus: VERIFICATION.CONFLICT,
                note: "Sheet says 'VMRDA, Approved' and does not mention AP RERA; the official project page says VMRDA & AP RERA approved. Omission, not contradiction — the page is left as published.",
            },
        },
    },

    "bhadradri-ind-house": {
        suppliedOn: "2026-09",
        source: "Client team-leader product sheet",
        raw: {
            name: "Bhadradri",
            approvals: "VMRDA, Approved.",
            lpNo: "124/2021",
            area: "Chinnapuram @ Visakhapatnam",
            totalExtent: "4 Acres",
            totalPlots: "54",
            govtValue: "5000",
            plotSizes: "30×40 = 133 Sq. Yards / Another sizes also",
            facings: "South, East, North",
            loan: "LIC, SBI, Tata Capital loan provide on CIBIL",
            bookingAmount: "2 Lakhs",
        },
        agrees: ["lpNo", "totalExtent", "area"],
        plotSizes: {
            examples: [{ dimensions: "30 × 40 ft", area: "133 Sq. Yds" }],
            note: "Other sizes are also available.",
            /* 133 is the floor of the published 133–167 range. */
            status: VERIFICATION.CONFIRMED,
        },
        unverified: {
            /* Resolved 24 Oct 2026: the client confirmed 54 plots, and
               the site publishes that figure. See DATA_CONFLICTS. */
            unitCount: {
                clientValue: "54 plots",
                publishedValue: "54 Plots",
                status: VERIFICATION.CONFIRMED,
            },
            facings: { value: "South, East, North", status: VERIFICATION.NEEDS_VERIFICATION },
            commercial: {
                status: VERIFICATION.NEEDS_VERIFICATION,
                govtValue: "5000",
                bookingAmount: "2 Lakhs",
                registrationCost: null,
            },
            loan: {
                status: VERIFICATION.NEEDS_VERIFICATION,
                providers: ["LIC", "SBI", "Tata Capital"],
                condition: "Subject to CIBIL",
                maximumAmount: null,
            },
            availability: { vacantPlots: null, status: VERIFICATION.MISSING },
            approval: {
                authority: "VMRDA",
                statedStatus: "Client states approved",
                rera: null,
                verificationStatus: VERIFICATION.CONFLICT,
                note: "Sheet omits AP RERA, which the official project page publishes. Page left as published.",
            },
        },
    },

    "aero-connect": {
        suppliedOn: "2026-09",
        source: "Client team-leader product sheet",
        raw: {
            name: "AERO Connect",
            approvals: "VMRDA, Approved.",
            lpNo: "1/2024",
            area: "Kopperla, Pusapatirega, Vizianagaram District, Bhogapuram",
            totalExtent: "2.5 Acres",
            totalPlots: "27",
            govtValue: "7000/-",
            plotSizes: "36×70 = 280 Sq. Yards / Another sizes also",
            facings: "South, North",
            loan: "SBI, Tata Capital loan provide on CIBIL",
            bookingAmount: "3 Lakhs",
        },
        agrees: ["lpNo", "totalPlots", "area"],
        plotSizes: {
            examples: [{ dimensions: "36 × 70 ft", area: "280 Sq. Yds" }],
            note: "Other sizes are also available.",
            /* 280 sits inside the published 169–460 range. */
            status: VERIFICATION.CONFIRMED,
        },
        unverified: {
            extent: {
                clientValue: "2.5 Acres",
                publishedValue: "3 Acres",
                status: VERIFICATION.CONFLICT,
            },
            facings: { value: "South, North", status: VERIFICATION.NEEDS_VERIFICATION },
            commercial: {
                status: VERIFICATION.NEEDS_VERIFICATION,
                govtValue: "7000",
                bookingAmount: "3 Lakhs",
                registrationCost: null,
            },
            loan: {
                status: VERIFICATION.NEEDS_VERIFICATION,
                providers: ["SBI", "Tata Capital"],
                condition: "Subject to CIBIL",
                maximumAmount: null,
            },
            availability: { vacantPlots: null, status: VERIFICATION.MISSING },
            approval: {
                authority: "VMRDA",
                statedStatus: "Client states approved",
                rera: null,
                verificationStatus: VERIFICATION.CONFLICT,
                note: "Sheet omits AP RERA, which the official project page publishes. Page left as published.",
            },
        },
    },

    "highway-city": {
        suppliedOn: "2026-09",
        source: "Client team-leader product sheet",
        raw: {
            name: "Alakananda Highway City",
            approvals: "VMRDA, AP RERA",
            lpNo: "17/2025",
            area: "Thallapalem Village, Anakapalli District",
            totalExtent: "10.61 Acres",
            totalPlots: "179",
            surveyNo: "91-3, 93-1, 93-2-A, 93-2-B, 91-3",
            govtValue: "10,000/-",
            plotSizes: "30×50 = 167 Sq. Yards & above",
            facings: "North, South, East & West",
            registrationCost: "Depends on plot Sq. Yds",
            vacant: "96",
            loan: "LIC, SBI, ICICI, Parimala Bank provided up to 30 lakhs on your CIBIL.",
            bookingAmount: "3 Lakhs",
        },
        agrees: ["lpNo", "totalPlots"],
        /* NOT published: the client's floor (167) is above the published
           floor (150), so the two describe different smallest plots. An
           example size cannot be shown beside a range it contradicts. */
        plotSizes: {
            examples: [{ dimensions: "30 × 50 ft", area: "167 Sq. Yds" }],
            note: "and above",
            status: VERIFICATION.CONFLICT,
        },
        unverified: {
            extent: {
                clientValue: "10.61 Acres",
                publishedValue: "11 Acres",
                status: VERIFICATION.CONFLICT,
            },
            surveyNo: {
                clientValue: "91-3, 93-1, 93-2-A, 93-2-B, 91-3",
                publishedValue:
                    "Survey No. 91/3, 93/2A, 93/2B and Survey No. 20/1A1 … 20/4B2 (Tallapalem & Gythulapalem)",
                status: VERIFICATION.CONFLICT,
            },
            localitySpelling: {
                clientValue: "Thallapalem",
                publishedValue: "Tallapalem",
                status: VERIFICATION.CONFLICT,
            },
            facings: { value: "North, South, East & West", status: VERIFICATION.NEEDS_VERIFICATION },
            commercial: {
                status: VERIFICATION.NEEDS_VERIFICATION,
                govtValue: "10,000",
                bookingAmount: "3 Lakhs",
                registrationCost: "Depends on plot Sq. Yds",
            },
            loan: {
                status: VERIFICATION.NEEDS_VERIFICATION,
                providers: ["LIC", "SBI", "ICICI", "Parimala Bank"],
                condition: "Subject to CIBIL",
                maximumAmount: "Up to ₹30 lakhs",
            },
            availability: {
                vacantPlots: "96",
                totalPlots: "179",
                status: VERIFICATION.NEEDS_VERIFICATION,
                note: "'Vacant' is not confirmed to mean 'currently available for sale'. Not published either way.",
            },
            approval: {
                authority: "VMRDA",
                statedStatus: "Client states approved",
                rera: "AP RERA stated; no registration number supplied",
                verificationStatus: VERIFICATION.NEEDS_VERIFICATION,
                note: "Matches the published page. No RERA number exists in any source, so none is published.",
            },
        },
    },

    "vrindhavan-layout": {
        suppliedOn: "2026-09",
        source: "Client team-leader product sheet",
        raw: {
            name: "Vrindhavan",
            approvals: "VMRDA, AP RERA",
            lpNo: "28/2025",
            area: "Gunupuru @ Vizianagaram",
            totalExtent: "2.7581 Acres",
            totalPlots: "36",
            surveyNo: "144/1, 2P, 3, 4, 8, 9, 10P & 11",
            govtValue: "5000/-",
            plotSizes: "Starting 150 Sq. Yards to 406 Sq. Yards",
            facings: "East, West, North",
            registrationCost: "Depends on plot Sq. Yds",
            vacant: "14",
            loan: "LIC, SBI, ICICI, Parimala Bank provided on CIBIL",
            bookingAmount: "2 Lakhs",
        },
        agrees: ["lpNo", "totalPlots", "area"],
        plotSizes: {
            examples: [],
            note: "Starting 150 Sq. Yards to 406 Sq. Yards",
            status: VERIFICATION.CONFLICT,
        },
        unverified: {
            extent: {
                clientValue: "2.7581 Acres",
                publishedValue: "2.5 Acres",
                status: VERIFICATION.CONFLICT,
            },
            /* The serious one on this layout: not a rounding difference
               but an entirely different set of survey numbers. */
            surveyNo: {
                clientValue: "144/1, 2P, 3, 4, 8, 9, 10P & 11",
                publishedValue: "S.No. 83p & 84p of Gunupuru Village and S.No. 1p of Gunupuru Denkada",
                status: VERIFICATION.CONFLICT,
            },
            plotSizeRange: {
                clientValue: "150 – 406 Sq. Yds",
                publishedValue: "167 – 400 Sq. Yds",
                status: VERIFICATION.CONFLICT,
            },
            facings: { value: "East, West, North", status: VERIFICATION.NEEDS_VERIFICATION },
            commercial: {
                status: VERIFICATION.NEEDS_VERIFICATION,
                govtValue: "5000",
                bookingAmount: "2 Lakhs",
                registrationCost: "Depends on plot Sq. Yds",
            },
            loan: {
                status: VERIFICATION.NEEDS_VERIFICATION,
                providers: ["LIC", "SBI", "ICICI", "Parimala Bank"],
                condition: "Subject to CIBIL",
                maximumAmount: null,
            },
            availability: {
                vacantPlots: "14",
                totalPlots: "36",
                status: VERIFICATION.NEEDS_VERIFICATION,
                note: "'Vacant' is not confirmed to mean 'currently available for sale'. Not published either way.",
            },
            approval: {
                authority: "VMRDA",
                statedStatus: "Client states approved",
                rera: "AP RERA stated; no registration number supplied",
                verificationStatus: VERIFICATION.NEEDS_VERIFICATION,
                note: "Matches the published page. No RERA number exists in any source, so none is published.",
            },
        },
    },

    /* ------------------------------------------------------------
       SRI SAI TOWNSHIP — NOT a project entry on this site.

       It is currently published as a RESALE LISTING
       (src/data/resalePlots.js, /projects/resale-plots), where the
       site says only its name and locality.

       The sheet describes it as one of the company's own
       developments: an L.P. number, an approving authority, an
       extent, a plot count, survey numbers and three vacant plots.
       Those are not resale-listing facts.

       This is a CLASSIFICATION conflict and it is not ours to
       settle. Promoting it would mint a new indexable route, a new
       sitemap entry and a new menu item off unverified sales notes,
       for a layout that is either almost sold out or is a resale
       listing — and the two are presented very differently to a
       buyer. Recorded here, unpublished, pending a decision.
       ------------------------------------------------------------ */
    "sri-sai-township": {
        suppliedOn: "2026-09",
        source: "Client team-leader product sheet",
        currentlyPublishedAs: "Resale listing (name and locality only)",
        raw: {
            name: "Sri Sai Township",
            approvals: "VMRDA, AP RERA",
            lpNo: "45/2012",
            area: "Akkivaram @ Bhogapuram",
            totalExtent: "7.10 Acres",
            totalPlots: "91",
            surveyNo: "411/1 to 11 & 412/5 to 9",
            govtValue: "7000/-",
            plotSizes: "40×66 & Above",
            facings: "West, South",
            registrationCost: "Depends on plot Sq. Yds",
            vacant: "3",
            loan: "LIC, SBI, ICICI, Parimala Bank provided on CIBIL",
            bookingAmount: "3 Lakhs",
        },
        unverified: {
            classification: {
                clientValue: "Own development with L.P. No. 45/2012",
                publishedValue: "Resale listing",
                status: VERIFICATION.CONFLICT,
            },
            approval: {
                authority: "VMRDA",
                statedStatus: "Client states approved",
                rera: "AP RERA stated; no registration number supplied",
                verificationStatus: VERIFICATION.NEEDS_VERIFICATION,
            },
            availability: {
                vacantPlots: "3",
                totalPlots: "91",
                status: VERIFICATION.NEEDS_VERIFICATION,
            },
        },
    },
};

/* ============================================================
   PUBLISHABLE PLOT SIZES

   The ONLY thing this file exports into the site.

   A client example dimension is published only where it agrees
   with the plot-size range the project page already publishes.
   Where the two disagree — Alakananda Highway City's 167 floor
   against a published 150, Vrindhavan's 150–406 against a
   published 167–400 — showing an example beside a contradicting
   range would print two different answers to the same question on
   one page, so neither is shown until one is right.

   Consumed by src/data/projects.ts, which turns it into the
   `plotSizeExamples` field on the project.
   ============================================================ */
export const PUBLISHABLE_PLOT_SIZES: Record<string, PlotSizeExamples> = Object.fromEntries(
    Object.entries(CLIENT_SHEETS).flatMap(([slug, sheet]) =>
        sheet.plotSizes?.status === VERIFICATION.CONFIRMED
            ? [[slug, { examples: sheet.plotSizes.examples, note: sheet.plotSizes.note }]]
            : []
    )
);

/* ============================================================
   DATA CONFLICT REGISTER

   Every disagreement between what the site publishes and what the
   September 2026 sheets say. Nothing here is resolved in code.

   `resolution` records what the SITE currently does, which in every
   case is "keep publishing the verified figure". That is not a
   judgement that the client is wrong — it is the only safe default
   while both numbers are live.
   ============================================================ */
export const DATA_CONFLICTS = [
    {
        project: "bhadradri-ind-house",
        name: "Bhadradri Individual Houses",
        field: "Unit count and unit type",
        published: "50 Houses",
        client: "54 plots",
        severity: "high",
        note: "Differs in BOTH the number and the unit. 'Houses' and 'plots' are different products with different pricing, financing and approvals, so this cannot be treated as a count correction.",
        resolution: "RESOLVED 24 Oct 2026 — the client confirmed 54 plots; the site publishes '54 Plots'.",
    },
    {
        project: "vrindhavan-layout",
        name: "Vrindhavan Gunupuru Layout",
        field: "Survey numbers",
        published: "S.No. 83p & 84p of Gunupuru Village and S.No. 1p of Gunupuru Denkada",
        client: "144/1, 2P, 3, 4, 8, 9, 10P & 11",
        severity: "high",
        note: "Not a transcription variant — a completely different set of survey numbers. One of the two describes different land.",
        resolution: "Page keeps the published schedule. Needs the registered document.",
    },
    {
        project: "highway-city",
        name: "Alakananda Highway City",
        field: "Survey numbers",
        published: "Survey No. 91/3, 93/2A, 93/2B and Survey No. 20/1A1 … 20/4B2, Tallapalem & Gythulapalem",
        client: "91-3, 93-1, 93-2-A, 93-2-B, 91-3",
        severity: "high",
        note: "Client adds 93/1, omits the entire 20/x series, and repeats 91-3. Likely a partial extract rather than a correction, but it cannot be assumed.",
        resolution: "Page keeps the full published schedule.",
    },
    {
        project: "highway-city",
        name: "Alakananda Highway City",
        field: "Total extent",
        published: "11 Acres",
        client: "10.61 Acres",
        severity: "medium",
        note: "The published figure is the venture extent from the official page. 10.61 may be the surveyed schedule; the two measure different things elsewhere in this data.",
        resolution: "Page keeps 11 Acres. Extent omitted from this project's meta description until settled.",
    },
    {
        project: "vrindhavan-layout",
        name: "Vrindhavan Gunupuru Layout",
        field: "Total extent",
        published: "2.5 Acres",
        client: "2.7581 Acres",
        severity: "medium",
        resolution: "Page keeps 2.5 Acres. Extent omitted from this project's meta description until settled.",
    },
    {
        project: "aero-connect",
        name: "AERO Connect",
        field: "Total extent",
        published: "3 Acres",
        client: "2.5 Acres",
        severity: "medium",
        note: "The official survey block for this layout says 2.4700 acres, so the client figure is closer to the schedule than the headline is. Still not ours to reconcile.",
        resolution: "Page keeps 3 Acres. Extent omitted from this project's meta description until settled.",
    },
    {
        project: "vrindhavan-layout",
        name: "Vrindhavan Gunupuru Layout",
        field: "Plot-size range",
        published: "167 – 400 Sq. Yds",
        client: "150 – 406 Sq. Yds",
        severity: "medium",
        resolution: "Page keeps the published range. No client example size is shown for this layout.",
    },
    {
        project: "highway-city",
        name: "Alakananda Highway City",
        field: "Smallest plot size",
        published: "150 Sq. Yds (range floor)",
        client: "167 Sq. Yds & above",
        severity: "medium",
        resolution: "Page keeps the published range. No client example size is shown for this layout.",
    },
    {
        project: "highway-city",
        name: "Alakananda Highway City",
        field: "Locality spelling",
        published: "Tallapalem",
        client: "Thallapalem",
        severity: "low",
        note: "Affects the URL-visible locality, the site address and the land schedule. Cosmetic until it is not — the sale deed uses one of them.",
        resolution: "Page keeps Tallapalem, matching the official project page and the survey block.",
    },
    {
        project: "royal-resorts",
        name: "Royal Resorts",
        field: "Approval — AP RERA",
        published: "VMRDA & AP RERA APPROVED",
        client: "VMRDA, Approved (no mention of AP RERA)",
        severity: "low",
        note: "An omission on a sales sheet is weaker evidence than a statement on the company's own project page, so the page is not downgraded on this alone. Same pattern on Bhadradri and AERO Connect.",
        resolution: "Page unchanged. No RERA number is published for any layout, because none exists in any source.",
    },
    {
        project: "bhadradri-ind-house",
        name: "Bhadradri Individual Houses",
        field: "Approval — AP RERA",
        published: "VMRDA & AP RERA APPROVED",
        client: "VMRDA, Approved (no mention of AP RERA)",
        severity: "low",
        resolution: "RESOLVED 24 Oct 2026 — the client confirmed VMRDA (L.P. No. 124/2021) and AP RERA approval; both are published.",
    },
    {
        project: "aero-connect",
        name: "AERO Connect",
        field: "Approval — AP RERA",
        published: "VMRDA & AP RERA APPROVED",
        client: "VMRDA, Approved (no mention of AP RERA)",
        severity: "low",
        resolution: "Page unchanged.",
    },
    {
        project: "sri-sai-township",
        name: "Sri Sai Township",
        field: "Classification",
        published: "Resale listing — name and locality only",
        client: "Own development: L.P. No. 45/2012, 7.10 Acres, 91 plots, 3 vacant",
        severity: "high",
        note: "The site has no project entry for this layout. Creating one mints a new indexable route and menu item from unverified sales notes, for a development that is either nearly sold out or is genuinely a resale listing.",
        resolution: "Not promoted. Remains a resale listing until the client confirms which it is.",
    },
];

/* ============================================================
   WHAT IS STILL NEEDED

   Derived where it can be, written where it cannot. This is the
   list to put in front of the client.
   ============================================================ */
export const VERIFICATION_QUEUE = [
    {
        item: "AP RERA registration numbers",
        detail:
            "Four layouts are published as AP RERA approved and none has a registration number in any source. No number is invented, so the site says 'AP RERA approved' without one. A number would let each project page cite it.",
        blocks: "Publishing a verifiable RERA reference on any project page.",
    },
    {
        item: "Sanctioned layout / approval documents",
        detail: "For every layout. Currently the site reproduces approval wording without ever having seen the document.",
        blocks: "The VIEW DOCUMENT action, already built on the project template.",
    },
    {
        item: "Bhadradri: houses or plots, and how many",
        detail: "RESOLVED 24 Oct 2026 — the client confirmed 54 plots, which the site now publishes.",
        blocks: "Correcting the card, the page, the FAQ and the structured data.",
    },
    {
        item: "Vrindhavan: which survey numbers are correct",
        detail: "Two entirely different schedules exist. One of them describes different land.",
        blocks: "Publishing a land schedule anyone can rely on.",
    },
    {
        item: "Alakananda Highway City: full survey schedule and extent",
        detail: "Client extract omits the 20/x series and gives 10.61 against a published 11 acres.",
        blocks: "Correcting the land schedule and the extent.",
    },
    {
        item: "Confirmation that 'vacant' means available for sale",
        detail: "Supplied for Highway City (96 of 179), Vrindhavan (14 of 36) and Sri Sai Township (3 of 91). Recorded, published nowhere.",
        blocks: "Any availability indicator on a card or a project page.",
    },
    {
        item: "Current government / card values",
        detail: "Supplied for six layouts. These move, and a stale figure on a public page misleads a buyer at the exact moment they are calculating cost.",
        blocks: "Publishing indicative registration values.",
    },
    {
        item: "Booking amounts, and whether they may be published",
        detail: "₹2–3 lakhs across the six sheets. A published booking amount is read as a commitment.",
        blocks: "Any pricing or booking figure on the site.",
    },
    {
        item: "Loan-provider wording and approval",
        detail:
            "LIC, SBI, ICICI, Axis, Tata Capital and 'Parimala Bank' are named, with 'up to ₹30 lakhs on your CIBIL' for one layout. Naming a lender implies a tie-up, and a maximum implies an assurance; both need the lender's agreement, not just ours.",
        blocks: "Any named bank or loan figure on the site.",
    },
    {
        item: "Sri Sai Township: project or resale listing",
        detail: "Has an L.P. number and a plot count on the sheet, but is published as a resale listing.",
        blocks: "Whether it gets a project page at all.",
    },
    {
        item: "Current pricing",
        detail: "Not supplied for any layout, and deliberately not published — the site quotes live instead.",
        blocks: "Nothing. Noted so it is a decision rather than an oversight.",
    },
    {
        item: "Project photography, master plans, brochures, videos",
        detail:
            "Still awaited for every layout except one: Sri Lakshmi Narasimha Nagar's brochure PDF was supplied in Sep 2026 and is live at frontend/public/brochures/sri-lakshmi-narasimha-nagar/. The other nine projects' brochure folders exist and are ready — see frontend/public/brochures/<slug>/README.txt — but need a PDF dropped in, no code change. Photography, master plans and videos are unaffected by this and remain awaited across the board; see frontend/public/images/README.md.",
        blocks: "The media integration phase.",
    },
    {
        item: "Verified customer testimonials",
        detail: "The section is built and renders nothing while src/data/testimonials.ts is empty.",
        blocks: "Customer stories on the home page.",
    },
];

/* Small helper for the conflict report and any future check. */
export const conflictsFor = (slug: string) =>
    DATA_CONFLICTS.filter((conflict) => conflict.project === slug);

export default CLIENT_SHEETS;
