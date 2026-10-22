import { useEffect, useState } from "react";

/* ============================================================
   useBrochureAvailability — is the brochure PDF actually on disk?

   A brochure's public path is known the moment a project exists (see
   src/data/brochures.ts); whether the file has been uploaded yet is a
   separate, runtime question. This asks the static file server
   directly with a HEAD request against that exact path — no manifest
   to regenerate, no build step to re-run, no code to touch when a
   PDF is dropped in later.

   Works identically in `npm run dev`, in `npm run build` +
   `npm start`, and in production, because in all of them the PDF is
   served from public/ as an ordinary static file.

   The Content-Type check is kept from the Vite era. Vite's dev and
   preview servers ran an SPA history fallback that answered ANY
   unmatched path — a missing PDF included — with `index.html` and a
   200 status, so a plain `res.ok` reported a missing brochure as
   available. Next.js answers a missing file with a real 404, but a
   host or proxy in front of it may still rewrite unknown paths, and
   the Content-Type header is the one thing such a fallback can't fake
   as a PDF: only `application/pdf` counts as the file being there. */
const isPdfResponse = (res: Response): boolean =>
  res.ok && (res.headers.get("content-type") || "").toLowerCase().includes("pdf");

export const useBrochureAvailability = (path: string | null | undefined): boolean => {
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
