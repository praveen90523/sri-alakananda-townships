import { createReadStream } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { dirname, extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/* ============================================================
   STATIC PREVIEW — `npm run preview:static`

   Why this exists rather than `vite preview`:

   `vite preview` runs in SPA mode and rewrites every path to
   dist/index.html. That is correct for checking the running app,
   but it means the per-route index.html files written by
   scripts/prerender-head.mjs are never served — every URL comes
   back with the home page's <title>, and it looks as though the
   prerender failed when it did not.

   This server behaves like a real static host instead:

     1. an exact file match wins
     2. then <path>/index.html — the prerendered head
     3. only then the SPA shell, for paths never prerendered
     4. unknown paths return a real 404 status with dist/404.html

   That order is the one Netlify, Cloudflare Pages, S3/CloudFront
   and nginx `try_files` all use, so what you see here is what the
   crawlers will get. Zero dependencies — Node's own http module.
   ============================================================ */

const DIST = resolve(dirname(fileURLToPath(import.meta.url)), "../dist");
const PORT = Number(process.env.PORT ?? 4173);

const MIME = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".xml": "application/xml; charset=utf-8",
    ".txt": "text/plain; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".avif": "image/avif",
    ".ico": "image/x-icon",
    ".woff2": "font/woff2",
};

/* Apply the same 301s the host will, parsed out of the generated
   dist/_redirects, so a legacy URL behaves here exactly as in
   production instead of silently 404-ing. */
const loadRules = async () => {
    try {
        const rows = (await readFile(join(DIST, "_redirects"), "utf8"))
            .split("\n")
            .map((line) => line.trim())
            .filter((line) => line && !line.startsWith("#"))
            .map((line) => line.split(/\s+/));

        return {
            permanent: new Map(
                rows.filter(([, , code]) => code === "301!").map(([from, to]) => [from, to])
            ),
            // "/projects/videos/*  /projects/videos/index.html  200"
            rewrites: rows
                .filter(([from, , code]) => code === "200" && from.endsWith("/*"))
                .map(([from, to]) => ({ prefix: from.slice(0, -1), to })),
        };
    } catch {
        return { permanent: new Map(), rewrites: [] };
    }
};

const RULES = await loadRules();

const fileIfExists = async (candidate) => {
    try {
        const info = await stat(candidate);
        return info.isFile() ? candidate : null;
    } catch {
        return null;
    }
};

const send = (res, status, filePath) => {
    res.writeHead(status, {
        "Content-Type": MIME[extname(filePath).toLowerCase()] ?? "application/octet-stream",
        "Cache-Control": "no-store",
    });
    createReadStream(filePath).pipe(res);
};

const server = createServer(async (req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);

    // Keep the resolved path inside dist/ — no traversal out of the root.
    const target = normalize(join(DIST, pathname));
    if (!target.startsWith(DIST)) {
        res.writeHead(403).end("Forbidden");
        return;
    }

    const redirectTo = RULES.permanent.get(pathname);
    if (redirectTo) {
        res.writeHead(301, { Location: redirectTo }).end();
        return;
    }

    const resolved =
        (await fileIfExists(target)) ?? (await fileIfExists(join(target, "index.html")));

    if (resolved) {
        send(res, 200, resolved);
        return;
    }

    // Never rewrite an asset request to HTML — that hides 404s behind a
    // page that then fails to parse as JavaScript.
    if (extname(pathname)) {
        res.writeHead(404).end("Not found");
        return;
    }

    /* Wildcard 200-rewrites: a deep link into a listing page serves that
       page's prerendered file, with its status and head intact. */
    const rewrite = RULES.rewrites.find((rule) => pathname.startsWith(rule.prefix));
    if (rewrite) {
        const file = await fileIfExists(join(DIST, rewrite.to.replace(/^\/+/, "")));
        if (file) {
            send(res, 200, file);
            return;
        }
    }

    const shell = await fileIfExists(join(DIST, "index.html"));
    const notFound = await fileIfExists(join(DIST, "404.html"));

    /* A path with no prerendered file is either a legacy redirect the
       router handles, or genuinely missing. Serving the shell with a 404
       status covers both: React renders the right thing, and crawlers
       are told not to index it. */
    if (notFound) send(res, 404, notFound);
    else if (shell) send(res, 404, shell);
    else res.writeHead(404).end("Not found");
});

server.listen(PORT, () => {
    console.log(`static preview  →  http://localhost:${PORT}`);
    console.log("serves dist/ the way a real static host does (directory index first)");
});
