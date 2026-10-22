/* ============================================================
   CUSTOMER TESTIMONIALS — Sri Alakananda Townships

   ⚠️  THIS ARRAY SHIPS EMPTY ON PURPOSE.

   Testimonials are one of the strongest trust signals a property
   site has — but only real ones. Invented quotes attributed to
   invented buyers are fabricated reviews: they mislead purchasers
   making a large financial decision, and in India they fall foul
   of the Consumer Protection Act 2019 provisions on misleading
   advertisement and endorsement.

   So the section is built and waiting, and renders nothing until
   there is something true to put in it. The home page checks
   `TESTIMONIALS.length` and skips the whole section when empty —
   an empty rail never appears, and no placeholder ever leaks to
   production.

   TO GO LIVE
   ----------
   Collect a few genuine quotes (a WhatsApp message or Google
   review you have permission to reuse is plenty), then add an
   entry per person in the shape below. Three to six reads best.

   {
     quote:   "Registration was done on the spot and the layout
               was exactly as shown on the site visit.",
     name:    "R. Padmavathi",          // as the customer wants to be credited
     context: "Plot owner, AERO Connect", // project or relationship
     year:    "2025",                   // optional
   }

   Only publish a name with that person's permission. If someone
   is happy to be quoted but not named, use an initial and the
   project — "R.P., AERO Connect" — rather than inventing one.
   Where the quote came from a public Google review, prefer
   linking the review over reproducing it.
   ============================================================ */

export interface Testimonial {
    name: string;
    quote: string;
    context: string;
    year?: string | number;
}

export const TESTIMONIALS: Testimonial[] = [];

export default TESTIMONIALS;
