import Link from "next/link";
import { ArrowRight, Home, Phone } from "lucide-react";

const NotFound = () => (
    <main className="w-full bg-brand-canvas">
        {/* noindex, and a real 404 status: src/app/not-found.tsx renders
            this for every unmatched URL and every notFound() a route
            calls, and Next.js sends both. */}

        <div className="container-x flex min-h-[52vh] flex-col items-center justify-center py-20 text-center">
            <p className="eyebrow mb-3">Error 404</p>
            <h1 className="font-serif font-semibold text-brand-navy">Page Not Found</h1>
            <p className="section-lede mt-4 max-w-lg">
                The page you are looking for may have moved or no longer exists. Explore
                our approved layouts instead.
            </p>
            {/* Three CTAs never fit one phone row; stacked they read as a
                list rather than three ragged widths. */}
            <div className="mt-8 flex w-full max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
                <Link href="/projects" className="btn-primary w-full sm:w-auto">
                    View All Projects
                    <ArrowRight size={16} aria-hidden="true" />
                </Link>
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

export default NotFound;
