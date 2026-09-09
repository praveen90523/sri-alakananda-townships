import { useEffect, useState } from "react";

/* ============================================================
   useBrochureAvailability — is the brochure PDF actually on disk?

   A brochure's public path is known the moment a project exists (see
   src/data/brochures.js); whether the file has been uploaded yet is a
   separate, runtime question. This asks the static file server
   directly with a HEAD request against that exact path — no manifest
   to regenerate, no build step to re-run, no code to touch when a
   PDF is dropped in later.

   Works identically in `npm run dev`, in `npm run build` +
   `npm run preview` (or `preview:static`), and in production,
   because in all of them the PDF is served as an ordinary static
   file.

   NOT enough on its own: `vite dev` and `vite preview` both run an
   SPA history fallback that answers ANY unmatched path — a missing
   PDF included — with `index.html` and a 200 status, not a 404. A
   plain `res.ok` check was verified against a real dev server to
   report a missing brochure as available, which would have shipped
   an HTML page disguised as a "download". The Content-Type header is
   the one thing the fallback can't fake as a PDF, so it is checked
   too: only `application/pdf` counts as the file actually being
   there. */
const isPdfResponse = (res) =>
  res.ok && (res.headers.get("content-type") || "").toLowerCase().includes("pdf");

export const useBrochureAvailability = (path) => {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    if (!path) return undefined;

    let cancelled = false;
    const controller = new AbortController();

    fetch(path, { method: "HEAD", cache: "no-store", signal: controller.signal })
      .then((res) => {
        if (!cancelled) setAvailable(isPdfResponse(res));
      })
      .catch(() => {
        if (!cancelled) setAvailable(false);
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [path]);

  return available;
};
