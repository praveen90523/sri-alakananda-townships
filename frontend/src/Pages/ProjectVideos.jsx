import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, MapPin, Play } from "lucide-react";

import Seo from "../Components/Seo";
import PageHero from "../Components/PageHero";
import Breadcrumbs from "../Components/Breadcrumbs";
import Reveal from "../Components/Reveal";
import VideoPlayer from "../Components/VideoPlayer";
import { VIDEOS_HERO, youtubeThumbnail } from "../data/media";
import { VIDEO_MENU_GROUPS } from "../data/videos";
import { PROJECTS } from "../data/projects";
import { fullGraphForPath, getRouteSeo } from "../data/seo.js";

/* ============================================================
   PROJECT VIDEOS — the walkthroughs, played inside the site.

   Every video here is a real upload on the company's own
   channel, listed in src/data/videos.js. Nothing is invented and
   nothing is embedded that has no YouTube id: Royal Resorts is
   declared there with `youtubeId: null` because no walkthrough
   has been filmed for it, so it is filtered out rather than
   shown as a card that cannot play.

   WHY THE PROJECT JOIN
   --------------------
   The route and the address a card links to already exist on the
   project record, so they are read from PROJECTS rather than
   copied into the video data. src/data/videos.js keeps only what
   is genuinely about the video — its id, its title, its region —
   and a video whose slug has no matching project simply renders
   without the "View Project" action.

   ONE PLAYER, LOADED ON DEMAND
   ----------------------------
   The grid is thumbnails only. No <iframe> exists until someone
   presses play, and there is never more than one, so opening this
   page costs no YouTube player at all. See VideoPlayer for how
   minimising keeps that single embed alive.
   ============================================================ */

const PROJECT_BY_SLUG = new Map(PROJECTS.map((project) => [project.slug, project]));

/* Flattened and enriched once at module scope — the list cannot
   change at runtime, so there is nothing here for a hook to do. */
const PLAYABLE_VIDEOS = VIDEO_MENU_GROUPS.flatMap((group) =>
    group.videos
        .filter((video) => Boolean(video.youtubeId))
        .map((video) => {
            const project = PROJECT_BY_SLUG.get(video.slug) ?? null;
            return {
                ...video,
                regionSlug: group.slug,
                regionName: group.name,
                projectPath: project?.path ?? null,
                location: project?.address ?? video.location,
            };
        })
);

/* Only regions that actually have a playable video become filters.
   Anakapalli is declared in the video data with an empty list, so it
   never appears here — a filter that always returns nothing is worse
   than no filter. The bar itself is hidden unless there are at least
   two regions to switch between. */
const REGION_FILTERS = [...new Set(PLAYABLE_VIDEOS.map((v) => v.regionSlug))].map(
    (slug) => ({
        slug,
        name: PLAYABLE_VIDEOS.find((v) => v.regionSlug === slug).regionName,
    })
);

const VIDEOS_SEO = getRouteSeo("/projects/videos");

const VideoCard = ({ video, isTarget, onPlay }) => {
    const cardRef = useRef(null);

    useEffect(() => {
        if (isTarget && cardRef.current) {
            cardRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    }, [isTarget]);

    return (
        <article
            ref={cardRef}
            id={video.slug}
            className={`card-premium ${isTarget ? "ring-2 ring-brand-gold ring-offset-2" : ""}`}
        >
            {/* The whole frame is the play control. `hq` rather than
                `maxres`: every upload has a hqdefault, not every upload
                has a maxresdefault, and a missing one renders as a broken
                frame. */}
            <button
                type="button"
                onClick={() => onPlay(video)}
                aria-label={`Play the ${video.title} project video`}
                className="group relative block w-full overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold"
            >
                <span className="block aspect-video bg-brand-tint">
                    <img
                        src={youtubeThumbnail(video.youtubeId, "hq")}
                        alt={`${video.title} at ${video.location} — project video thumbnail`}
                        width={480}
                        height={360}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-[900ms] ease-premium group-hover:scale-[1.04] motion-reduce:transform-none"
                    />
                </span>

                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-brand-navy-deep/25 transition-colors duration-300 group-hover:bg-brand-navy-deep/40"
                />

                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-brand-navy shadow-card transition-transform duration-300 ease-premium group-hover:scale-110 motion-reduce:transform-none">
                        <Play size={24} className="ml-1" fill="currentColor" />
                    </span>
                </span>
            </button>

            <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
                <div>
                    <h3 className="font-serif text-[19px] font-semibold leading-snug text-brand-navy">
                        {video.title}
                    </h3>
                    <p className="mt-1.5 flex items-start gap-1.5 text-[13.5px] leading-snug text-brand-muted">
                        <MapPin size={14} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden="true" />
                        {video.location}
                    </p>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-brand-border pt-4">
                    <button type="button" onClick={() => onPlay(video)} className="btn-primary btn-sm">
                        <Play size={14} fill="currentColor" aria-hidden="true" />
                        Watch Video
                    </button>

                    {video.projectPath && (
                        <Link to={video.projectPath} className="btn-secondary btn-sm">
                            View Project
                            <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                    )}
                </div>
            </div>
        </article>
    );
};

const ProjectVideos = () => {
    const { slug } = useParams();
    const [region, setRegion] = useState("all");
    const [activeVideo, setActiveVideo] = useState(null);
    const [minimized, setMinimized] = useState(false);

    const visibleVideos = useMemo(
        () =>
            region === "all"
                ? PLAYABLE_VIDEOS
                : PLAYABLE_VIDEOS.filter((video) => video.regionSlug === region),
        [region]
    );

    /* A new video always opens expanded, never into the corner. */
    const playVideo = (video) => {
        setActiveVideo(video);
        setMinimized(false);
    };

    const activeRegionName =
        region === "all"
            ? "All districts"
            : REGION_FILTERS.find((f) => f.slug === region)?.name ?? "All districts";

    return (
        <main className="w-full bg-brand-canvas">
            <Seo
                {...VIDEOS_SEO}
                image={VIDEOS_HERO.src}
                imageAlt={VIDEOS_HERO.alt}
                jsonLd={fullGraphForPath("/projects/videos")}
            />

            <PageHero
                eyebrow="Watch Our Projects"
                title="Project Videos"
                description="Explore our project videos, locations, layouts and development highlights from Sri Alakananda Townships."
            />

            <div className="border-b border-brand-border bg-brand-canvas">
                <div className="container-x py-3">
                    <Breadcrumbs trail={VIDEOS_SEO.breadcrumb} />
                </div>
            </div>

            <section className="bg-brand-canvas" aria-labelledby="videos-heading">
                <div className="container-x section-pad">
                    {/* Keeps the outline h1 › h2 › h3 intact without
                        printing a heading the design does not want. */}
                    <h2 id="videos-heading" className="sr-only">
                        {`Project videos — ${activeRegionName}`}
                    </h2>

                    {REGION_FILTERS.length > 1 && (
                        <div
                            role="group"
                            aria-label="Filter videos by district"
                            className="no-scrollbar mb-8 flex items-center gap-2 overflow-x-auto pb-1"
                        >
                            {[{ slug: "all", name: "All" }, ...REGION_FILTERS].map((filter) => {
                                const isActive = region === filter.slug;
                                return (
                                    <button
                                        key={filter.slug}
                                        type="button"
                                        onClick={() => setRegion(filter.slug)}
                                        aria-pressed={isActive}
                                        className={`shrink-0 rounded-control border px-4 py-2 font-sans text-[12px] font-semibold uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 ${
                                            isActive
                                                ? "border-brand-navy bg-brand-navy text-white"
                                                : "border-brand-border bg-white text-brand-navy hover:bg-brand-tint"
                                        }`}
                                    >
                                        {filter.name}
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                        {visibleVideos.map((video, index) => (
                            <Reveal as="li" key={video.slug} delay={(index % 3) * 90} className="h-full">
                                <VideoCard
                                    video={video}
                                    isTarget={slug === video.slug}
                                    onPlay={playVideo}
                                />
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </section>

            <VideoPlayer
                video={activeVideo}
                minimized={minimized}
                onMinimize={() => setMinimized(true)}
                onRestore={() => setMinimized(false)}
                onClose={() => {
                    setActiveVideo(null);
                    setMinimized(false);
                }}
            />
        </main>
    );
};

export default ProjectVideos;
