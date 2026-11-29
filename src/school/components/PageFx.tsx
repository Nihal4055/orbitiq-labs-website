import { EARTH_H, EARTH_MASK, EARTH_W } from "../content/earthMask";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Hand, MessageSquare, Mic, RotateCw, Video } from "lucide-react";
import { PARENT_SYSTEMS } from "../content/institution";
import { slotImage } from "../content/slots";
import { SLink } from "./primitives";

/**
 * Page-specific centrepieces for the inner pages. Each one is unique to the
 * page it sits on; all respect prefers-reduced-motion and keep their content
 * readable as plain HTML.
 */

/** Round for SSR-stable attributes (server and browser trig can differ in the last digit). */
const r3 = (v: number) => Math.round(v * 1000) / 1000;

const usePrefersReduced = () => {
  const [r, setR] = useState(false);
  useEffect(() => setR(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  return r;
};
/** Calls fn(dt, t) every frame while the element is on screen. */
function useFrame(
  ref: React.RefObject<Element | null>,
  fn: (dt: number, t: number) => void,
  enabled = true,
) {
  const cb = useRef(fn);
  cb.current = fn;
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let raf = 0;
    let last = 0;
    let vis = false;
    const loop = (t: number) => {
      const dt = Math.min(0.05, last ? (t - last) / 1000 : 0.016);
      last = t;
      cb.current(dt, t / 1000);
      if (vis) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      if (vis && !raf) {
        last = 0;
        raf = requestAnimationFrame(loop);
      } else if (!vis && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, enabled]);
}

/* ═══════════════ About · Orrery: the OrbitIQ systems orbiting the school ═══════════════ */
export function Orrery() {
  const root = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLAnchorElement | null)[]>([]);
  const ang = useRef(PARENT_SYSTEMS.map((_, i) => (i / PARENT_SYSTEMS.length) * Math.PI * 2));
  const [hover, setHover] = useState<number | null>(null);
  const reduced = usePrefersReduced();
  const RINGS = [0.36, 0.5, 0.64, 0.8];
  const SPEED = [0.32, 0.22, 0.16, 0.11];
  const cls = (s: string) => (s === "Live" ? "live" : s === "In Beta" ? "beta" : "dev");

  const place = () => {
    PARENT_SYSTEMS.forEach((_, i) => {
      const el = nodes.current[i];
      if (!el) return;
      const a = ang.current[i];
      const r = RINGS[i] / 2;
      const x = 50 + Math.cos(a) * r * 100;
      const y = 50 + Math.sin(a) * r * 100 * 0.42;
      const depth = (Math.sin(a) + 1) / 2; // 0 back … 1 front
      el.style.left = `${x}%`;
      el.style.top = `${y}%`;
      el.style.zIndex = String(depth > 0.5 ? 5 : 1);
      el.style.setProperty("--depth", depth.toFixed(3));
    });
  };
  useEffect(place, []);
  useFrame(
    root,
    (dt) => {
      PARENT_SYSTEMS.forEach((_, i) => {
        if (hover === i) return;
        ang.current[i] += dt * SPEED[i] * (hover === null ? 1 : 0.25);
      });
      place();
    },
    !reduced,
  );
  const active = hover ?? 0;
  const sys = PARENT_SYSTEMS[active];

  return (
    <div ref={root} className="sc-orr">
      <div className="sc-orr__stage">
        <svg className="sc-orr__rings" viewBox="0 0 100 42" preserveAspectRatio="none" aria-hidden>
          {RINGS.map((r) => (
            <ellipse key={r} cx="50" cy="21" rx={r * 50} ry={r * 21} />
          ))}
        </svg>
        <div className="sc-orr__core">
          <img src="/school/images/logo-nav.png" alt="" />
          <span>The school</span>
        </div>
        {PARENT_SYSTEMS.map((s, i) => (
          <a
            key={s.name}
            ref={(el) => {
              nodes.current[i] = el;
            }}
            href={s.href}
            className={`sc-orr__node is-${cls(s.status)}${hover === i ? " is-on" : ""}`}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
          >
            <i aria-hidden />
            <b>{s.name}</b>
            <small>{s.status}</small>
          </a>
        ))}
      </div>
      <div className="sc-orr__card" aria-live="polite" key={sys.name}>
        <span className={`sc-pill-status sc-pill-status--${cls(sys.status)}`}>{sys.status}</span>
        <h3>{sys.name}</h3>
        <p>{sys.line}</p>
        <SLink href={sys.href} className="sc-link">
          On orbitiqlabs.space <ArrowUpRight aria-hidden />
        </SLink>
      </div>
    </div>
  );
}

/* ═══════════════ Research · ResearchLoop: commitments on a living loop ═══════════════ */
export function ResearchLoop({ items }: { items: { title: string; body: string }[] }) {
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReduced();
  const n = items.length;
  useEffect(() => {
    if (hold || reduced) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % n), 3800);
    return () => window.clearTimeout(t);
  }, [active, hold, n, reduced]);
  const pos = (i: number) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return { x: r3(50 + Math.cos(a) * 40), y: r3(50 + Math.sin(a) * 40) };
  };
  return (
    <div
      ref={root}
      className="sc-rl"
      style={{ ["--rl-a" as string]: `${(active / n) * 360}deg` }}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
    >
      <div className="sc-rl__ring">
        <svg viewBox="0 0 100 100" aria-hidden>
          <defs>
            <linearGradient id="sc-rl-g" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#ffb27a" />
              <stop offset="1" stopColor="#c9a35f" />
            </linearGradient>
          </defs>
          <circle className="track" cx="50" cy="50" r="40" />
          <circle className="dash" cx="50" cy="50" r="40" />
          <circle
            className="prog"
            cx="50"
            cy="50"
            r="40"
            pathLength={n}
            style={{ strokeDasharray: `${n} ${n}`, strokeDashoffset: n - (active + 1) }}
          />
        </svg>
        <span className="sc-rl__comet" aria-hidden />
        <div className="sc-rl__centre" aria-hidden>
          <b>{String(active + 1).padStart(2, "0")}</b>
          <small>of {String(n).padStart(2, "0")}</small>
        </div>
        {items.map((it, i) => {
          const p = pos(i);
          return (
            <button
              key={it.title}
              type="button"
              className={`sc-rl__node${i === active ? " is-on" : i < active ? " is-past" : ""}`}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
            >
              <span>{String(i + 1).padStart(2, "0")}</span>
            </button>
          );
        })}
      </div>
      <div className="sc-rl__text" aria-live="polite">
        {items.map((it, i) => (
          <article
            key={it.title}
            className={i === active ? "is-on" : undefined}
            aria-hidden={i !== active}
          >
            <span className="sc-rl__k">Commitment {String(i + 1).padStart(2, "0")}</span>
            <h3>{it.title}</h3>
            <p>{it.body}</p>
          </article>
        ))}
        <div className="sc-rl__bars" aria-hidden>
          {items.map((it, i) => (
            <span key={it.title} className={i === active ? "is-on" : i < active ? "is-past" : ""} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════ Student life · DayDial: a cohort's rhythm on a clock face ═══════════════ */
export function DayDial({ items }: { items: { time: string; title: string; body: string }[] }) {
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const reduced = usePrefersReduced();
  const n = items.length;
  useEffect(() => {
    if (hold || reduced) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % n), 3200);
    return () => window.clearTimeout(t);
  }, [active, hold, n, reduced]);
  const seg = 360 / n;
  const arc = (i: number, r1: number, r2: number) => {
    const a0 = ((i * seg - 90 + 2) * Math.PI) / 180;
    const a1 = (((i + 1) * seg - 90 - 2) * Math.PI) / 180;
    const p = (r: number, a: number) => `${r3(50 + r * Math.cos(a))} ${r3(50 + r * Math.sin(a))}`;
    return `M ${p(r2, a0)} A ${r2} ${r2} 0 0 1 ${p(r2, a1)} L ${p(r1, a1)} A ${r1} ${r1} 0 0 0 ${p(r1, a0)} Z`;
  };
  const it = items[active];
  return (
    <div className="sc-dd" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="sc-dd__face">
        <svg viewBox="0 0 100 100">
          {Array.from({ length: 60 }).map((_, i) => {
            const a = (i / 60) * Math.PI * 2;
            const long = i % 5 === 0;
            return (
              <line
                key={i}
                className="tick"
                x1={r3(50 + Math.cos(a) * 48)}
                y1={r3(50 + Math.sin(a) * 48)}
                x2={r3(50 + Math.cos(a) * (long ? 45 : 46.5))}
                y2={r3(50 + Math.sin(a) * (long ? 45 : 46.5))}
              />
            );
          })}
          {items.map((x, i) => (
            <path
              key={x.title}
              d={arc(i, 27, 42)}
              className={`seg${i === active ? " is-on" : ""}`}
              onClick={() => setActive(i)}
            />
          ))}
        </svg>
        <span
          className="sc-dd__hand"
          style={{ rotate: `${(active + 0.5) * seg}deg` }}
          aria-hidden
        />
        <div className="sc-dd__centre" key={active}>
          <small>{it.time}</small>
          <b>{it.title}</b>
        </div>
        {items.map((x, i) => {
          const a = (((i + 0.5) * seg - 90) * Math.PI) / 180;
          return (
            <button
              key={x.title}
              type="button"
              className={`sc-dd__label${i === active ? " is-on" : ""}`}
              style={{
                left: `${r3(50 + Math.cos(a) * 34.5)}%`,
                top: `${r3(50 + Math.sin(a) * 34.5)}%`,
              }}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
            >
              {x.time}
            </button>
          );
        })}
      </div>
      <div className="sc-dd__list">
        {items.map((x, i) => (
          <button
            key={x.title}
            type="button"
            className={`sc-dd__row${i === active ? " is-on" : ""}`}
            onClick={() => setActive(i)}
            aria-pressed={i === active}
          >
            <span className="sc-dd__time">{x.time}</span>
            <span>
              <b>{x.title}</b>
              <small>{x.body}</small>
            </span>
          </button>
        ))}
        <p className="sc-small">A typical rhythm. Schedules vary by programme.</p>
      </div>
    </div>
  );
}

/* ═══════════════ Careers · FlipDeck: division cards that flip to their directions ═══════════════ */
export function FlipDeck({
  cards,
}: {
  cards: {
    id: string;
    title: string;
    kicker: string;
    image?: string;
    accent: string;
    items: string[];
  }[];
}) {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  return (
    <div className="sc-flip">
      {cards.map((c, i) => {
        const on = !!flipped[c.id];
        return (
          <div
            key={c.id}
            className={`sc-flip__card${on ? " is-flipped" : ""}`}
            style={{ ["--acc" as string]: c.accent, ["--i" as string]: i }}
          >
            <button
              type="button"
              className="sc-flip__inner"
              aria-pressed={on}
              aria-label={`${c.title}: ${on ? "hide" : "show"} career directions`}
              onClick={() => setFlipped((f) => ({ ...f, [c.id]: !f[c.id] }))}
            >
              <span className="sc-flip__face sc-flip__front">
                {c.image ? <img src={c.image} alt="" loading="lazy" /> : null}
                <span className="sc-flip__shade" aria-hidden />
                <span className="sc-flip__n">{String(i + 1).padStart(2, "0")}</span>
                <span className="sc-flip__fronttext">
                  <small>{c.kicker}</small>
                  <b>{c.title}</b>
                  <em>
                    {c.items.length} directions <RotateCw aria-hidden />
                  </em>
                </span>
              </span>
              <span className="sc-flip__face sc-flip__back">
                <small>{c.title}</small>
                <span className="sc-flip__list">
                  {c.items.slice(0, 12).map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </span>
                <em>
                  Flip back <RotateCw aria-hidden />
                </em>
              </span>
            </button>
          </div>
        );
      })}
    </div>
  );
}

/* ═══════════════ Learning · LiveClass: an animated mock of a live cohort session ═══════════════ */
const CHAT = [
  { who: "Mentor", text: "Try plotting the residuals before you tune anything." },
  { who: "Learner", text: "Oh, the error grows with x. So it isn’t linear?" },
  { who: "Learner", text: "Can we log-transform the target?" },
  { who: "Mentor", text: "Good instinct. Run it and compare both fits." },
];
const CODE = [
  "import numpy as np",
  "fit = np.polyfit(x, np.log(y), 1)",
  "resid = np.log(y) - np.polyval(fit, x)",
  "print(f'RMSE: {np.sqrt((resid**2).mean()):.3f}')",
];
export function LiveClass() {
  const root = useRef<HTMLDivElement>(null);
  const [tick, setTick] = useState(0);
  const reduced = usePrefersReduced();
  useEffect(() => {
    if (reduced) {
      setTick(999);
      return;
    }
    const el = root.current;
    if (!el) return;
    let iv = 0;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(iv);
      if (e.isIntersecting) iv = window.setInterval(() => setTick((t) => (t + 1) % 96), 120);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(iv);
    };
  }, [reduced]);
  const chars = Math.min(tick, 96) * 2.2;
  let left = chars;
  const typed = CODE.map((l) => {
    const s = l.slice(0, Math.max(0, left));
    left -= l.length + 4;
    return s;
  });
  const shown = reduced ? CHAT.length : Math.min(CHAT.length, Math.floor(tick / 16));
  const faces = [
    "strip-community-1",
    "strip-community-2",
    "strip-community-3",
    "strip-community-5",
    "story-home-1",
    "sc1",
  ];
  const speaker = Math.floor(tick / 24) % faces.length;
  return (
    <div ref={root} className="sc-lc" aria-label="Illustration of a live online session" role="img">
      <div className="sc-lc__bar">
        <i />
        <i />
        <i />
        <span>
          <b className="sc-lc__rec" /> Live · Applied laboratory
        </span>
        <span className="sc-lc__time">
          00:{String(14 + Math.floor(tick / 8)).padStart(2, "0")}:
          {String((tick * 7) % 60).padStart(2, "0")}
        </span>
      </div>
      <div className="sc-lc__body">
        <div className="sc-lc__main">
          <div className="sc-lc__code">
            <span className="sc-lc__file">notebook · week-4-regression.ipynb</span>
            <pre>
              {typed.map((l, i) => (
                <code key={i}>
                  <em>{i + 1}</em>
                  {l}
                  {l.length < CODE[i].length && l.length > 0 ? (
                    <b className="sc-lc__caret" />
                  ) : null}
                </code>
              ))}
            </pre>
            <div className={`sc-lc__out${chars > 150 ? " is-on" : ""}`}>RMSE: 0.084 ✓</div>
          </div>
          <div className="sc-lc__tiles">
            {faces.map((f, i) => {
              const src = slotImage(f);
              return (
                <div key={f} className={`sc-lc__tile${i === speaker ? " is-speaking" : ""}`}>
                  {src ? <img src={src} alt="" loading="lazy" /> : null}
                  {i === 2 && tick % 48 > 30 ? (
                    <span className="sc-lc__hand">
                      <Hand />
                    </span>
                  ) : null}
                  <Mic className="sc-lc__mic" />
                </div>
              );
            })}
          </div>
        </div>
        <aside className="sc-lc__chat">
          <span className="sc-lc__chathead">
            <MessageSquare /> Project channel
          </span>
          {CHAT.slice(0, shown).map((m, i) => (
            <p key={i} className={m.who === "Mentor" ? "is-mentor" : undefined}>
              <b>{m.who}</b>
              {m.text}
            </p>
          ))}
          {shown < CHAT.length ? (
            <p className="sc-lc__typing">
              <i />
              <i />
              <i />
            </p>
          ) : null}
        </aside>
      </div>
      <div className="sc-lc__dock" aria-hidden>
        <span>
          <Mic />
        </span>
        <span>
          <Video />
        </span>
        <span className="is-hot">
          <Hand />
        </span>
      </div>
      <span className="sc-lc__note">Illustration</span>
    </div>
  );
}

/* ═══════════════ Faculty · Constellation: expertise areas linked like stars ═══════════════ */
export function Constellation({ items }: { items: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);
  const labels = useRef<(HTMLSpanElement | null)[]>([]);
  const mouse = useRef({ x: -1, y: -1 });
  const reduced = usePrefersReduced();
  // deterministic layout: two loose rows of a spiral
  const base = items.map((_, i) => {
    const a = i * 2.39996;
    const r = 0.18 + 0.3 * Math.sqrt((i + 0.5) / items.length);
    return {
      x: Math.min(0.84, Math.max(0.16, 0.5 + Math.cos(a) * r * 1.2)),
      y: Math.min(0.88, Math.max(0.12, 0.5 + Math.sin(a) * r * 1.3)),
      w: 0.6 + (i % 5) * 0.17,
    };
  });
  const draw = (t: number) => {
    const el = root.current;
    const c = cvs.current;
    if (!el || !c) return;
    const W = el.clientWidth;
    const H = el.clientHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (c.width !== W * dpr) {
      c.width = W * dpr;
      c.height = H * dpr;
    }
    const g = c.getContext("2d")!;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    const pts = base.map((b, i) => {
      let x = (b.x + Math.sin(t * b.w + i) * 0.012) * W;
      let y = (b.y + Math.cos(t * b.w * 0.8 + i * 2) * 0.016) * H;
      const dx = x - mouse.current.x;
      const dy = y - mouse.current.y;
      const d = Math.hypot(dx, dy);
      if (mouse.current.x >= 0 && d < 160) {
        x += (dx / d) * (160 - d) * 0.18;
        y += (dy / d) * (160 - d) * 0.18;
      }
      return { x, y };
    });
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        const max = Math.min(W, 900) * 0.36;
        if (d > max) continue;
        g.strokeStyle = `rgba(255,178,122,${(1 - d / max) * 0.45})`;
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(pts[i].x, pts[i].y);
        g.lineTo(pts[j].x, pts[j].y);
        g.stroke();
      }
    pts.forEach((p, i) => {
      g.fillStyle = "#ffb27a";
      g.beginPath();
      g.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "rgba(255,178,122,0.18)";
      g.beginPath();
      g.arc(p.x, p.y, 9 + Math.sin(t * 2 + i) * 2, 0, Math.PI * 2);
      g.fill();
      const l = labels.current[i];
      if (l) l.style.transform = `translate(${p.x}px, ${p.y}px)`;
    });
  };
  useEffect(() => draw(0));
  useFrame(root, (_dt, t) => draw(t), !reduced);
  return (
    <div
      ref={root}
      className="sc-con"
      onPointerMove={(e) => {
        const r = root.current!.getBoundingClientRect();
        mouse.current = { x: e.clientX - r.left, y: e.clientY - r.top };
      }}
      onPointerLeave={() => (mouse.current = { x: -1, y: -1 })}
    >
      <canvas ref={cvs} aria-hidden />
      <ul>
        {items.map((it, i) => (
          <li key={it}>
            <span
              ref={(el) => {
                labels.current[i] = el;
              }}
              className={`sc-con__label${base[i].x > 0.5 ? " is-left" : ""}`}
            >
              {i % 2 ? <em>{it}</em> : it}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ═══════════════ Conferences · Globe: a dotted globe with arcs leaving India ═══════════════ */
export function Globe({ caption }: { caption?: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReduced();
  const pts = useRef<[number, number, number][]>([]);
  if (!pts.current.length) {
    // Dense even points on the sphere; keep only those over land so the continents read.
    const bits = typeof atob === "function" ? atob(EARTH_MASK) : "";
    const land = (lat: number, lon: number) => {
      if (!bits) return false;
      const x = Math.min(EARTH_W - 1, Math.floor(((lon + 180) / 360) * EARTH_W));
      const y = Math.min(EARTH_H - 1, Math.floor(((90 - lat) / 180) * EARTH_H));
      const i = y * EARTH_W + x;
      return ((bits.charCodeAt(i >> 3) >> (7 - (i & 7))) & 1) === 1;
    };
    const N = 14000;
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = i * 2.39996;
      const p: [number, number, number] = [Math.cos(th) * r, y, Math.sin(th) * r];
      const lat = (Math.asin(y) * 180) / Math.PI;
      const lon = (Math.atan2(p[2], p[0]) * 180) / Math.PI;
      if (land(lat, lon)) pts.current.push(p);
    }
  }
  const ll = (lat: number, lon: number): [number, number, number] => {
    const la = (lat * Math.PI) / 180;
    const lo = (lon * Math.PI) / 180;
    return [Math.cos(la) * Math.cos(lo), Math.sin(la), Math.cos(la) * Math.sin(lo)];
  };
  const HOME = ll(13, 75); // south-west India
  const DEST = [
    ll(28.6, 77.2),
    ll(19, 72.8),
    ll(1.3, 103.8),
    ll(51.5, 0),
    ll(48.8, 2.3),
    ll(40.7, -74),
    ll(37.7, -122),
    ll(35.6, 139.7),
    ll(-33.8, 151),
  ];
  const draw = (t: number) => {
    const el = root.current;
    const c = cvs.current;
    if (!el || !c) return;
    const S = el.clientWidth;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (c.width !== S * dpr) {
      c.width = S * dpr;
      c.height = S * dpr;
    }
    const g = c.getContext("2d")!;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, S, S);
    const R = S * 0.42;
    const cx = S / 2;
    const cy = S / 2;
    // India (75°E) faces the viewer; the globe sways ±30° so routes east and west both show
    const rot = 0.26 + Math.sin(t * 0.18) * 0.5;
    const tilt = 0.32;
    const proj = ([x, y, z]: [number, number, number]) => {
      const x1 = x * Math.cos(rot) - z * Math.sin(rot);
      const z1 = x * Math.sin(rot) + z * Math.cos(rot);
      const y1 = y * Math.cos(tilt) - z1 * Math.sin(tilt);
      const z2 = y * Math.sin(tilt) + z1 * Math.cos(tilt);
      return { x: cx - x1 * R, y: cy - y1 * R, z: z2 }; // mirrored so east is on the right
    };
    // halo
    const halo = g.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 1.25);
    halo.addColorStop(0, "rgba(232,85,58,0.0)");
    halo.addColorStop(0.75, "rgba(232,85,58,0.14)");
    halo.addColorStop(1, "rgba(232,85,58,0)");
    g.fillStyle = halo;
    g.fillRect(0, 0, S, S);
    // sphere body with a lit limb, so the dot-globe reads as a solid planet
    const body = g.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
    body.addColorStop(0, "#23406a");
    body.addColorStop(0.55, "#10223f");
    body.addColorStop(1, "#060b18");
    g.fillStyle = body;
    g.beginPath();
    g.arc(cx, cy, R, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = "rgba(255,190,140,0.35)";
    g.lineWidth = 1.2;
    g.stroke();
    // graticule: three latitude rings that tilt with the globe
    for (const lat of [-35, 0, 35]) {
      const la = (lat * Math.PI) / 180;
      g.beginPath();
      for (let s = 0; s <= 64; s++) {
        const lo = (s / 64) * Math.PI * 2;
        const q = proj([Math.cos(la) * Math.cos(lo), Math.sin(la), Math.cos(la) * Math.sin(lo)]);
        if (q.z < 0) {
          g.moveTo(q.x, q.y);
          continue;
        }
        g.lineTo(q.x, q.y);
      }
      g.strokeStyle = "rgba(255,236,214,0.08)";
      g.lineWidth = 1;
      g.stroke();
    }
    for (const p of pts.current) {
      const q = proj(p);
      if (q.z < 0) continue;
      const l = 0.35 + q.z * 0.65;
      g.fillStyle = `rgba(${Math.round(150 + 90 * l)},${Math.round(170 + 50 * l)},${Math.round(120 + 40 * l)},${0.35 + l * 0.6})`;
      g.fillRect(q.x - 0.9, q.y - 0.9, 1.4 + q.z * 0.9, 1.4 + q.z * 0.9);
    }
    const home = proj(HOME);
    DEST.forEach((d, k) => {
      const steps = 48;
      const phase = ((t * 0.35 + k * 0.17) % 1.4) / 1.0;
      g.lineWidth = 1.6;
      let prev: { x: number; y: number; z: number } | null = null;
      for (let s = 0; s <= steps; s++) {
        const u = s / steps;
        // slerp-ish: lerp then normalise, lifted at the middle
        const v: [number, number, number] = [
          HOME[0] + (d[0] - HOME[0]) * u,
          HOME[1] + (d[1] - HOME[1]) * u,
          HOME[2] + (d[2] - HOME[2]) * u,
        ];
        const len = Math.hypot(...v) || 1;
        const lift = 1 + Math.sin(u * Math.PI) * 0.22;
        const q = proj([(v[0] / len) * lift, (v[1] / len) * lift, (v[2] / len) * lift]);
        if (prev && q.z > -0.15 && prev.z > -0.15) {
          const lit = u <= Math.min(1, phase);
          g.strokeStyle = lit
            ? `rgba(255,178,122,${0.85 - Math.max(0, phase - 1) * 2})`
            : "rgba(255,255,255,0.06)";
          g.beginPath();
          g.moveTo(prev.x, prev.y);
          g.lineTo(q.x, q.y);
          g.stroke();
        }
        prev = q;
      }
      // a travelling spark at the head of each lit route
      if (phase < 1) {
        const u = phase;
        const v: [number, number, number] = [
          HOME[0] + (d[0] - HOME[0]) * u,
          HOME[1] + (d[1] - HOME[1]) * u,
          HOME[2] + (d[2] - HOME[2]) * u,
        ];
        const len = Math.hypot(...v) || 1;
        const lift = 1 + Math.sin(u * Math.PI) * 0.22;
        const q = proj([(v[0] / len) * lift, (v[1] / len) * lift, (v[2] / len) * lift]);
        if (q.z > -0.15) {
          g.fillStyle = "#fff4e0";
          g.shadowColor = "#ffb27a";
          g.shadowBlur = 12;
          g.beginPath();
          g.arc(q.x, q.y, 2.6, 0, Math.PI * 2);
          g.fill();
          g.shadowBlur = 0;
        }
      }
      const end = proj(d);
      if (end.z > 0 && phase >= 1) {
        g.fillStyle = "#f0d39c";
        g.beginPath();
        g.arc(end.x, end.y, 3, 0, Math.PI * 2);
        g.fill();
      }
    });
    if (home.z > 0) {
      g.fillStyle = "#e8553a";
      g.beginPath();
      g.arc(home.x, home.y, 5, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = "rgba(232,85,58,0.6)";
      g.lineWidth = 1.5;
      g.beginPath();
      g.arc(home.x, home.y, 8 + ((t * 18) % 18), 0, Math.PI * 2);
      g.stroke();
    }
  };
  useEffect(() => draw(4));
  useFrame(root, (_dt, t) => draw(t), !reduced);
  return (
    <figure className="sc-globe">
      <div ref={root} className="sc-globe__stage">
        <canvas ref={cvs} aria-hidden />
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

/* ═══════════════ Division · PanelAccordion: programmes as expanding panels ═══════════════ */
export function PanelAccordion({
  panels,
}: {
  panels: { id: string; title: string; short: string; image: string; href: string; tag: string }[];
}) {
  const [open, setOpen] = useState(0);
  return (
    <div className="sc-pa" style={{ ["--pa-n" as string]: panels.length }}>
      {panels.map((p, i) => (
        <article
          key={p.id}
          className={`sc-pa__panel${i === open ? " is-open" : ""}`}
          onMouseEnter={() => setOpen(i)}
          onFocus={() => setOpen(i)}
        >
          <img src={p.image} alt="" loading="lazy" />
          <span className="sc-pa__shade" aria-hidden />
          <span className="sc-pa__n" aria-hidden>
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="sc-pa__spine" aria-hidden>
            {p.title}
          </span>
          <div className="sc-pa__body">
            <small>{p.tag}</small>
            <h3>{p.title}</h3>
            <p>{p.short}</p>
            <SLink href={p.href} className="sc-btn sc-btn--primary sc-btn--sm">
              Explore programme
            </SLink>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ═══════════════ Enterprise · WordRiver: industries flowing in two directions ═══════════════ */
export function WordRiver({ items }: { items: string[] }) {
  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half), items.slice(half)];
  return (
    <div className="sc-river" aria-label={items.join(", ")}>
      {rows.map((row, r) => (
        <div key={r} className={`sc-river__row${r ? " is-rev" : ""}`} aria-hidden>
          <div className="sc-river__track">
            {[0, 1, 2, 3].flatMap((k) =>
              row.map((w, i) => (
                <span key={`${k}-${w}`} className={(i + r) % 2 ? "is-serif" : "is-outline"}>
                  {w}
                  <i>✦</i>
                </span>
              )),
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
