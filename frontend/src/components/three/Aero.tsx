"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { chapters, modes, quality, visit, project } from "../../data/aero";
import "./aero.css";
const Scene = dynamic(() => import("./Scene"), { ssr: false });
class Boundary extends Component<{ fail: () => void; children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.fail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function Aero({ home = false }: { home?: boolean }) {
  const player = useRef<HTMLDialogElement>(null);
  const [watching, watch] = useState(false);
  function jump(i: number) {
    const el = root.current!;
    const start =
      el.getBoundingClientRect().top + window.scrollY - innerHeight * 0.12;
    window.scrollTo({
      top: start + ((el.offsetHeight - innerHeight * 0.88) * i) / 8,
      behavior: "instant",
    });
  }
  const root = useRef<HTMLElement>(null),
    progress = useRef(0);
  const [manual, explore] = useState(false),
    [plot, pick] = useState(0),
    [names, ready] = useState<string[]>([]);
  const [light, setLight] = useState(1),
    [level, setLevel] = useState(1),
    [fixed, lock] = useState(false);
  const [reset, setReset] = useState(0),
    [chapter, show] = useState(0);
  const [reduce, motion] = useState(false),
    [status, set] = useState("pending"),
    [active, run] = useState(false);
  const fail = useCallback(() => {
    explore(false);
    pick(0);
    set("fallback");
  }, [explore, pick, set]);
  const slow = useCallback(() => {
    if (!fixed) setLevel((v) => Math.max(0, v - 1));
  }, [fixed, setLevel]);
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => motion(mq.matches);
    const frame = requestAnimationFrame(() => {
      change();
      mq.addEventListener("change", change);
      setLevel(innerWidth < 700 || navigator.hardwareConcurrency < 5 ? 0 : 1);
      set(
        document.createElement("canvas").getContext("webgl2")
          ? "webgl"
          : "fallback",
      );
    });
    const observer = new IntersectionObserver(([e]) => run(e.isIntersecting));
    observer.observe(root.current!);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      mq.removeEventListener("change", change);
    };
  }, []);
  const film = !home && !reduce && status === "webgl";
  useEffect(() => {
    if (home && !reduce) {
      gsap.registerPlugin(ScrollTrigger);
      const intro = ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom top",
        onUpdate: (s) => {
          progress.current = s.progress * 0.1;
        },
      });
      return () => {
        intro.kill();
      };
    }
    if (!film || manual) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ anchors: true, autoRaf: false });
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    lenis.on("scroll", ScrollTrigger.update);
    const trigger = ScrollTrigger.create({
      trigger: root.current,
      start: "top 12%",
      end: "bottom bottom",
      onRefresh: (s) => {
        progress.current = s.progress;
        show(Math.round(s.progress * 8));
      },
      onUpdate: (s) => {
        progress.current = s.progress;
        show(Math.round(s.progress * 8));
      },
    });
    return () => {
      trigger.kill();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [film, manual, home, reduce]);
  function toggle() {
    pick(0);
    explore(!manual);
  }
  useEffect(() => {
    if (!manual) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        explore(false);
        pick(0);
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", key);
    };
  }, [manual]);
  const index = film ? chapter : 0;
  const [title, body] = chapters[index];
  const fallback = status === "fallback";

  return (
    <section
      ref={root}
      aria-label="Aero Connect"
      className={
        "aero " +
        (home ? "home-stage " : "") +
        (film ? "film " : "") +
        (manual ? "manual" : "")
      }
    >
      <div className="aero-stage">
        <div className="aero-image" />
        {status === "webgl" && (
          <div className="aero-world" style={{ opacity: names.length ? 1 : 0 }}>
            <Boundary fail={fail}>
              <Scene
                {...{
                  manual,
                  plot,
                  light,
                  level,
                  reset,
                  progress,
                  ready,
                  slow,
                  fail,
                  reduce,
                  active: active && !watching,
                }}
                pick={pick}
              />
            </Boundary>
          </div>
        )}
        <div className="aero-shade" />
        <dialog
          ref={player}
          className="aero-cinema"
          onClose={() => {
            watch(false);
            player.current?.querySelector("video")?.pause();
          }}
          aria-label="Aero Connect concept film"
        >
          <div>
            <span>Aero Connect &middot; Illustrative film</span>
            <button onClick={() => player.current?.close()}>
              Close &times;
            </button>
          </div>
          <video
            controls
            muted
            playsInline
            preload="none"
            poster="/images/aero-film.webp"
            src="/models/aero.mp4"
            aria-label="Silent concept views of the layout, entrance and villa"
          />
        </dialog>
        {film && !manual && (
          <nav aria-label="Tour chapters" className="chapters">
            {chapters.map(([label], i) => (
              <button
                type="button"
                key={label}
                title={label}
                aria-label={label}
                aria-current={i === index ? "step" : undefined}
                onClick={() => jump(i)}
              >
                <span />
              </button>
            ))}
          </nav>
        )}
        {!names.length && !fallback && home && (
          <span role="status" className="loading-scene">
            Loading 3D view&hellip;
          </span>
        )}
        {!manual && (
          <div className="aero-copy" key={index}>
            <p className="aero-label">
              {home ? "Sri Alakananda Townships" : "Bhogapuram / Vizianagaram"}
            </p>
            <h1 className="font-serif">
              {home ? (
                <>
                  Build Your Future.
                  <br />
                  Invest in the <em>Right Location.</em>
                </>
              ) : (
                title
              )}
            </h1>
            {!home && <p>{body}</p>}
            <div className="aero-actions">
              {home ? (
                <>
                  <Link href="/projects">Explore Projects</Link>
                  <Link href={visit}>Book a Site Visit</Link>
                </>
              ) : fallback ? (
                <Link href={project}>Project details</Link>
              ) : (
                <button disabled={!names.length} onClick={toggle}>
                  {names.length ? "Explore plots" : "Loading township…"}
                </button>
              )}
              {index === 0 && (
                <button
                  type="button"
                  onClick={() => {
                    player.current?.showModal();
                    watch(true);
                    void player.current
                      ?.querySelector("video")
                      ?.play()
                      .catch(() => {});
                  }}
                >
                  &#9655; &nbsp; Watch film
                </button>
              )}
              {home ? (
                <Link href="/aero-experience">Enter 3D Experience &#8599;</Link>
              ) : (
                <Link href={visit}>Book a Site Visit</Link>
              )}
              {index === 8 && (
                <Link href="/projects">Explore Our Projects</Link>
              )}
            </div>
          </div>
        )}
        {manual && (
          <div className="aero-tools" data-native>
            <button onClick={toggle}>← Return to tour</button>
            <select
              aria-label="Light"
              value={light}
              onChange={(e) => setLight(+e.target.value)}
            >
              {modes.map((m, i) => (
                <option key={m} value={i}>
                  {m}
                </option>
              ))}
            </select>
            <select
              aria-label="Graphics"
              value={fixed ? level : -1}
              onChange={(e) => {
                lock(+e.target.value >= 0);
                setLevel(
                  +e.target.value >= 0
                    ? +e.target.value
                    : innerWidth < 700 || navigator.hardwareConcurrency < 5
                      ? 0
                      : 1,
                );
              }}
            >
              <option value={-1}>Auto · {quality[level]}</option>
              {quality.map((q, i) => (
                <option key={q} value={i}>
                  {q}
                </option>
              ))}
            </select>
            <select
              aria-label="Model plot"
              value={plot}
              onChange={(e) => pick(+e.target.value)}
            >
              <option value={0}>All plots</option>
              {names.map((n, i) => (
                <option key={n} value={i + 1}>
                  {n}
                </option>
              ))}
            </select>
            <button
              onClick={() => {
                pick(0);
                setReset((v) => v + 1);
              }}
            >
              Reset camera
            </button>
          </div>
        )}
        {manual && plot > 0 && (
          <aside className="aero-panel" aria-live="polite">
            <button aria-label="Close plot" onClick={() => pick(0)}>
              ×
            </button>
            <strong>Model · {names[plot - 1]}</strong>
            <p>Confirm dimensions and availability with our team.</p>
            <Link href="/contact">Enquire for Details ↗</Link>
            <Link href={visit}>Book a Site Visit ↗</Link>
          </aside>
        )}
        <div className="aero-bottom">
          <small>
            Conceptual visualization · Layout and buildings are illustrative.
          </small>
          {!manual && !fallback && (
            <span>
              {film ? "0" + (index + 1) + " / 09   ·   " : ""}
              {reduce ? "" : "Scroll ↓"}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
