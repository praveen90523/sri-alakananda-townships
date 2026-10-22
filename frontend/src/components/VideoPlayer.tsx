"use client";

import { useEffect } from "react";
import { Minimize2, Maximize2, X } from "lucide-react";
import type { ProjectVideo } from "../data/videos";

/* ============================================================
   VIDEO PLAYER — one YouTube embed, two shapes.

   Plays inside the site. Nothing here sends a visitor to
   youtube.com, and nothing downloads or re-hosts a video: it is
   YouTube's own privacy-enhanced embed, so play, pause, seek,
   volume and fullscreen are the player's native controls, which
   is also the only way YouTube permits playback.

   HOW MINIMISING KEEPS PLAYING
   ----------------------------
   The expanded modal and the floating mini-player are THE SAME
   DOM TREE. Only className strings differ between the two
   states — same elements, same order, same nesting, so React
   updates attributes and never re-parents or remounts the
   <iframe>. An iframe that is moved in the DOM reloads and
   restarts playback from zero; an iframe whose wrapper merely
   changes size does not. That is the whole trick, and it is why
   the backdrop below is always rendered and toggled with classes
   rather than mounted conditionally.

   It is also why `src` is derived only from `video.youtubeId`:
   minimising does not change the object, so the attribute string
   is identical between renders and React leaves it alone.

   NOT NATIVE PICTURE-IN-PICTURE. A cross-origin YouTube iframe
   cannot be put into browser PiP by this page, so this is the
   site's own floating panel and is presented as nothing else.

   Props
   -----
   video       the active video, or null to render nothing
   minimized   which shape to wear
   onMinimize / onRestore / onClose
   ============================================================ */

/* playsinline keeps iOS Safari from hijacking playback into its own
   fullscreen player the moment it starts, which would defeat both the
   modal and the mini-player. */
const embedSrc = (youtubeId: string | null) =>
    `https://www.youtube-nocookie.com/embed/${youtubeId}` +
    `?autoplay=1&rel=0&modestbranding=1&playsinline=1`;

interface VideoPlayerProps {
    /** The video to play, or null when the player is closed. */
    video: ProjectVideo | null;
    minimized: boolean;
    onMinimize: () => void;
    onRestore: () => void;
    onClose: () => void;
}

const VideoPlayer = ({ video, minimized, onMinimize, onRestore, onClose }: VideoPlayerProps) => {
    /* Escape closes from either shape. Bound while a video is open. */
    useEffect(() => {
        if (!video) return undefined;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [video, onClose]);

    /* The page behind a modal must not scroll; the page behind a
       mini-player must, since browsing on is the point of it. */
    useEffect(() => {
        if (!video || minimized) return undefined;
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = previous;
        };
    }, [video, minimized]);

    if (!video) return null;

    /* Mobile bottom offset clears the sticky action bar (58px + safe
       area) so the mini-player never sits on Call / WhatsApp / Site
       Visit. From `sm` that bar is not rendered and the panel drops
       back to a normal corner inset. */
    const shell = minimized
        ? "fixed inset-x-0 bottom-0 z-[60] flex justify-end p-3 pb-[calc(58px+env(safe-area-inset-bottom,0px)+0.75rem)] pointer-events-none sm:inset-auto sm:bottom-6 sm:right-6 sm:p-0 sm:pb-0"
        : "fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6";

    const backdrop = minimized
        ? "pointer-events-none absolute inset-0 opacity-0"
        : "absolute inset-0 bg-brand-navy-deep/80 backdrop-blur-sm";

    const frame = minimized
        ? "pointer-events-auto relative w-full max-w-[19rem] overflow-hidden rounded-panel border border-brand-border bg-brand-navy-deep shadow-card-hover sm:max-w-[22rem]"
        : "relative w-full max-w-5xl overflow-hidden rounded-panel bg-brand-navy-deep shadow-card-hover";

    return (
        <div className={shell} role="dialog" aria-modal={!minimized} aria-label={`${video.title} video`}>
            <div
                className={backdrop}
                aria-hidden="true"
                onClick={minimized ? undefined : onMinimize}
            />

            <div className={frame}>
                <div className="relative w-full aspect-video bg-black">
                    <iframe
                        src={embedSrc(video.youtubeId)}
                        title={`${video.title} — project video`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                        allowFullScreen
                        className="absolute inset-0 h-full w-full border-0"
                    />
                </div>

                <div className="flex items-center gap-3 px-3 py-2.5 sm:px-4 sm:py-3">
                    <div className="min-w-0 flex-1">
                        <p className="truncate font-serif text-[14px] font-semibold text-white sm:text-[16px]">
                            {video.title}
                        </p>
                        <p className="truncate text-[11.5px] text-brand-on-dark sm:text-[12.5px]">
                            {video.location}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={minimized ? onRestore : onMinimize}
                        aria-label={minimized ? "Expand video player" : "Minimise video player"}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                    >
                        {minimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
                    </button>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close video player"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                    >
                        <X size={17} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VideoPlayer;
