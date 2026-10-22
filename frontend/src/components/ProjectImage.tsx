"use client";

import { useState, type ImgHTMLAttributes } from "react";
import Image from "next/image";
import { IMAGE_FALLBACK } from "../data/projects";

/* Image that swaps to a branded placeholder if the source 404s,
   so a missing project photo never leaves a broken frame.

   Rendered through next/image, so a 2 MB Cloudinary PNG reaches a
   phone as a resized WebP/AVIF at the width the slot actually needs.
   `width`/`height` are the intrinsic box the slot crops to — the
   rendered size still comes from `className`, exactly as before.
   Every host a project photo can come from must be listed under
   `images.remotePatterns` in next.config.ts.

   `natural` keeps a plain <img> for the lightbox, which has to show
   the photograph at its own aspect ratio rather than a declared box. */
interface ProjectImageProps
    extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "loading"> {
    src: string | null | undefined;
    alt: string;
    loading?: "lazy" | "eager";
    width?: number;
    height?: number;
    sizes?: string;
    natural?: boolean;
}

const ProjectImage = ({
    src,
    alt,
    className = "",
    loading = "lazy",
    width = 800,
    height = 600,
    sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
    natural = false,
    ...rest
}: ProjectImageProps) => {
    const [failed, setFailed] = useState(false);
    const source = failed || !src ? IMAGE_FALLBACK : src;

    if (natural) {
        return (
            // eslint-disable-next-line @next/next/no-img-element -- the lightbox needs the photo's natural aspect ratio
            <img
                src={source}
                alt={alt}
                loading={loading}
                decoding="async"
                onError={() => setFailed(true)}
                className={className}
                {...rest}
            />
        );
    }

    return (
        <Image
            src={source}
            alt={alt}
            width={width}
            height={height}
            sizes={sizes}
            /* An eager image is an above-the-fold one, so it is preloaded
               from the document head; next/image rejects both at once. */
            {...(loading === "eager" ? { preload: true } : { loading })}
            onError={() => setFailed(true)}
            className={className}
            {...rest}
        />
    );
};

export default ProjectImage;
