import { useState } from "react";
import { IMAGE_FALLBACK } from "../data/projects";

/* Image that swaps to a branded placeholder if the source 404s,
   so a missing project photo never leaves a broken frame. */
const ProjectImage = ({
    src,
    alt,
    className = "",
    loading = "lazy",
    ...rest
}) => {
    const [failed, setFailed] = useState(false);

    return (
        <img
            src={failed || !src ? IMAGE_FALLBACK : src}
            alt={alt}
            loading={loading}
            decoding="async"
            onError={() => setFailed(true)}
            className={className}
            {...rest}
        />
    );
};

export default ProjectImage;
