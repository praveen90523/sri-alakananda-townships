import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

/* ============================================================
   BREADCRUMBS — visible, crawlable trail.

   Lifted verbatim out of ProjectDetail so every page draws the
   same trail from the same markup and the same classes. The
   styling is unchanged from what the project pages already
   showed: 12/14px muted text, gold-free chevrons, current page
   in navy.

   The matching BreadcrumbList JSON-LD is built from the SAME
   `trail` array in src/data/seo.js, so the structured data can
   never describe a path the page does not visibly show — which is
   the thing Google actually checks breadcrumb markup for.

   @param {{name: string, path?: string}[]} trail
          The last entry is rendered as the current page and is
          never a link, whether or not it carries a path.
   ============================================================ */

const Breadcrumbs = ({ trail, className = "" }) => {
    if (!trail?.length) return null;

    return (
        <nav aria-label="Breadcrumb" className={className}>
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-brand-muted sm:text-sm">
                {trail.map((crumb, index) => {
                    const isLast = index === trail.length - 1;

                    return (
                        <li key={`${crumb.name}-${index}`} className="flex items-center gap-1.5">
                            {index > 0 && (
                                <ChevronRight
                                    size={14}
                                    className="text-brand-muted/60"
                                    aria-hidden="true"
                                />
                            )}
                            {isLast ? (
                                <span aria-current="page" className="font-medium text-brand-navy">
                                    {crumb.name}
                                </span>
                            ) : crumb.path ? (
                                <Link
                                    to={crumb.path}
                                    className="transition-colors hover:text-brand-navy"
                                >
                                    {crumb.name}
                                </Link>
                            ) : (
                                <span>{crumb.name}</span>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
};

export default Breadcrumbs;
