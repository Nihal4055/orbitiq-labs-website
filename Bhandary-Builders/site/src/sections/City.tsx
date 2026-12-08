import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PROJECTS, inr } from "../data/projects";
import { useInView } from "../ui/hooks";
import type { HoverInfo } from "../city/renderer";

/**
 * A miniature, modern city (WebGPU). Five gold-crowned towers are the Bhandary projects:
 * hover one for its card, click to step inside. Browsers without WebGPU get the
 * illustrated skyline with the same hotspots.
 */
export function City() {
  const [ref, near] = useInView<HTMLDivElement>("300px 0px", true);
  const canvas = useRef<HTMLCanvasElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<(HoverInfo & { x: number; y: number }) | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "unsupported">("loading");
  const go = useNavigate();
  const [touch] = useState(() => typeof window !== "undefined" && window.matchMedia("(hover: none)").matches);
  useEffect(() => {
    if (!near || !canvas.current || !box.current) return;
    let dispose: (() => void) | undefined;
    let alive = true;
    import("../city/renderer").then(({ createRenderer }) => {
      if (!alive || !canvas.current || !box.current) return;
      const r = createRenderer({
        canvas: canvas.current,
        container: box.current,
        onStatus: setStatus,
        onSelect: (rank) => PROJECTS[rank] && go(`/projects/${PROJECTS[rank].slug}`),
        onHover: (h) => {
          const b = box.current?.getBoundingClientRect();
          setHover(h && h.landmark >= 0 && b ? { ...h, x: h.clientX - b.left, y: h.clientY - b.top } : null);
        },
      });
      r.ready.catch(() => setStatus("unsupported"));
      dispose = r.dispose;
    });
    return () => {
      alive = false;
      dispose?.();
    };
  }, [near, go]);
  const p = hover ? PROJECTS[hover.landmark] : null;
  return (
    <section className="sec ct is-dark" id="city" data-arjun="Hover the brass-crowned towers. Want directions to any of them?">
      <div className="container ct__head">
        <div>
          <span className="tag">
            <i>iv.</i> Mangalore, in miniature
          </span>
          <h2 className="h2">
            A skyline you can <em>walk into.</em>
          </h2>
        </div>
        <p className="lead">
          {touch
            ? "The brass-crowned towers are ours. Tap one to step inside. Drag to turn the city."
            : "The brass-crowned towers are ours. Hover one to meet it, click to step inside. Drag to turn the city."}
        </p>
      </div>
      <div ref={ref} className="container">
        <div ref={box} className={`ct__stage is-${status}`}>
          <canvas
            ref={canvas}
            className="ct__canvas"
            role="img"
            aria-label="A miniature city with five gold-crowned Bhandary towers. Drag to orbit; click a gold tower to open its project."
          />
          {status === "unsupported" ? <Skyline /> : null}
          {status === "loading" ? <span className="ct__load">Building the city…</span> : null}
          {p && hover ? (
            <div
              className="ct__tip"
              style={{ left: Math.min(hover.x + 24, (box.current?.clientWidth ?? 800) - 330), top: Math.max(10, hover.y - 190) }}
            >
              <span className="ct__tip-img">
                <img src={p.image} alt="" />
              </span>
              <div>
                <small>{p.area}</small>
                <b>{p.short}</b>
                <span className="serif">{p.tagline}</span>
                <em>From {inr(Math.min(...p.units.map((u) => u.price)))} · click to enter</em>
              </div>
            </div>
          ) : null}
          <ul className="ct__legend">
            {PROJECTS.map((x) => (
              <li key={x.slug}>
                <Link to={`/projects/${x.slug}`}>
                  <i>{["i", "ii", "iii", "iv", "v"][PROJECTS.indexOf(x)]}.</i>
                  {x.short}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Illustrated fallback skyline: towers drawn in SVG, Bhandary ones gold and interactive. */
function Skyline() {
  const go = useNavigate();
  const [on, setOn] = useState<number | null>(null);
  const bars = Array.from({ length: 34 }, (_, i) => {
    const h = 60 + ((i * 53) % 140) + (i % 5 === 0 ? 60 : 0);
    return { x: 10 + i * 29, h, w: 20 + ((i * 7) % 10) };
  });
  const ours = [
    { i: 6, h: 330 },
    { i: 12, h: 230 },
    { i: 19, h: 200 },
    { i: 25, h: 190 },
    { i: 30, h: 180 },
  ];
  return (
    <svg className="ct__svg" viewBox="0 0 1000 420" preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="ctg" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#e4c78d" />
          <stop offset="1" stopColor="#b4532a" />
        </linearGradient>
      </defs>
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y={420 - b.h} width={b.w} height={b.h} rx="3" fill={i % 3 ? "#2a3631" : "#33413b"} />
      ))}
      {ours.map((o, k) => (
        <g
          key={k}
          className={`ct__ours${on === k ? " is-on" : ""}`}
          onMouseEnter={() => setOn(k)}
          onMouseLeave={() => setOn(null)}
          onClick={() => go(`/projects/${PROJECTS[k].slug}`)}
        >
          <rect x={bars[o.i].x - 6} y={420 - o.h} width="38" height={o.h} rx="4" fill="url(#ctg)" />
          <text x={bars[o.i].x + 13} y={420 - o.h - 12} textAnchor="middle">
            {PROJECTS[k].short}
          </text>
        </g>
      ))}
    </svg>
  );
}
