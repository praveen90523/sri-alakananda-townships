"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  useEffect,
  useState,
  useRef,
  useCallback,
  Component,
  type ReactNode,
} from "react";
import {
  Sun,
  Sunset,
  Moon,
  ArrowRight,
  ArrowDown,
  Maximize,
  Minimize,
  RotateCcw,
  X,
  Compass,
} from "lucide-react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { plots, views, type View, projectPath } from "./model";
import Visit from "./Visit";
import "./tour.css";
const Scene = dynamic(() => import("./Scene"), { ssr: false });
class Recovery extends Component<{ children: ReactNode; fail: () => void }> {
  state = { broken: false };
  static getDerivedStateFromError() {
    return { broken: true };
  }
  componentDidCatch() {
    this.props.fail();
  }
  render() {
    return this.state.broken ? null : this.props.children;
  }
}
export default function Tour() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [mode, modeSet] = useState<"static" | "loading" | "ready">("static");
  const [view, setView] = useState<View | null>(null);
  const [selected, select] = useState(0);
  const [light, setLight] = useState(1);
  const [quality, setQuality] = useState(1);
  const [reset, resetSet] = useState(0);
  const [running, run] = useState(true);
  const [inside, enter] = useState(false);
  const [flat, flatten] = useState(false);
  const [expanded, expand] = useState(false);
  const [visit, book] = useState(false);
  const [motion, motionSet] = useState(false);
  const ready = useCallback(() => modeSet("ready"), []);
  const fail = useCallback(() => modeSet("static"), []);
  const active = view !== null;
  const fallback = mode === "static";
  const map = flat || mode === "static";
  function go(next: View, id = 0) {
    if (!active) stage.current?.scrollIntoView({ behavior: "instant" });
    setView(next);
    select(id);
    resetSet((v) => v + 1);
  }
  function pick(id: number) {
    go("Explore", id);
  }
  function exit() {
    expand(false);
    setView(null);
    select(0);
    flatten(false);
  }
  useEffect(() => {
    const el = stage.current!;
    const observer = new IntersectionObserver(([item]) =>
      run(item.isIntersecting && !document.hidden),
    );
    observer.observe(el);
    const visibility = () =>
      run(!document.hidden && el.getBoundingClientRect().bottom > 0);
    document.addEventListener("visibilitychange", visibility);
    const frame = requestAnimationFrame(() => {
      motionSet(!matchMedia("(prefers-reduced-motion: reduce)").matches);
      setQuality(innerWidth < 700 || navigator.hardwareConcurrency < 5 ? 0 : 1);
      if (document.createElement("canvas").getContext("webgl2"))
        modeSet("loading");
      if (location.hash === "#township") setView("Explore");
    });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  useEffect(() => {
    if (!motion || fallback) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      anchors: true,
      prevent: (node) => node.hasAttribute("data-native"),
    });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    lenis.on("scroll", ScrollTrigger.update);
    const tween = gsap.to(progress, {
      current: 1,
      ease: "none",
      scrollTrigger: {
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => enter(self.progress > 0.09),
      },
    });
    ScrollTrigger.refresh();
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [motion, fallback]);
  useEffect(() => {
    if (!active) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !visit) exit();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [active, visit]);
  return (
    <section
      ref={root}
      id="township"
      className={"journey " + (motion && mode !== "static" ? "travel" : "")}
    >
      <div
        ref={stage}
        className={
          "vista " + (active ? "manual " : "") + (expanded ? "wide" : "")
        }
        data-native={active ? "true" : undefined}
      >
        {mode !== "static" && (
          <div className="world" style={{ opacity: mode === "ready" ? 1 : 0 }}>
            <Recovery fail={fail}>
              <Scene
                {...{
                  view,
                  selected,
                  quality,
                  progress,
                  reset,
                  light,
                  pick,
                  ready,
                  fail,
                }}
                running={running && !(active && map)}
                slow={() => setQuality((q) => Math.max(0, q - 1))}
              />
            </Recovery>
          </div>
        )}
        {!active && (
          <>
            {!inside ? (
              <div className="intro">
                <p className="kicker">Sri Alakananda Townships Pvt. Ltd.</p>
                <h2>
                  Build Your Future.
                  <br />
                  <em>
                    Invest in the
                    <br />
                    Right Location.
                  </em>
                </h2>
                <p>
                  Discover thoughtfully planned residential developments across
                  Visakhapatnam, Vizianagaram and Anakapalli.
                </p>
                <div className="actions">
                  <Link className="gold" href="/projects">
                    Explore Projects <ArrowRight size={17} />
                  </Link>
                  <button onClick={() => go("Explore")}>
                    <Compass size={18} />
                    Enter the Township
                  </button>
                </div>
              </div>
            ) : (
              <div className="caption">
                <small>Narava · Visakhapatnam</small>
                <h2>Sri Lakshmi Narasimha Nagar</h2>
                <button onClick={() => go("Master plan")}>
                  Explore master plan <ArrowRight size={16} />
                </button>
              </div>
            )}
            <span id="approach" className="absolute top-full" />
            <div className="footnote">
              <a
                href={
                  inside || mode === "loading" || !motion
                    ? "#projects"
                    : "#approach"
                }
              >
                <ArrowDown size={16} />
                {inside || mode === "loading"
                  ? "Skip Experience"
                  : "Scroll to Explore"}
              </a>
              <span>
                {mode === "loading"
                  ? "Preparing your township experience…"
                  : mode === "static"
                    ? "Explore the conceptual 2D plan"
                    : "Conceptual 3D Visualization — Not the Approved Site Layout"}
              </span>
            </div>
          </>
        )}
        {active && (
          <>
            {map && (
              <div className="plan">
                <p>↑ N · Illustrative orientation</p>
                <div>
                  {plots.map((p) => (
                    <button
                      key={p.id}
                      aria-label={"Demo plot " + p.id}
                      aria-pressed={selected === p.id}
                      onClick={() => pick(p.id)}
                      style={{
                        gridRow: 7 - Math.floor((p.id - 1) / 10),
                        gridColumn: ((p.id - 1) % 10) + 1,
                      }}
                    >
                      {p.id}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="topline">
              <span>
                {map ? "Conceptual 2D plan" : "Conceptual 3D Visualization"} —
                Not the Approved Site Layout
              </span>
              {mode !== "static" && (
                <button onClick={() => flatten(!flat)}>
                  {flat ? "3D" : "2D"}
                </button>
              )}
              <button
                aria-label="Expand or restore view"
                onClick={() => expand(!expanded)}
              >
                {expanded ? <Minimize /> : <Maximize />}
              </button>
              <button aria-label="Exit experience" onClick={exit}>
                <X />
              </button>
            </div>
            {selected > 0 && (
              <aside data-native>
                <button
                  className="float-right"
                  aria-label="Close plot"
                  onClick={() => go("Master plan")}
                >
                  <X size={16} />
                </button>
                <small>Sri Lakshmi Narasimha Nagar</small>
                <h2>Demo plot {selected}</h2>
                <p>
                  Narava · Visakhapatnam
                  <br />5 acres · 69 plots · L.P. No. 2/2026
                </p>
                <p>
                  Availability, size and facing are unconfirmed. Demo IDs are
                  illustrative.
                </p>
                <div className="actions">
                  <button
                    onClick={() => pick(selected === 1 ? 69 : selected - 1)}
                  >
                    Previous
                  </button>
                  <button onClick={() => pick((selected % 69) + 1)}>
                    Next
                  </button>
                  {!map && (
                    <button onClick={() => go("Surroundings", selected)}>
                      Surroundings
                    </button>
                  )}
                </div>
                <button className="gold" onClick={() => book(true)}>
                  Enquire or book a visit
                </button>
              </aside>
            )}
            <div className="dock" data-native>
              {!map && (
                <>
                  <select
                    aria-label="Views"
                    value={view}
                    onChange={(e) => go(e.target.value as View)}
                  >
                    {views
                      .filter((v) => v !== "Surroundings" || selected)
                      .map((v) => (
                        <option key={v}>{v}</option>
                      ))}
                  </select>
                  <button aria-label="Reset view" onClick={() => go("Explore")}>
                    <RotateCcw size={17} />
                  </button>
                </>
              )}
              <select
                aria-label="Demo plots"
                value={selected}
                onChange={(e) => pick(+e.target.value)}
              >
                <option value={0}>All plots</option>
                {plots.map((p) => (
                  <option value={p.id} key={p.id}>
                    Demo {p.id}
                  </option>
                ))}
              </select>
              {!map && (
                <select
                  aria-label="Graphics"
                  value={quality}
                  onChange={(e) => setQuality(+e.target.value)}
                >
                  {["Performance", "Balanced", "Ultra"].map((v, i) => (
                    <option key={v} value={i}>
                      {v}
                    </option>
                  ))}
                </select>
              )}
              <Link href={projectPath}>Project & amenities</Link>
              <Link href="/projects">Projects</Link>
              <button className="gold" onClick={() => book(true)}>
                Book a Site Visit
              </button>
            </div>
            {visit && <Visit id={selected} close={() => book(false)} />}
          </>
        )}
        {mode !== "static" && !(active && map) && (
          <div className="lights">
            {[Sun, Sunset, Moon].map((Icon, i) => (
              <button
                key={i}
                aria-label={["Day", "Sunset", "Night"][i]}
                aria-pressed={light === i}
                onClick={() => setLight(i)}
              >
                <Icon size={17} />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
