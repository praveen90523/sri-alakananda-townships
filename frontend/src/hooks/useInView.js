import { useEffect, useRef, useState } from "react";

/* ============================================================
   useInView — one IntersectionObserver per element, disconnected
   the moment the element has been seen. Nothing re-animates when
   the user scrolls back up, and no scroll listener is attached.
   ============================================================ */
export const useInView = ({
    threshold = 0.15,
    rootMargin = "0px 0px -10% 0px",
    /* Skip the observer entirely and report visible from the first
       render. For content that is above the fold on every screen — a
       hero — "has it scrolled into view" is a question with a known
       answer, and asking it only delays the largest paint on the page. */
    immediate = false,
} = {}) => {
    const ref = useRef(null);

    // Resolved once, at mount, from the initialiser rather than from an
    // effect: on a browser with no IntersectionObserver the content is
    // visible on the very first paint instead of after a second render.
    const [inView, setInView] = useState(
        () => immediate || typeof IntersectionObserver === "undefined"
    );

    useEffect(() => {
        const node = ref.current;
        if (!node || inView) return undefined;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            { threshold, rootMargin }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, [threshold, rootMargin, inView]);

    return [ref, inView];
};

/* True when the visitor has asked the OS to reduce motion. Read once on
   mount and kept in sync, so parallax can be skipped entirely. */
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export const usePrefersReducedMotion = () => {
    // Read the current value up front, so the first render already knows
    // whether to animate. The effect below only keeps it in sync.
    const [reduced, setReduced] = useState(
        () =>
            typeof window !== "undefined" &&
            typeof window.matchMedia === "function" &&
            window.matchMedia(REDUCED_MOTION_QUERY).matches
    );

    useEffect(() => {
        if (typeof window === "undefined" || !window.matchMedia) return undefined;

        const query = window.matchMedia(REDUCED_MOTION_QUERY);

        const onChange = (event) => setReduced(event.matches);
        query.addEventListener("change", onChange);
        return () => query.removeEventListener("change", onChange);
    }, []);

    return reduced;
};
