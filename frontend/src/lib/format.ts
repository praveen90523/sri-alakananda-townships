/* ============================================================
   DATE FORMATTING — blog post dates.

   Pinned to India Standard Time. These dates are rendered on the
   server and again in the browser; formatted in each machine's own
   time zone, a post saved late in the evening could read as one
   day on the server and the next in a visitor's browser, which is
   a hydration mismatch. The business and its readers are in
   Andhra Pradesh, so IST is also the date they expect to see.
   ============================================================ */

const BLOG_DATE = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Kolkata",
});

/** "September 8, 2026", or "Just now" for a missing / unparsable date —
 *  the wording the blog pages have always used. */
export const formatBlogDate = (ts: string | null | undefined): string => {
    if (!ts) return "Just now";
    const d = new Date(ts);
    return Number.isNaN(d.getTime()) ? "Just now" : BLOG_DATE.format(d);
};
