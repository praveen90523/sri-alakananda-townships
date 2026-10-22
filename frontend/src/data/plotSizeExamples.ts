import type { PlotSizeExamples } from "../types/project";

/* ============================================================
   PUBLISHABLE PLOT-SIZE EXAMPLES

   The ONE thing that crosses from the client's September 2026
   product sheets onto the website.

   WHY THIS IS A SEPARATE FILE FROM clientData.ts
   ----------------------------------------------
   Because anything src/data/projects.ts imports ends up in the
   browser bundle, and clientData.ts holds material that must not
   be there: government values, booking amounts, vacant plot
   counts, named lenders and "up to ₹30 lakhs on your CIBIL".

   Deriving this map inside clientData.ts and importing it from
   projects.ts looked tidy and was wrong — a derived export keeps
   its source object alive, so the whole record shipped. It was
   measured, not guessed: the bundle grew 12 KB and `grep Parimala
   dist/assets/*.js` found five hits. "Not published" has to mean
   not in the payload, not merely not rendered.

   So the app imports this file, and NOTHING in src/ imports
   clientData.ts. That file is now a record read by people and by
   Node scripts only.

   KEEPING THE TWO IN STEP
   -----------------------
   scripts/seo-check.mjs asserts, on every build, that this map is
   exactly what clientData.ts's PUBLISHABLE_PLOT_SIZES derives —
   the entries, the dimensions, the areas and the notes. Edit one
   without the other and the build tells you. It also greps the
   built bundle for the commercial markers, so the leak cannot
   come back by another route.

   THE PUBLISHING RULE
   -------------------
   An example dimension appears here only where it AGREES with the
   plot-size range that project already publishes. Alakananda
   Highway City (client floor 167 against a published 150) and
   Vrindhavan (client 150–406 against a published 167–400) are
   therefore absent: an example shown beside a range it
   contradicts prints two different answers to one question.

   To add a layout: confirm its example sits inside its published
   range, add it to clientData.ts, then mirror it here.
   ============================================================ */

export const PLOT_SIZE_EXAMPLES: Record<string, PlotSizeExamples> = {
    "royal-resorts": {
        examples: [{ dimensions: "30 × 50 ft", area: "167 Sq. Yds" }],
        note: "Other sizes are also available.",
    },
    "bhadradri-ind-house": {
        examples: [{ dimensions: "30 × 40 ft", area: "133 Sq. Yds" }],
        note: "Other sizes are also available.",
    },
    "aero-connect": {
        examples: [{ dimensions: "36 × 70 ft", area: "280 Sq. Yds" }],
        note: "Other sizes are also available.",
    },
};

export default PLOT_SIZE_EXAMPLES;
