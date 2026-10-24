import Link from "next/link";
import { ArrowRight, FileText, LandPlot, MapPin, Ruler } from "lucide-react";
import HeroCanvas from "./HeroCanvas";
import ProjectImage from "./ProjectImage";
import StatusBadge from "./projects/StatusBadge";
import { isIllustrative } from "../data/media";
import type { Project } from "../types/project";

/* ============================================================
   PROJECT CARD — the unit of discovery. Used on the home page,
   the Projects listing, the related rail on a detail page and the
   Contact page.

   WHAT A CARD HAS TO ANSWER, IN ORDER
   -----------------------------------
     what is it        → the photograph and the lifecycle stamp
     what kind         → the type chip (Plots / Ind. Houses)
     where             → locality, region
     is it real        → the L.P. number, printed not implied
     how big           → extent · units · plot size
     what next         → one CTA, the whole footer of the card

   Every one of those is read off src/data/projects.ts, and any
   field the source does not publish is simply absent — the spec
   row filters itself rather than printing a dash. Sri Shanti Nivas
   publishes no plot count, so its card shows two facts, not three
   with a gap.

   variant "full"    — everything above (listings, home page)
   variant "compact" — photograph, name, locality (rails, sidebars)

   Styling is entirely .card-premium / .chip / .spec-* from the
   global system. Nothing here declares a colour or a shadow.
   ============================================================ */

interface ProjectCardProps {
    project: Project;
    variant?: "full" | "compact";
    imageLoading?: "lazy" | "eager";
}

const ProjectCard = ({ project, variant = "full", imageLoading = "lazy" }: ProjectCardProps) => {
    const compact = variant === "compact";
    const kind = project.type === "Ind. Houses" ? "individual houses" : "plotted development";

    /* An illustration must not be described as a picture of the site.
       See isIllustrative in src/data/media.ts — the flag lives on the
       asset, so genuine client photography keeps the plain wording. */
    const imageAlt = isIllustrative(project.image)
        ? `Illustrative visual representing ${project.name}, a planned ${kind} at ${project.address}. Not a photograph of the site.`
        : `${project.name} — ${kind} at ${project.address}`;

    /* Facts, in the order a buyer scans them. Filtered, never padded. */
    const specs = [
        { icon: Ruler, label: "Extent", value: project.extent },
        {
            icon: LandPlot,
            /* The unit published with the count, not the project type:
               Bhadradri is an Ind. Houses project sold as 54 plots. */
            label: /Houses$/i.test(project.plots ?? "") ? "Houses" : "Plots",
            value: project.plots?.replace(/\s*(Plots|Houses)$/i, ""),
        },
        { icon: MapPin, label: "Plot Size", value: project.size },
    ].filter((spec) => Boolean(spec.value));

    return (
        <article className="group h-full">
            <Link
                href={project.path}
                aria-label={`View details for ${project.name}, ${project.address}`}
                className="card-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
            >
                {/* ---------- Photograph ---------- */}
                <div className={`relative overflow-hidden ${compact ? "frame-3x2" : "frame-4x3"}`}>
                    {/* No photograph → the branded canvas, not a remote
                        placeholder image. Ten cards on the projects page
                        would otherwise mean ten requests to a third-party
                        placeholder host, and a broken grid the day it is
                        unreachable. This is CSS and costs nothing.

                        The badges, type chip and locality already sit on
                        this frame, so it is never a bare rectangle. */}
                    {project.image ? (
                        <ProjectImage
                            src={project.image}
                            alt={imageAlt}
                            loading={imageLoading}
                            className="h-full w-full object-cover transition-transform duration-[900ms] ease-premium group-hover:scale-[1.06] motion-reduce:transform-none"
                        />
                    ) : (
                        <HeroCanvas />
                    )}

                    {/* Gradient foot, so a pale photograph can never wash out
                        the stamps sitting on it. */}
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-brand-navy-deep/55 via-brand-navy-deep/12 to-transparent"
                    />

                    <StatusBadge
                        category={project.category}
                        label={project.cardStatus}
                        className="absolute left-3 top-3 shadow-soft"
                    />

                    {!compact && (
                        <span className="chip chip-on-dark absolute right-3 top-3">
                            {project.type}
                        </span>
                    )}

                    {/* Locality sits ON the photograph rather than under it —
                        it is the second thing anyone reads after the picture,
                        and putting it here buys the card body back for facts. */}
                    <span className="absolute inset-x-4 bottom-3 flex items-center gap-1.5 text-[12.5px] font-medium text-white drop-shadow-sm">
                        <MapPin size={14} className="shrink-0 text-brand-gold" aria-hidden="true" />
                        <span className="line-clamp-2">{project.address}</span>
                    </span>
                </div>

                {/* ---------- Body ---------- */}
                <div className={`flex flex-1 flex-col ${compact ? "gap-2 p-4" : "gap-4 p-5 sm:p-6"}`}>
                    <h3
                        className={`font-serif font-semibold leading-snug text-brand-navy transition-colors duration-200 group-hover:text-brand-navy-hover ${
                            compact ? "text-[16px]" : "text-[20px] sm:text-[21px]"
                        }`}
                    >
                        {project.name}
                    </h3>

                    {compact ? (
                        <p className="flex items-center gap-1.5 text-[12.5px] leading-snug text-brand-muted">
                            <MapPin size={13} className="shrink-0 text-brand-navy" aria-hidden="true" />
                            {project.address}
                        </p>
                    ) : (
                        <>
                            {/* The approval line. Printed verbatim — a card that
                                summarises an L.P. number is a card nobody can
                                check. */}
                            <p className="flex items-start gap-2 text-[12px] font-medium leading-[1.5] text-brand-muted">
                                <FileText
                                    size={13}
                                    className="mt-0.5 shrink-0 text-brand-gold"
                                    aria-hidden="true"
                                />
                                <span className="numeric-meta break-words">{project.lpNo}</span>
                            </p>

                            {specs.length > 0 && (
                                /* Column count follows the number of facts that
                                   actually exist, so a layout with no published
                                   plot count gets two full-width cells rather
                                   than two cells and a hole. Inline because the
                                   count is data, not a design decision. */
                                <dl
                                    style={{
                                        gridTemplateColumns: `repeat(${specs.length}, minmax(0, 1fr))`,
                                    }}
                                    className="grid gap-px overflow-hidden rounded-card border border-brand-border bg-brand-border"
                                >
                                    {specs.map((spec) => (
                                        <div key={spec.label} className="bg-brand-canvas px-2.5 py-3 text-center">
                                            <dt className="text-[9.5px] font-semibold uppercase tracking-[0.1em] text-brand-muted">
                                                {spec.label}
                                            </dt>
                                            {/* numeric-data, not font-serif: three cells
                                                side by side only line up if the figures
                                                are tabular, and Playfair has no such
                                                feature. */}
                                            {/* text-balance so a range never breaks as
                                                "150 - 400 Sq." / "Yds" — it splits at the
                                                value instead, keeping the unit whole. */}
                                            <dd className="numeric-data mt-1 text-balance text-[14px] leading-tight text-brand-navy">
                                                {spec.value}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            )}

                            <span className="link-cta mt-auto border-t border-brand-border pt-4 group-hover:gap-2.5 group-hover:text-brand-navy-hover">
                                View Project
                                <ArrowRight size={13} aria-hidden="true" />
                            </span>
                        </>
                    )}
                </div>
            </Link>
        </article>
    );
};

export default ProjectCard;
