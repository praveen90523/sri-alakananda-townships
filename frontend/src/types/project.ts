import type { LucideIcon } from "lucide-react";

/* ============================================================
   PROJECT TYPES — the shape of src/data/projects.ts.

   `RawProject` is what an entry in RAW_PROJECTS may carry, exactly
   as written by hand. `Project` is the normalised record PROJECTS
   exports, where every optional editorial block is present (null
   when the project does not publish it) so a page can test the
   value instead of testing whether the key exists.
   ============================================================ */

export type ProjectCategory = "ongoing" | "upcoming" | "completed";

export type ProjectType = "Plots" | "Ind. Houses";

export interface City {
    slug: string;
    name: string;
}

/** A verbatim official label paired with the icon chosen for it. */
export interface Feature {
    icon: LucideIcon;
    label: string;
}

export interface WhyPoint {
    icon: LucideIcon;
    title: string;
    body: string;
}

export interface LabelValue {
    label: string;
    value: string;
}

export interface ProjectDocument extends LabelValue {
    note?: string;
}

export interface ConnectivityItem {
    place: string;
    distance: string;
}

export interface LocationAdvantage {
    heading?: string;
    intro?: string;
    landmarks: string[];
}

export interface FaqEntry {
    q: string;
    a: string;
}

export interface PlotSizeExample {
    dimensions: string;
    area: string;
}

export interface PlotSizeExamples {
    examples: PlotSizeExample[];
    note: string;
}

/** The "plot dimensions are not uniform" note beside the master plan.
 *  No project publishes one yet. */
export interface PlotInfo {
    note: string;
}

export interface MetaOverride {
    title: string;
    description: string;
}

/** An image slot: `src` is null until the client supplies the file. */
export interface ImageAsset {
    src: string | null;
    alt: string;
    width?: number;
    height?: number;
    srcSet?: string;
    note?: string;
    /** CSS object-position for a full-bleed hero, e.g. "72% 32%". A hero
     *  that declares one was framed for the banner, so it is also served
     *  at full viewport width rather than the card-sized default. */
    position?: string;
}

/** A shareable copy of the sanctioned layout. */
export interface DocumentFile {
    url: string;
}

export interface Brochure {
    path: string;
    filename: string;
}

export interface ProjectAssets {
    hero: ImageAsset | null;
    masterPlan: ImageAsset | null;
    gallery: (ImageAsset | null)[];
    documentFile: DocumentFile | null;
    brochure: Brochure | null;
    declared: boolean;
}

export interface RawProject {
    slug: string;
    city: string;
    name: string;
    menuLabel?: string;
    housesMenuLabel?: string;
    inMenu?: boolean;
    locality: string;
    region: string;
    mandal?: string;
    district?: string;
    lpNo: string;
    seo?: MetaOverride;
    status: string[];
    cardStatus: string;
    category: ProjectCategory;
    extent: string;
    plots?: string;
    size?: string | null;
    type: ProjectType;
    sourcePage: string;
    surveyNumbers?: string;
    overview: string[];
    highlights?: Feature[];
    amenities?: Feature[];
    amenityClaims?: string[];
    locationAdvantage?: LocationAdvantage;
    connectivity?: ConnectivityItem[];
    connectivityNote?: string;
    legacySlugs?: string[];
    verify?: string;
    youtubeId?: string;
    eyebrow?: string;
    tagline?: string;
    landmark?: string;
    jurisdiction?: string;
    plotInfo?: PlotInfo;
    masterPlanFacts?: LabelValue[];
    documents?: ProjectDocument[];
    whyThisProject?: WhyPoint[];
    faqs?: FaqEntry[];
    gallery?: string[];
}

export interface Project
    extends Omit<
        RawProject,
        | "menuLabel"
        | "inMenu"
        | "seo"
        | "plots"
        | "size"
        | "surveyNumbers"
        | "highlights"
        | "amenities"
        | "amenityClaims"
        | "locationAdvantage"
        | "connectivity"
        | "connectivityNote"
        | "eyebrow"
        | "tagline"
        | "landmark"
        | "jurisdiction"
        | "plotInfo"
        | "masterPlanFacts"
        | "documents"
        | "whyThisProject"
        | "faqs"
        | "gallery"
    > {
    image: string | null;
    assets: ProjectAssets;
    approval: string | null;
    badge: string;
    menuLabel: string;
    inMenu: boolean;
    address: string;
    siteAddress: string;
    eyebrow: string | null;
    tagline: string | null;
    landmark: string | null;
    jurisdiction: string | null;
    plotInfo: PlotInfo | null;
    masterPlanFacts: LabelValue[] | null;
    locationAdvantage: LocationAdvantage | null;
    documents: ProjectDocument[] | null;
    amenityClaims: Feature[] | null;
    whyThisProject: WhyPoint[] | null;
    connectivityNote: string | null;
    seo: MetaOverride | null;
    faqs: FaqEntry[] | null;
    plotSizeExamples: PlotSizeExamples | null;
    path: string;
    cityName: string;
    plots: string | null;
    size: string | null;
    surveyNumbers: string | null;
    highlights: Feature[];
    amenities: Feature[];
    connectivity: ConnectivityItem[] | null;
    gallery: string[];
    mapEmbedUrl: string;
    mapLinkUrl: string;
}

/** A photograph with a known box, as returned by responsive(). */
export interface ResponsiveImage extends ImageAsset {
    src: string;
    width: number;
}
