import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { RoadmapStage } from "../content/research";
import { react } from "../lib/fx";

/**
 * Scroll-driven ribbon roadmap.
 *
 * One SVG ribbon snakes through the stage nodes behind glass cards. Its path is
 * computed from the real card positions (recomputed on resize), so cards are
 * normal HTML. Scroll progress draws the ribbon via stroke-dashoffset; when the
 * drawn length passes a node, the node lights up and its card slides in.
 * Reverses when scrolling up. Reduced motion: fully drawn, static.
 */
const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

type Pt = { x: number; y: number };

function buildPath(pts: Pt[], vertical: boolean) {
  if (!pts.length) return "";
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const dy = b.y - a.y;
    if (vertical) {
      const w = i % 2 ? 18 : -18;
      d += ` C ${a.x + w} ${a.y + dy * 0.45}, ${b.x - w} ${b.y - dy * 0.45}, ${b.x} ${b.y}`;
    } else {
      d += ` C ${a.x} ${a.y + dy * 0.62}, ${b.x} ${b.y - dy * 0.62}, ${b.x} ${b.y}`;
    }
  }
  return d;
}

export function RibbonRoadmap({
  stages,
  aside,
  palette = ["#1d2b5c", "#4b3fb8", "#c9a35f"],
}: {
  stages: RoadmapStage[];
  /** Optional extra card (e.g. collaborators), placed beside stage 1. */
  aside?: ReactNode;
  palette?: [string, string, string] | string[];
}) {
  const uid = useId().replace(/:/g, "");
  const wrapRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const mainRef = useRef<SVGPathElement>(null);
  const hiRef = useRef<SVGPathElement>(null);
  const measureRef = useRef<SVGPathElement>(null);
  const [geo, setGeo] = useState<{
    w: number;
    h: number;
    d: string;
    nodes: Pt[];
    lens: number[];
    total: number;
    vertical: boolean;
  }>({
    w: 0,
    h: 0,
    d: "",
    nodes: [],
    lens: [],
    total: 0,
    vertical: false,
  });
  const [on, setOn] = useState<boolean[]>(() => stages.map(() => false));
  const onRef = useRef(on);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);

  /* geometry from real card positions */
  useIso(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const compute = () => {
      const wr = wrap.getBoundingClientRect();
      const vertical = window.innerWidth < 1024;
      const nodes = cardRefs.current.map((c, i) => {
        const r = c!.getBoundingClientRect();
        const top = r.top - wr.top;
        if (vertical) return { x: 22, y: top + 34 };
        const left = r.left - wr.left;
        return i % 2 === 0 ? { x: left + 56, y: top } : { x: left + r.width - 56, y: top };
      });
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const pts = vertical
        ? [{ x: 22, y: Math.max(0, first.y - 60) }, ...nodes, { x: 22, y: wr.height }]
        : [{ x: -60, y: first.y - 140 }, ...nodes, { x: wr.width + 60, y: last.y + 220 }];
      const d = buildPath(pts, vertical);
      const m = measureRef.current;
      let lens: number[] = [];
      let total = 0;
      if (m) {
        m.setAttribute("d", d);
        total = m.getTotalLength();
        lens = nodes.map((_, i) => {
          m.setAttribute("d", buildPath(pts.slice(0, i + 2), vertical));
          return m.getTotalLength();
        });
      }
      setGeo({ w: wr.width, h: wr.height, d, nodes, lens, total, vertical });
    };
    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(wrap);
    window.addEventListener("resize", compute);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", compute);
    };
  }, [stages.length]);

  /* scroll → dashoffset + node activation */
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || !geo.total) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      // ribbon tip follows ~65% down the viewport
      const p = reduced ? 1 : Math.max(0, Math.min(1, (vh * 0.65 - r.top) / r.height));
      const drawn = p * geo.total;
      const off = String(Math.max(0, geo.total - drawn));
      mainRef.current?.style.setProperty("stroke-dashoffset", off);
      hiRef.current?.style.setProperty("stroke-dashoffset", off);
      const next = geo.lens.map((l) => drawn >= l - 8);
      if (next.some((v, i) => v !== onRef.current[i])) {
        if (userScrolled) {
          next.forEach((v, i) => {
            if (v && !onRef.current[i]) {
              const n = nodeRefs.current[i];
              if (n) react.node(n, i === next.length - 1 || i === 0);
            }
          });
        }
        onRef.current = next;
        setOn(next);
      }
    };
    let userScrolled = false;
    const onScroll = () => {
      userScrolled = true;
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [geo]);

  const dash = geo.total ? `${geo.total} ${geo.total}` : undefined;
  const [c1, c2, c3] = palette;

  return (
    <div ref={wrapRef} className={`sc-rr ${geo.vertical ? "is-vertical" : ""}`}>
      <svg
        className="sc-rr__svg"
        aria-hidden="true"
        width={geo.w}
        height={geo.h}
        viewBox={`0 0 ${Math.max(1, geo.w)} ${Math.max(1, geo.h)}`}
      >
        <defs>
          <linearGradient id={`g${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={c1} />
            <stop offset="0.55" stopColor={c2} />
            <stop offset="1" stopColor={c3} />
          </linearGradient>
          <filter id={`b${uid}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
          <filter id={`s${uid}`} x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow
              dx="0"
              dy="10"
              stdDeviation="10"
              floodColor="#0b1530"
              floodOpacity="0.25"
            />
          </filter>
        </defs>
        <path ref={measureRef} d="" fill="none" stroke="none" />
        {/* 1 · soft glow track (static: blur is never animated) */}
        <path
          d={geo.d}
          fill="none"
          stroke={`url(#g${uid})`}
          strokeWidth={geo.vertical ? 46 : 90}
          strokeLinecap="round"
          opacity="0.18"
          filter={`url(#b${uid})`}
        />
        <g filter={`url(#s${uid})`}>
          {/* 2 · gradient ribbon (drawn with scroll) */}
          <path
            ref={mainRef}
            className="sc-rr__ribbon"
            d={geo.d}
            fill="none"
            stroke={`url(#g${uid})`}
            strokeWidth={geo.vertical ? 18 : 40}
            strokeLinecap="round"
            strokeDasharray={dash}
            strokeDashoffset={geo.total}
          />
          {/* 3 · highlight, offset 6px */}
          <path
            ref={hiRef}
            d={geo.d}
            fill="none"
            stroke="rgba(255,255,255,0.75)"
            strokeWidth={geo.vertical ? 2 : 4}
            strokeLinecap="round"
            strokeDasharray={dash}
            strokeDashoffset={geo.total}
            transform="translate(0,-6)"
          />
        </g>
      </svg>

      {geo.nodes.map((n, i) => (
        <span
          key={i}
          ref={(el) => void (nodeRefs.current[i] = el)}
          className={`sc-rr__node ${on[i] ? "is-on" : ""}`}
          style={{
            left: n.x,
            top: n.y,
            ["--c" as string]: [c1, c2, c3][
              Math.min(2, Math.round((i / Math.max(1, stages.length - 1)) * 2))
            ],
          }}
          aria-hidden="true"
        />
      ))}

      <ol className="sc-rr__stages">
        {stages.map((s, i) => (
          <li
            key={s.label}
            ref={(el) => void (cardRefs.current[i] = el)}
            className={`sc-rr__card ${i % 2 ? "is-right" : "is-left"} ${on[i] || !geo.total ? "is-on" : ""} ${s.className ?? ""}`}
          >
            {s.content ? (
              s.content
            ) : (
              <>
                <header>
                  <span className="sc-rr__label">{s.label}</span>
                  <span className="sc-rr__pill">{s.goal}</span>
                </header>
                {s.groups ? (
                  <div className="sc-rr__groups">
                    {s.groups.map((g) => (
                      <div key={g.title}>
                        <h4>{g.title}</h4>
                        <ul>
                          {g.items.map((it) => (
                            <li key={it}>{it}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : null}
                {s.paragraphs ? (
                  <ul className="sc-rr__paras">
                    {s.paragraphs.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                ) : null}
              </>
            )}
          </li>
        ))}
        {aside ? <li className="sc-rr__aside">{aside}</li> : null}
      </ol>
    </div>
  );
}
