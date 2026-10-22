/* ============================================================
   HERO CANVAS — what fills a hero when the real photograph has
   not been supplied yet.

   WHY THIS EXISTS
   ---------------
   Three heroes on this site had stock photographs standing in for
   project imagery, and every one of them was actively misleading:

     · the home page showed high-rise apartment towers — another
       developer's, with their signage in frame — for a company
       that sells plots, not flats;
     · the projects page showed a multi-level urban interchange
       ringed by towers, in a city that is not Visakhapatnam;
     · both were captioned as something else entirely until the
       Phase 5 pass corrected the alt text.

   The instruction was not to swap in a better stock photograph.
   A different generic image would make the same claim slightly
   less obviously. So the photograph is removed and this stands in
   its place until a real drone frame over a real layout arrives.

   WHAT IT IS
   ----------
   Deep navy, a soft brand-coloured glow, and a faint surveyor's
   grid — which for a plotted-development company is the honest
   visual: it is what a layout looks like before it is a
   photograph. It reads as a deliberate brand treatment rather
   than a missing asset, and it costs nothing to load.

   It is NOT trying to be better than the eventual photograph. The
   moment a real image lands in src/data/media.ts this disappears
   and the photograph takes the frame with no layout change.

   `note` renders a small, low-contrast line naming the missing
   asset. Shown on project pages, where the audience includes the
   client chasing their own photography; omitted on the marketing
   pages, where it would only puzzle a buyer.
   ============================================================ */

import type { CSSProperties } from "react";

const GRID: CSSProperties = {
    backgroundImage:
        "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
    backgroundSize: "72px 72px",
};

const GLOW: CSSProperties = {
    backgroundImage:
        "radial-gradient(ellipse 70% 80% at 18% 20%, rgba(212,167,44,0.20), transparent 62%), radial-gradient(ellipse 80% 90% at 88% 85%, rgba(27,46,112,0.85), transparent 65%)",
};

const HeroCanvas = ({ note }: { note?: string }) => (
    <>
        <div aria-hidden="true" className="absolute inset-0 bg-brand-navy-deep">
            <div className="absolute inset-0" style={GLOW} />
            <div className="absolute inset-0" style={GRID} />
        </div>
        {note && (
            <p className="pointer-events-none absolute bottom-3 right-4 z-10 text-[10px] uppercase tracking-[0.14em] text-white/25">
                {note}
            </p>
        )}
    </>
);

export default HeroCanvas;
