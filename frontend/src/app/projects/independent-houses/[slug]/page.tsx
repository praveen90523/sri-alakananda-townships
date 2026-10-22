/* A deep link into the Ind. Houses page (/projects/independent-houses/
   bhadradri-ind-house, as the header menu builds it). It renders the
   same page with the same metadata — the canonical stays the parent
   page, exactly as the Vite build's narrow rewrite to the parent's
   prerendered head did. Any other slug renders the page too, as the
   SPA route did. */
import { HOUSING_PROJECTS } from "../../../../data/projects";

export { metadata, default } from "../page";

export const generateStaticParams = () =>
    HOUSING_PROJECTS.map((project) => ({ slug: project.slug }));
