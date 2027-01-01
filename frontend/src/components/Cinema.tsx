"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Moon, Sun } from "lucide-react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import manifest from "../data/cinema.json";
import { SITE_VISIT_PATH } from "../data/site";
import "./cinema.css";

type Phase = keyof typeof manifest;
const frameUrl = (phase: Phase, number: number, mobile: boolean) =>
  `/cinema/${phase}/${number}-${mobile ? 680 : 1280}.webp`;

export default function Cinema({ opening = false }: { opening?: boolean }) {
  const [phase, setPhase] = useState<Phase>(opening ? "day" : "night");
  const section = useRef<HTMLElement>(null);
  const screen = useRef<HTMLCanvasElement>(null);
  const meter = useRef<HTMLProgressElement>(null);

  useEffect(() => {
    if (!opening || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const lenis = new Lenis({
      anchors: true,
      autoRaf: true,
      smoothWheel: true,
      prevent: (el) => el.closest("#mobile-nav") !== null,
    });
    lenis.on("scroll", ScrollTrigger.update);
    return () => lenis.destroy();
  }, [opening]);

  useEffect(() => {
    const el = section.current!;
    const canvas = screen.current!;
    const progress = meter.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add(
      {
        mobile: "(max-width: 700px) and (orientation: portrait)",
        reduced: "(prefers-reduced-motion: reduce)",
        all: "all",
      },
      (context) => {
        const mobile = !!context.conditions?.mobile;
        const device = navigator as Navigator & {
          deviceMemory?: number;
          connection?: { saveData?: boolean };
        };
        if (
          context.conditions?.reduced ||
          device.connection?.saveData ||
          (device.deviceMemory ?? 8) <= 2
        ) {
          el.dataset.static = "true";
          return () => {
            delete el.dataset.static;
          };
        }
        const frames = manifest[phase][mobile ? "mobile" : "desktop"];
        const cache = new Map<number, HTMLImageElement>();
        const pending = new Set<number>();
        const failed = new Set<number>();
        const radius = mobile ? 4 : 6;
        let paint = 0;
        let target = 0,
          direction = 1,
          shown = -1,
          active = false,
          disposed = false;
        const draw = () => {
          let nearest = -1;
          for (const index of cache.keys()) {
            if (
              nearest < 0 ||
              Math.abs(index - target) < Math.abs(nearest - target)
            )
              nearest = index;
          }
          const img = cache.get(nearest);
          if (!img || nearest === shown) return;
          const scale = Math.max(
            canvas.width / img.width,
            canvas.height / img.height,
          );
          const w = img.width * scale,
            h = img.height * scale;
          ctx.drawImage(
            img,
            (canvas.width - w) / 2,
            (canvas.height - h) / 2,
            w,
            h,
          );
          shown = nearest;
          canvas.style.opacity = "1";
          canvas.dataset.frame = String(frames[nearest]);
        };
        const scheduleDraw = () => {
          if (paint) return;
          paint = requestAnimationFrame(() => {
            paint = 0;
            draw();
          });
        };
        const fill = () => {
          if (!active || disposed) return;
          const nearby = [target];
          for (let i = 1; i <= radius; i++) nearby.push(target + direction * i);
          nearby.push(target - direction, target - direction * 2);
          const wanted = nearby.filter((i) => i >= 0 && i < frames.length);
          for (const i of cache.keys())
            if (!wanted.includes(i) && i !== shown) cache.delete(i);
          const usable = wanted.filter((i) => !failed.has(i));
          progress.value = usable.length
            ? usable.filter((i) => cache.has(i)).length / usable.length
            : 1;
          progress.hidden = progress.value === 1;
          for (const i of usable) {
            if (pending.size >= (mobile ? 3 : 4)) break;
            if (pending.has(i) || cache.has(i)) continue;
            pending.add(i);
            const img = new window.Image();
            img.decoding = "async";
            img.src = frameUrl(phase, frames[i], mobile);
            img
              .decode()
              .then(() => {
                // During a fast scroll the requested frame can leave the
                // preload window before it decodes. It can still move the
                // film closer to the current position while newer frames load.
                const distance = Math.abs(i - target);
                const advancesPlayback =
                  shown === -1 || distance < Math.abs(shown - target);
                if (active && !disposed && (distance <= radius || advancesPlayback)) {
                  cache.set(i, img);
                  draw();
                }
              })
              .catch(() => failed.add(i))
              .finally(() => {
                pending.delete(i);
                fill();
              });
          }
        };
        const size = new ResizeObserver(() => {
          const dpr = Math.min(
            devicePixelRatio,
            1.5,
            (mobile ? 950 : 1800) / canvas.clientWidth,
          );
          canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
          canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
          shown = -1;
          draw();
        });
        size.observe(canvas);
        const visibility = new IntersectionObserver(
          ([entry]) => {
            active = entry.isIntersecting;
            if (active) fill();
            else {
              cache.clear();
              shown = -1;
            }
          },
          { rootMargin: "100px" },
        );
        visibility.observe(el);
        const trigger = ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          onUpdate(self) {
            const next = Math.round(self.progress * (frames.length - 1));
            el.style.setProperty("--position", String(self.progress));
            if (next === target) return;
            direction = next > target ? 1 : -1;
            target = next;
            scheduleDraw();
            fill();
          },
        });
        return () => {
          disposed = true;
          cancelAnimationFrame(paint);
          trigger.kill();
          size.disconnect();
          visibility.disconnect();
          cache.clear();
          canvas.style.opacity = "0";
          delete canvas.dataset.frame;
          progress.hidden = true;
        };
      },
    );
    return () => mm.revert();
  }, [phase]);

  const Title = opening ? "h1" : "h2";
  return (
    <section
      ref={section}
      className="film"
      aria-label={opening ? "Township introduction" : "Evening township film"}
    >
      <div className="film-screen">
        <picture>
          <source
            media="(max-width:700px) and (orientation:portrait)"
            srcSet={frameUrl(phase, manifest[phase].mobile[0], true)}
          />
          {/* The poster also serves readers with motion or data-saving preferences. */}
          <img
            alt=""
            src={frameUrl(phase, manifest[phase].desktop[0], false)}
            loading={opening ? "eager" : "lazy"}
            fetchPriority={opening ? "high" : "low"}
          />
        </picture>
        <canvas aria-hidden="true" ref={screen} />
        <div className="film-shade" />
        <div className="film-layout">
          <div className="film-switch" role="group" aria-label="Lighting">
            {(["day", "night"] as const).map((mode) => {
              const Icon = mode === "day" ? Sun : Moon;
              return (
                <button
                  key={mode}
                  aria-pressed={phase === mode}
                  onClick={() => setPhase(mode)}
                >
                  <Icon size={15} />
                  {mode}
                </button>
              );
            })}
          </div>
          <div className="film-copy">
            <p className="film-kicker">
              {opening ? "Plotted developments" : "The township film"}
            </p>
            <Title>
              {opening ? (
                <>
                  Sri Alakananda
                  <br />
                  <em>Townships</em>
                </>
              ) : (
                <>
                  The township
                  <br />
                  <em>{phase === "day" ? "in daylight" : "after dark"}</em>
                </>
              )}
            </Title>
            <p className="film-description">
              {opening
                ? "Residential plots across the Visakhapatnam region."
                : "Explore the avenues and open spaces of the conceptual layout."}
            </p>
            <Link
              className="film-link"
              href={opening ? "#featured-layout" : SITE_VISIT_PATH}
            >
              {opening ? "Explore the featured layout" : "Book a site visit"}{" "}
              <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="film-caption">
            <a href={opening ? "#about" : "#site-visit"}>
              <ArrowDown size={15} />{" "}
              {opening ? "Discover the township" : "Visit the site"}
            </a>
            <span>Conceptual visualization</span>
          </div>
          <progress
            ref={meter}
            className="film-buffer"
            aria-label="Nearby frames loaded"
            max={1}
            hidden
          />
        </div>
      </div>
    </section>
  );
}
