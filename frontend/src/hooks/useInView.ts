import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";

/* ============================================================
   useInView — one IntersectionObserver per element, disconnected
   the moment the element has been seen. Nothing re-animates when
   the user scrolls back up, and no scroll listener is attached.

   The first render is the same on the server and in the browser —
   hidden, unless `immediate` — so hydration never disagrees with
   the server HTML. The observer takes over from there.
   ============================================================ */
interface InViewOptions {
    threshold?: number;
    rootMargin?: string;
    immediate?: boolean;
}

export const useInView = <T extends Element = HTMLElement>({
    threshold = 0.15,
    rootMargin = "0px 0px -10% 0px",
    /* Skip the observer entirely and report visible from the first
       render. For content that is above the fold on every screen — a
       hero — "has it scrolled into view" is a question with a known
       answer, and asking it only delays the largest paint on the page. */
    immediate = false,
}: InViewOptions = {}): [RefObject<T | null>, boolean] => {
    const ref = useRef<T | null>(null);

    // Only `immediate` is known before the browser is: anything that
    // depends on IntersectionObserver must wait for the effect, or the
    // server and client first renders would differ.
    const [inView, setInView] = useState(immediate);

    useEffect(() => {
        const node = ref.current;
        if (!node || inView) return undefined;

        // No observer (a very old browser): show the content on the next
        // frame rather than leaving it hidden for good.
        if (typeof IntersectionObserver === "undefined") {
            const frame = requestAnimationFrame(() => setInView(true));
            return () => cancelAnimationFrame(frame);
        }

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

/* True when the visitor has asked the OS to reduce motion, kept in
   sync so parallax can be skipped entirely.

   useSyncExternalStore rather than state + effect: the server has no
   media query to read, so it renders the "motion allowed" answer, and
   React swaps in the browser's real answer straight after hydration
   without a mismatch warning. */
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const canMatchMedia = () =>
    typeof window !== "undefined" && typeof window.matchMedia === "function";

const subscribeReducedMotion = (onChange: () => void) => {
    if (!canMatchMedia()) return () => {};
    const query = window.matchMedia(REDUCED_MOTION_QUERY);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
};

const getReducedMotion = () => canMatchMedia() && window.matchMedia(REDUCED_MOTION_QUERY).matches;

const getServerReducedMotion = () => false;

export const usePrefersReducedMotion = (): boolean =>
    useSyncExternalStore(subscribeReducedMotion, getReducedMotion, getServerReducedMotion);
