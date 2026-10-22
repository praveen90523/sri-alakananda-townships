"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Home, Phone, RefreshCw } from "lucide-react";

import { PHONE_DISPLAY, PHONE_TEL } from "../data/site";

/* ============================================================
   ERROR BOUNDARY — a page failed to render.

   In practice this is the blog: its pages are read from the Express
   API at request time, and when that API cannot be reached the post
   genuinely cannot be shown. Saying "not found" would be wrong, so
   this says what happened, offers a retry, and keeps the phone
   number in reach — the one thing a buyer on this page came for.

   Same layout and classes as the 404 page.
   ============================================================ */
export default function RouteError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <main className="w-full bg-brand-canvas">
            <div className="container-x flex min-h-[52vh] flex-col items-center justify-center py-20 text-center">
                <p className="eyebrow mb-3">Something went wrong</p>
                <h1 className="font-serif font-semibold text-brand-navy">This page could not be loaded</h1>
                <p className="section-lede mt-4 max-w-lg">
                    Please try again in a moment. If it keeps happening, call us on{" "}
                    <a href={`tel:${PHONE_TEL}`} className="numeric-phone font-semibold text-brand-navy">
                        {PHONE_DISPLAY}
                    </a>
                    .
                </p>
                <div className="mt-8 flex w-full max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
                    <button type="button" onClick={reset} className="btn-primary w-full sm:w-auto">
                        <RefreshCw size={16} aria-hidden="true" />
                        Try Again
                    </button>
                    <Link href="/" className="btn-secondary w-full sm:w-auto">
                        <Home size={16} aria-hidden="true" />
                        Back Home
                    </Link>
                    <Link href="/contact" className="btn-secondary w-full sm:w-auto">
                        <Phone size={16} aria-hidden="true" />
                        Contact Us
                    </Link>
                </div>
            </div>
        </main>
    );
}
