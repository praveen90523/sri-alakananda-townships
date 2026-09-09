import { Link } from "react-router-dom";
import { ArrowRight, Home, Phone } from "lucide-react";
import Seo from "../Components/Seo";

const NotFound = () => (
    <main className="w-full bg-brand-canvas">
        {/* noindex: a 404 must never enter the index, and a JS-rendered
            SPA cannot send a 404 status by itself. The host also needs a
            real 404 status for unknown paths — see public/robots.txt and
            the deployment note in scripts/prerender-head.mjs. */}
        <Seo
            title="Page Not Found | Sri Alakananda Townships"
            description="The page you are looking for is not available. Browse our VMRDA and VUDA approved plotted developments across Visakhapatnam, Vizianagaram and Anakapalli."
            path="/404"
            robots="noindex, follow"
        />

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
                <Link to="/projects" className="btn-primary w-full sm:w-auto">
                    View All Projects
                    <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/" className="btn-secondary w-full sm:w-auto">
                    <Home size={16} aria-hidden="true" />
                    Back Home
                </Link>
                <Link to="/contact" className="btn-secondary w-full sm:w-auto">
                    <Phone size={16} aria-hidden="true" />
                    Contact Us
                </Link>
            </div>
        </div>
    </main>
);

export default NotFound;
