/* ============================================================
   BACKEND ORIGIN — the Express API in backend/server.js.

   NEXT_PUBLIC_API_URL is the origin the BROWSER calls: the admin
   login, the blog editor and the keyword search on a post. It is
   inlined into the client bundle at build time, so it must only
   ever hold a public URL — never a key or a credential.

   API_URL is optional and server-only. When the Next.js server can
   reach the backend on a private address (same host, internal
   network), set it there and server-rendered pages fetch over that
   instead of going back out through the public origin. It falls
   back to NEXT_PUBLIC_API_URL, so one variable is enough.

   This replaced VITE_API_URL in the Next.js migration; the default
   is unchanged.
   ============================================================ */

const BASE_URL: string = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

/** Origin for server-side fetches. Never import this into a client component. */
export const serverApiUrl = (): string =>
    process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default BASE_URL;
