"use client";

import {
    cloneElement,
    isValidElement,
    type CSSProperties,
    type ElementType,
    type HTMLAttributes,
    type ReactElement,
    type ReactNode,
    type Ref,
} from "react";
import { useInView } from "../hooks/useInView";

/* ============================================================
   REVEAL ON SCROLL — fades + lifts its children the first time
   they reach the viewport. Purely CSS transitions on opacity and
   transform; `prefers-reduced-motion` neutralises them in
   src/app/globals.css, so nothing is ever hidden from those visitors.

   <Reveal delay={80}>…</Reveal>            wraps in a <div>
   <Reveal as="li" delay={160}>…</Reveal>   renders any element
   <Reveal asChild>…</Reveal>               reuses the child's node
   <Reveal immediate>…</Reveal>             above-the-fold: animates
                                            from first paint instead
                                            of waiting for the observer
   ============================================================ */
type RevealVariant = "up" | "fade" | "left" | "zoom";

const VARIANTS: Record<RevealVariant, string> = {
    up: "",
    fade: "reveal-fade",
    left: "reveal-left",
    zoom: "reveal-zoom",
};

interface RevealProps extends HTMLAttributes<HTMLElement> {
    children?: ReactNode;
    as?: ElementType;
    variant?: RevealVariant;
    delay?: number;
    threshold?: number;
    className?: string;
    asChild?: boolean;
    immediate?: boolean;
}

/** The props Reveal reads off — and merges into — an `asChild` element. */
interface ChildProps {
    className?: string;
    style?: CSSProperties;
    ref?: Ref<HTMLElement>;
}

const Reveal = ({
    children,
    as: Tag = "div",
    variant = "up",
    delay = 0,
    threshold = 0.15,
    className = "",
    asChild = false,
    immediate = false,
    ...rest
}: RevealProps) => {
    const [ref, inView] = useInView<HTMLElement>({ threshold, immediate });

    /* Above the fold, the entrance is a CSS animation rather than a
       JS-triggered transition — see .reveal-immediate in index.css.
       Both honour prefers-reduced-motion. */
    const classes = immediate
        ? ["reveal-immediate", className].filter(Boolean).join(" ")
        : [
              "reveal",
              VARIANTS[variant] ?? "",
              inView ? "reveal-in reveal-done" : "",
              className,
          ]
              .filter(Boolean)
              .join(" ");

    // Delay only matters on the way in; clearing it afterwards keeps a
    // later hover or layout change from waiting on it.
    const style = { "--reveal-delay": inView ? `${delay}ms` : "0ms" } as CSSProperties;

    if (asChild && isValidElement<ChildProps>(children)) {
        const child: ReactElement<ChildProps> = children;
        // React 19 treats `ref` as an ordinary prop, so forwarding it through
        // cloneElement is correct here. The lint rule cannot tell that this
        // ref is only ever read inside the observer effect, never in render.
        // eslint-disable-next-line react-hooks/refs
        return cloneElement(child, {
            ref,
            className: `${classes} ${child.props.className ?? ""}`.trim(),
            style: { ...style, ...child.props.style },
        });
    }

    return (
        <Tag ref={ref} className={classes} style={style} {...rest}>
            {children}
        </Tag>
    );
};

export default Reveal;
