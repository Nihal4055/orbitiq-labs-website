import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { reduced } from "../motion/core";

/**
 * How a Bhandary home reaches you, as a laterite ribbon that draws itself through five glass
 * stations as you scroll (after the school site's RibbonRoadmap).
 */
const STEPS = [
  { k: "Visit", t: "Walk the site with us", b: "Any day of the week. We pick you up from the Kadri office.", icon: "door" },
  { k: "Choose", t: "Pick your floor", b: "See the light, the view and the plan from the floor itself.", icon: "floors" },
  { k: "Book", t: "Sign, simply", b: "RERA papers in plain language, a bank loan arranged for you.", icon: "pen" },
  { k: "Watch", t: "Watch it rise", b: "Monthly photos and a site walk whenever you like.", icon: "crane" },
  { k: "Keys", t: "Keys on the date", b: "Fourteen buildings handed over, on the date promised.", icon: "key" },
] as const;

function StepIcon({ name }: { name: (typeof STEPS)[number]["icon"] }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, pathLength: 1 };
  return (
    <svg viewBox="0 0 80 80" className="jr__ico" aria-hidden>
      {name === "door" ? (
        <>
          <path {...common} d="M18 72V36a22 22 0 0 1 44 0v36" />
          <path {...common} d="M28 72V40a12 12 0 0 1 24 0v32" />
          <path {...common} d="M10 72h60" />
          <circle cx="47" cy="56" r="1.6" fill="currentColor" />
        </>
      ) : name === "floors" ? (
        <>
          <path {...common} d="M24 72V14h32v58" />
          {[22, 32, 42, 52, 62].map((y) => (
            <path key={y} {...common} d={`M24 ${y}h32`} />
          ))}
          <path {...common} d="M62 42h12M66 38l-4 4 4 4" />
          <rect x="30" y="35" width="20" height="5" rx="1" fill="currentColor" opacity="0.5" />
        </>
      ) : name === "pen" ? (
        <>
          <path {...common} d="M16 60c10-2 14-14 22-12s2 12 10 10 8-8 14-6" />
          <path {...common} d="M50 14l12 12-26 26-14 2 2-14z" />
          <path {...common} d="M10 70h60" />
        </>
      ) : name === "crane" ? (
        <>
          <path {...common} d="M26 72V14M26 14h40M26 14 14 22h12M58 14v18" />
          <path {...common} d="M52 32h12v10H52z" />
          <path {...common} d="M36 72V50h24v22M36 60h24" />
          <path {...common} d="M10 72h60" />
        </>
      ) : (
        <>
          <circle {...common} cx="26" cy="40" r="12" />
          <circle {...common} cx="26" cy="40" r="4" />
          <path {...common} d="M38 40h32M60 40v10M68 40v7" />
        </>
      )}
    </svg>
  );
}

type Pt = { x: number; y: number };
const build = (pts: Pt[], v: boolean) => {
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const dy = b.y - a.y;
    d += v ? ` C ${a.x + 16} ${a.y + dy * 0.45}, ${b.x - 16} ${b.y - dy * 0.45}, ${b.x} ${b.y}` : ` C ${a.x} ${a.y + dy * 0.62}, ${b.x} ${b.y - dy * 0.62}, ${b.x} ${b.y}`;
  }
  return d;
};

export function Journey() {
  const wrap = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const main = useRef<SVGPathElement>(null);
  const hi = useRef<SVGPathElement>(null);
  const meas = useRef<SVGPathElement>(null);
  const [geo, setGeo] = useState({ w: 0, h: 0, d: "", nodes: [] as Pt[], lens: [] as number[], total: 0, v: false });
  const [on, setOn] = useState<boolean[]>(STEPS.map(() => false));
  const onRef = useRef(on);

  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const compute = () => {
      const wr = el.getBoundingClientRect();
      const v = window.innerWidth < 900;
      const nodes = cards.current.map((c, i) => {
        const r = c!.getBoundingClientRect();
        const top = r.top - wr.top;
        if (v) return { x: 20, y: top + 40 };
        const left = r.left - wr.left;
        return i % 2 === 0 ? { x: left + r.width - 40, y: top + 30 } : { x: left + 40, y: top + 30 };
      });
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const pts = v
        ? [{ x: 20, y: Math.max(0, first.y - 80) }, ...nodes, { x: 20, y: wr.height }]
        : [{ x: wr.width * 0.5, y: first.y - 160 }, ...nodes, { x: wr.width * 0.5, y: last.y + 260 }];
      const d = build(pts, v);
      let lens: number[] = [];
      let total = 0;
      const m = meas.current;
      if (m) {
        m.setAttribute("d", d);
        total = m.getTotalLength();
        lens = nodes.map((_, i) => {
          m.setAttribute("d", build(pts.slice(0, i + 2), v));
          return m.getTotalLength();
        });
      }
      setGeo({ w: wr.width, h: wr.height, d, nodes, lens, total, v });
    };
    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el || !geo.total) return;
    let raf = 0;
    const upd = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = reduced() ? 1 : Math.max(0, Math.min(1, (innerHeight * 0.62 - r.top) / r.height));
      const drawn = p * geo.total;
      const off = String(Math.max(0, geo.total - drawn));
      main.current?.style.setProperty("stroke-dashoffset", off);
      hi.current?.style.setProperty("stroke-dashoffset", off);
      const next = geo.lens.map((l) => drawn >= l - 10);
      if (next.some((x, i) => x !== onRef.current[i])) {
        onRef.current = next;
        setOn(next);
      }
    };
    const on = () => (raf ||= requestAnimationFrame(upd));
    upd();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, [geo]);

  const dash = geo.total ? `${geo.total} ${geo.total}` : undefined;
  return (
    <section className="sec jr" data-arjun="I can walk you through booking, step by step, whenever you're ready.">
      <div className="container jr__head">
        <span className="tag">
          <i>iii.</i> From visit to keys
        </span>
        <h2 className="h2">
          How a home <em>comes to you.</em>
        </h2>
      </div>
      <div ref={wrap} className={`container jr__wrap${geo.v ? " is-v" : ""}`}>
        <svg className="jr__svg" width={geo.w} height={geo.h} viewBox={`0 0 ${Math.max(1, geo.w)} ${Math.max(1, geo.h)}`} aria-hidden>
          <defs>
            <linearGradient id="jr-g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#d7774a" />
              <stop offset="0.5" stopColor="#c39a52" />
              <stop offset="1" stopColor="#1f5e5b" />
            </linearGradient>
            <filter id="jr-b">
              <feGaussianBlur stdDeviation="20" />
            </filter>
            <filter id="jr-s">
              <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#121a17" floodOpacity="0.22" />
            </filter>
          </defs>
          <path ref={meas} d="" fill="none" stroke="none" />
          <path d={geo.d} fill="none" stroke="url(#jr-g)" strokeWidth={geo.v ? 40 : 84} strokeLinecap="round" opacity="0.16" filter="url(#jr-b)" />
          <g filter="url(#jr-s)">
            <path ref={main} d={geo.d} fill="none" stroke="url(#jr-g)" strokeWidth={geo.v ? 14 : 34} strokeLinecap="round" strokeDasharray={dash} strokeDashoffset={geo.total} />
            <path ref={hi} d={geo.d} fill="none" stroke="rgba(255,255,255,.7)" strokeWidth={geo.v ? 1.5 : 3} strokeLinecap="round" strokeDasharray={dash} strokeDashoffset={geo.total} transform="translate(0,-5)" />
          </g>
        </svg>
        {geo.nodes.map((n, i) => (
          <span key={i} className={`jr__node${on[i] ? " is-on" : ""}`} style={{ left: n.x, top: n.y }} aria-hidden />
        ))}
        <ol className="jr__list">
          {STEPS.map((s, i) => (
            <li key={s.k} ref={(el) => void (cards.current[i] = el)} className={`jr__card${i % 2 ? " is-r" : ""}${on[i] || !geo.total ? " is-on" : ""}`}>
              <StepIcon name={s.icon} />
              <div>
                <span className="jr__k">
                  <i>{String(i + 1).padStart(2, "0")}</i> {s.k}
                </span>
                <h3>{s.t}</h3>
                <p>{s.b}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
