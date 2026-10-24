/* ============================================================
   BRAND MARK — Sri Alakananda Townships

   The official registered logo, supplied by the client 7 Sep 2026:
   the lotus-and-wave crest with "Sri Alakananda Townships Private
   Limited" set around it. Served locally from public/images/ — no
   third-party host, so it costs no external request and cannot
   disappear if a CDN account changes.

   ONE FILE, EVERY CALL SITE. Both Header.tsx and Footer.tsx render
   this component rather than an <img> of their own, so the entire
   site shows the same logo from the same source.

   WHICH FILE. The client's original,
   public/images/sri-alakananda-townships-logo.png (1200×1200), has
   an uneven white margin — 163px above the crest, 55px below — so
   in a 48–64px slot the crest drew small and sat low, reading as a
   tiny round icon rather than the logo. This component uses
   sri-alakananda-townships-logo-mark.png instead: the same artwork,
   unaltered, with only that margin cropped to a thin even border
   (512×512). The original stays as it is for structured data
   (src/data/site.ts). If the client supplies new artwork, regenerate
   the mark (and public/favicon-48.png / favicon-192.png) from it.

   Both files are squares, so a square className (h-11 w-11,
   h-12 w-12, …) scales them with no letterboxing; `object-contain`
   is kept anyway so a future non-square file would still scale
   without cropping or stretching.

   next/image serves it resized: the slot is at most 64px, so a
   phone downloads a ~128px file instead of the 1200px original.
   `preload` is for the header copy, which is above the fold on
   every page.
   ============================================================ */
import Image from "next/image";

interface LogoProps {
  className?: string;
  title?: string;
  preload?: boolean;
}

const Logo = ({ className = "", title = "Sri Alakananda Townships Pvt. Ltd.", preload = false }: LogoProps) => (
  <Image
    src="/images/sri-alakananda-townships-logo-mark.png"
    alt={title}
    role="img"
    width={512}
    height={512}
    sizes="64px"
    preload={preload}
    className={`object-contain ${className}`}
  />
);

export default Logo;
