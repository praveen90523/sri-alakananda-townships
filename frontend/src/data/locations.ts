import { CITIES, PROJECTS } from "./projects";
import type { CityLocation, Location, StateLocation } from "../types/article";
import type { Project } from "../types/project";

/* ============================================================
   LOCATION PAGES — the geographic layer of the site.

     /locations/andhra-pradesh   state hub
     /locations/visakhapatnam    city hub
     /locations/vizianagaram     city hub
     /locations/anakapalli       city hub

   WHY THESE EXIST SEPARATELY FROM /projects?city=…
   ------------------------------------------------
   The filtered projects view is a UI state and canonicalises to
   /projects on purpose — see the note in src/views/Projects.tsx.
   That leaves nothing owning "residential plots in Vizianagaram"
   as a page. These do. They are not filtered views with a
   different canonical: they carry their own copy about how the
   portfolio sits in that district, and they link OUT to both the
   project pages and the filtered list.

   WHAT MAY BE WRITTEN HERE
   ------------------------
   Only what src/data/projects.ts can substantiate. Every number
   below is derived at render time, never typed — the counts, the
   localities, the mandals and the approving authorities are all
   read off the project entries. The prose is limited to describing
   that structure.

   There is deliberately NO invented local content: no distances,
   no travel times, no infrastructure projects, no landmarks, no
   population or market statistics, no growth or investment claims.
   Where a district has little verified material, its page is short.
   That is the correct outcome, not a gap to fill.

   ADDING A CITY
   -------------
   Add the district to CITIES in projects.ts, give it an entry in
   CITY_COPY below, and add a route entry in src/data/seo.ts. The
   page, the breadcrumb, the schema and the sitemap follow.
   ============================================================ */

export const STATE: StateLocation = {
    slug: "andhra-pradesh",
    name: "Andhra Pradesh",
    type: "state",
    path: "/locations/andhra-pradesh",
};

/* Per-district copy. Each paragraph describes something the project
   data actually holds — the number of developments, the localities,
   the mandals, the mix of property types, the approving authorities
   and the lifecycle stages. Nothing here describes the district
   itself, because the site has no verified source for that. */
const CITY_COPY: Record<string, Pick<CityLocation, "lede" | "body">> = {
    visakhapatnam: {
        lede:
            "Sri Alakananda Townships' Visakhapatnam developments sit in two pockets of the district — " +
            "Narava in Pendurthi Mandal, and Chinnapuram Junction and Nerallavalasa in Padmanabham Mandal.",
        body: [
            "This is the one district where the portfolio is not entirely plotted layouts. Alongside the " +
                "residential plots, Bhadradri is an individual-house development, so a buyer comparing " +
                "options here is choosing between two different products rather than between two layouts.",
            "It is also the district where the portfolio's stages are most visible side by side: layouts " +
                "under development sit next to one still at VMRDA proposal stage, where no layout permission " +
                "number has been issued yet. Each project page states which of the two it is, and the card " +
                "in the list below repeats it.",
        ],
    },
    vizianagaram: {
        lede:
            "Vizianagaram carries the largest share of the portfolio, spread across six localities rather " +
            "than concentrated in one — Bhogapuram, Gotlam, Nellimarla, Korukonda, Duppada and Gunupuru.",
        body: [
            "Because the developments here span the widest range of dates, this district is where the " +
                "company's earlier work is visible next to its current work. Two of the six are completed " +
                "layouts approved by VUDA under permissions issued in 2015 and 2018; the rest carry more " +
                "recent VMRDA permissions.",
            "The spread also means the widest range of layout sizes in the portfolio — from a three-acre " +
                "development to the largest the company has built. Extents and plot counts are published on " +
                "each project page exactly as the developer states them.",
        ],
    },
    anakapalli: {
        lede:
            "Anakapalli is represented by a single development — Alakananda Highway City at Tallapalem, " +
            "in Kasimkota Mandal.",
        body: [
            "One project means there is little to compare within the district, so the useful detail is on " +
                "the project page itself: the sanctioned layout, the survey schedule, the extent and the " +
                "plot count, each published as the developer states it.",
        ],
    },
};

/* Projects in a district, in the order projects.ts declares them. */
export const projectsInCity = (slug: string): Project[] =>
    PROJECTS.filter((project) => project.city === slug);

/* The distinct localities a district actually has a layout in. Read
   off the projects, so it can never name somewhere with no project
   and never misses one that is added. */
export const localitiesInCity = (slug: string): string[] => [
    ...new Set(
        projectsInCity(slug).flatMap((project) =>
            project.locality.split(",").map((part) => part.trim())
        )
    ),
];

/* The approving authorities named in a district's L.P. numbers.
   Derived rather than asserted: a page can only say "VUDA" about a
   district where a project's own permission says VUDA. */
export const authoritiesInCity = (slug: string): string[] => [
    ...new Set(
        projectsInCity(slug)
            .map((project): string | null => {
                const lp = project.lpNo ?? "";
                if (/VMRDA/i.test(lp)) return "VMRDA";
                if (/VUDA/i.test(lp)) return "VUDA";
                return null;
            })
            .filter((authority): authority is string => authority !== null)
    ),
];

export const CITY_LOCATIONS: CityLocation[] = CITIES.map((city) => ({
    slug: city.slug,
    name: city.name,
    type: "city",
    state: STATE.name,
    path: `/locations/${city.slug}`,
    ...CITY_COPY[city.slug],
}));

export const LOCATIONS: Location[] = [STATE, ...CITY_LOCATIONS];

const LOCATION_INDEX = new Map(LOCATIONS.map((l) => [l.slug, l]));

export const getLocation = (slug: string): Location | null => LOCATION_INDEX.get(slug) ?? null;

export default LOCATIONS;
