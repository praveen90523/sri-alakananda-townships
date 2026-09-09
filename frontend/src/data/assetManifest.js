/* ============================================================
   ASSET MANIFEST — Sri Alakananda Townships

   Centralized registry of all physical client & project media assets
   scanned from frontend/public/images/.

   Each record contains:
     - filename: path relative to /public
     - project: project slug, "brand", or "all"
     - type: asset type (hero, master-plan, gallery, card, social-card, etc.)
     - aspectRatio: expected visual aspect ratio
     - intendedSlot: intended UI slot on the site
     - confidence: "confirmed" | "needs-identification" | "unconfirmed"
     - alt: descriptive alt text describing what the image actually depicts
   ============================================================ */

export const ASSET_MANIFEST = [
    {
        filename: "/images/sri-alakananda-township-social-card.png",
        project: "brand",
        type: "social-card",
        aspectRatio: "1.91:1",
        intendedSlot: "og:image fallback / social preview card",
        confidence: "confirmed",
        alt: "Sri Alakananda Townships Pvt. Ltd. — residential plots and layouts across Visakhapatnam, Vizianagaram and Anakapalli",
    },
];

export default ASSET_MANIFEST;
