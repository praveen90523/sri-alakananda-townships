/* ============================================================
   BRAND MARK — Sri Alakananda Townships

   The official registered logo, supplied by the client 7 Sep 2026:
   the lotus-and-wave crest with "Sri Alakananda Townships Private
   Limited" set around it. Served locally from public/images/ — no
   third-party host, so it costs no external request and cannot
   disappear if a CDN account changes.

   ONE FILE, EVERY CALL SITE. Both Header.jsx and Footer.jsx render
   this component rather than an <img> of their own, so the entire
   site shows the same logo from the same source. To replace the
   artwork later: drop the new file at
   public/images/sri-alakananda-townships-logo.png (same filename)
   or repoint `src` below — nothing else changes.

   The source PNG is a 1200×1200 square, so a square className
   (h-11 w-11, h-12 w-12, …) scales it with no letterboxing;
   `object-contain` is kept anyway so a future non-square artwork
   file would still scale without cropping or stretching.
   ============================================================ */

const Logo = ({ className = "", title = "Sri Alakananda Townships Pvt. Ltd." }) => (
  <img
    src="/images/sri-alakananda-townships-logo.png"
    alt={title}
    role="img"
    className={`object-contain ${className}`}
  />
);

export default Logo;
