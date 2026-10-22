"use client";

import { useState } from "react";
import { MapPin, Navigation, ExternalLink, Map as MapIcon } from "lucide-react";

interface MapEmbedProps {
    src: string;
    title: string;
    locationName?: string;
    address?: string;
    directionsUrl?: string;
    className?: string;
    minHeight?: string;
}

export default function MapEmbed({
    src,
    title,
    locationName,
    address,
    directionsUrl,
    className = "h-full w-full",
    minHeight = "280px",
}: MapEmbedProps) {
    const [isLoaded, setIsLoaded] = useState(false);

    return (
        <div
            className={`relative overflow-hidden rounded-panel border border-brand-border bg-brand-canvas transition-all duration-300 ${className}`}
            style={{ minHeight }}
        >
            {isLoaded ? (
                <>
                    <iframe
                        title={title}
                        src={src}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="h-full w-full border-0"
                    />
                    {directionsUrl && (
                        <a
                            href={directionsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-control bg-white/95 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-brand-navy shadow-soft backdrop-blur-sm transition-colors hover:bg-brand-tint"
                            aria-label={`Get directions to ${locationName || title}`}
                        >
                            <span>Get Directions</span>
                            <ExternalLink size={12} aria-hidden="true" />
                        </a>
                    )}
                </>
            ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center select-none">
                    {/* Subtle grid pattern background */}
                    <div
                        className="pointer-events-none absolute inset-0 opacity-[0.04]"
                        style={{
                            backgroundImage:
                                "radial-gradient(#0D1B4B 1.5px, transparent 1.5px), radial-gradient(#0D1B4B 1.5px, #F8F7F2 1.5px)",
                            backgroundSize: "24px 24px",
                            backgroundPosition: "0 0, 12px 12px",
                        }}
                        aria-hidden="true"
                    />

                    {/* Gradient overlay */}
                    <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-canvas via-white/80 to-brand-canvas"
                        aria-hidden="true"
                    />

                    {/* Content */}
                    <div className="relative z-10 flex max-w-md flex-col items-center">
                        <div className="mb-3.5 flex h-12 w-12 items-center justify-center rounded-full bg-brand-navy text-brand-gold shadow-card ring-4 ring-brand-gold/20">
                            <MapPin size={22} className="animate-pulse" aria-hidden="true" />
                        </div>

                        {locationName && (
                            <h4 className="font-serif text-[18px] font-semibold text-brand-navy mb-1">
                                {locationName}
                            </h4>
                        )}

                        {address && (
                            <p className="text-[13px] leading-relaxed text-brand-muted mb-5 max-w-sm">
                                {address}
                            </p>
                        )}

                        <div className="flex flex-wrap items-center justify-center gap-2.5">
                            <button
                                type="button"
                                onClick={() => setIsLoaded(true)}
                                className="btn-primary text-[12.5px] py-2 px-4 shadow-soft flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-transform"
                                aria-label={`Load interactive map for ${locationName || title}`}
                            >
                                <MapIcon size={14} aria-hidden="true" />
                                <span>Load Interactive Map</span>
                            </button>

                            {directionsUrl && (
                                <a
                                    href={directionsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-secondary text-[12.5px] py-2 px-3.5 flex items-center gap-1.5"
                                    aria-label={`Open directions to ${locationName || title} in Google Maps`}
                                >
                                    <Navigation size={13} aria-hidden="true" />
                                    <span>Get Directions</span>
                                    <ExternalLink size={11} aria-hidden="true" />
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
