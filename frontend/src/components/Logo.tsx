/* ============================================================
   BRAND MARK — Sri Alakananda Townships

   The official registered logo, supplied by the client 7 Sep 2026:
   the lotus-and-wave crest with "Sri Alakananda Townships Private
   Limited" set around it. Served locally from public/images/ — no
   third-party host, so it costs no external request and cannot
   disappear if a CDN account changes.

   ONE FILE, EVERY CALL SITE. Both Header.tsx and Footer.tsx render
   this component rather than an <img> of their own, so the entire
   site shows the same logo from the same source. To replace the
   artwork later: drop the new file at
   public/images/sri-alakananda-townships-logo.png (same filename)
   or repoint `src` below — nothing else changes.

   The source PNG is a 1200×1200 square, so a square className
   (h-11 w-11, h-12 w-12, …) scales it with no letterboxing;
   `object-contain` is kept anyway so a future non-square artwork
   file would still scale without cropping or stretching.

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
    src="/images/sri-alakananda-townships-logo.png"
    alt={title}
    role="img"
    width={1200}
    height={1200}
    sizes="64px"
    preload={preload}
    className={`object-contain ${className}`}
  />
);

export default Logo;
