/* ============================================================
   BROCHURES — Sri Alakananda Townships

   THE SINGLE SOURCE OF TRUTH FOR EVERY PROJECT BROCHURE PDF.

   Every brochure is a static file served straight from
   public/brochures/<slug>/<filename>.pdf — never Cloudinary, never
   a third-party host, never a WhatsApp request. Vite copies the
   public/ directory verbatim into dist/ on every build, so the same
   path resolves in `npm run dev`, in `npm run build` +
   `npm run preview`, and on the live static host.

   WORKFLOW — the only thing anyone needs to do after this file exists
   -----------------------------------------------------------------
   The folder and the expected filename for every project already
   exist under frontend/public/brochures/<slug>/, each with a
   README.txt naming its required filename.

     1. Open frontend/public/brochures/<slug>/
     2. Drop in the PDF using that exact filename
     3. Done — no code change. <ProjectDetail> (via
        useBrochureAvailability) sends a HEAD request against exactly
        this path at render time and swaps "Brochure Awaited" for a
        working "Download Brochure" link the moment the file exists.
        There is no manifest to regenerate and no rebuild required.

   Keyed by the CANONICAL project slug from src/data/projects.ts —
   the same slug the folder under public/brochures/ is named after,
   NOT the marketing name. A brand-new project still needs one new
   line here (there is no filename to derive from nothing); every
   project that already has an entry needs nothing further, ever, to
   put its brochure live.
   ============================================================ */

import type { Brochure } from "../types/project";

const BROCHURE_FILES: Record<string, string> = {
  "sri-lakshmi-narasimha-nagar": "Sri-Lakshmi-Narasimha-Nagar-Brochure.pdf",
  "royal-resorts": "Royal-Resorts-Brochure.pdf",
  "bhadradri-ind-house": "Bhadradri-Brochure.pdf",
  "aero-connect": "Aero-Connect-Brochure.pdf",
  "highway-city": "Alakananda-Highway-City-Brochure.pdf",
  "sai-vijaya": "Sai-Vijaya-Phase-3-Brochure.pdf",
  "sri-sai-nivas": "Sri-Sai-Nivas-Brochure.pdf",
  "sri-shanti-nivas": "Sri-Shanti-Nivas-Brochure.pdf",
  "vrindhavan-layout": "Vrindhavan-Brochure.pdf",
  "ramabhanam": "Ramabhanam-Brochure.pdf",
};

/**
 * The brochure PDF's expected public path and download filename for a
 * project slug. Always returns a descriptor for a known project — this
 * is the EXPECTED location, not a promise the file is there. Actual
 * availability is a runtime question, answered by asking the static
 * file server directly (see src/hooks/useBrochureAvailability.ts)
 * against exactly the `path` returned here.
 *
 * A slug with no entry above (no project yet, or a listing — such as
 * a resale plot — that has no brochure folder wired to a download UI)
 * returns null rather than a path, so nothing renders a link into a
 * folder that was never provisioned for it.
 */
export const brochureFor = (slug: string): Brochure | null => {
  const filename = BROCHURE_FILES[slug];
  if (!filename) return null;
  return { path: `/brochures/${slug}/${filename}`, filename };
};
