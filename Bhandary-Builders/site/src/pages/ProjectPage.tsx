import { useEffect, useMemo, useRef, useState, type PointerEvent as RPE } from "react";
import { Link, useParams } from "react-router-dom";
import { FlexCarousel, Folder } from "../components/bits";
import { PROJECTS, inr, projectBySlug, wa, type Project } from "../data/projects";
import { clamp, easeOut, range, useFrame, useScrub } from "../motion/core";
import { Btn, Icon, Split } from "../motion/kit";
import { LightStudy } from "../sections/LightStudy";
import { Tank } from "../sections/KeyBoard";
import { SeaLine } from "../sections/signatures/SeaLine";
import { Shutters } from "../sections/signatures/Shutters";
import { Unpack } from "../sections/signatures/Unpack";
import { DeckClock } from "../sections/signatures/DeckClock";
import { Pulse } from "../sections/Pulse";
import { AmenityIcon, shortName } from "../ui/AmenityIcon";
import { LeadForm } from "../ui/LeadForm";
import { openArjun } from "../ui/arjun/bus";
import { emiOf } from "../ui/arjun/engine";
import NotFound from "./NotFound";

export default function ProjectPage() {
  const { slug = "" } = useParams();
  const p = projectBySlug(slug);
  if (!p) return <NotFound />;
  return <Experience key={p.slug} p={p} />;
}

function Experience({ p }: { p: Project }) {
  const idx = PROJECTS.indexOf(p);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const homes = PROJECTS.filter((x) => x.kind !== "Commercial");
  
  // signature section: Vertica keeps Lift, others get unique sections
  let signature: React.ReactNode = null;
  if (p.slug === "bhandary-vertica") signature = <Lift p={p} />;
  else if (p.slug === "bhandary-canyon") signature = <SeaLine p={p} />;
  else if (p.slug === "bhandary-iniha-business-centre") signature = <Shutters p={p} />;
  else if (p.slug === "patla-garden") signature = <Unpack p={p} />;
  else if (p.slug === "bhandary-park-inn") signature = <DeckClock p={p} />;

  return (
    <div className="pp" style={{ ["--a" as string]: p.accent }}>
      <Hero p={p} />
      <Overview p={p} />
      {signature}
      <Pulse p={p} />
      <Amenities p={p} />
      {p.plans.length ? <Plans p={p} /> : null}
      <Homes p={p} />
      {p.kind !== "Commercial" ? <LightStudy initial={homes.indexOf(p)} /> : null}
      <Rings p={p} />
      <Gallery p={p} />
      <Visit p={p} />
      <Next next={next} />
    </div>
  );
}

/* ─── hero: the render opens out of an arch, the camera pushes in on scroll ─── */
function Hero({ p }: { p: Project }) {
  const root = useRef<HTMLElement>(null);
  const img = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setOpen(true), 120);
    return () => clearTimeout(t);
  }, []);
  useScrub(
    root,
    (q) => {
      const k = range(q, 0.5, 1);
      if (img.current) img.current.style.transform = `scale(${1.05 + k * 0.25}) translate3d(0, ${k * 6}%, 0)`;
      if (title.current) {
        title.current.style.transform = `translate3d(0, ${k * -30}%, 0)`;
        title.current.style.opacity = String(1 - k * 1.6);
      }
    },
    "through",
  );
  const from = Math.min(...p.units.map((u) => u.price));
  return (
    <section ref={root} className={`pph${open ? " is-open" : ""}`}>
      <div className="pph__frame">
        <div ref={img} className="pph__img">
          <img src={p.image} alt={p.name} />
        </div>
        <div className="pph__shade" />
      </div>
      <div ref={title} className="pph__in">
        <nav className="pph__crumbs" aria-label="Breadcrumb">
          <Link to="/projects" className="ln">
            Projects
          </Link>
          <i>/</i> <span>{p.area}</span>
        </nav>
        <Split as="h1" className="pph__h" text={p.name.replace("Bhandary ", "Bhandary\n")} delay={500} />
        <p className="pph__tag serif">{p.tagline}</p>
        <div className="pph__row">
          <a href="#visit" className="btn is-lime">
            <Btn>Book a site visit</Btn>
          </a>
          <button type="button" className="btn is-line-l" onClick={() => openArjun(`Tell me about ${p.name}`)}>
            <Btn icon="none">Ask Arjun about {p.short}</Btn>
          </button>
        </div>
      </div>
      <dl className="pph__facts">
        <div>
          <dt>Status</dt>
          <dd>{p.status === "Ongoing" ? "Rising now" : "Ready to move in"}</dd>
        </div>
        <div>
          <dt>Homes</dt>
          <dd>{p.units.map((u) => (u.bhk ? `${u.bhk}` : "")).filter(Boolean).join(" · ") || "Retail & office"}{p.units[0].bhk ? " BHK" : ""}</dd>
        </div>
        <div>
          <dt>Indicative from</dt>
          <dd>{inr(from)}</dd>
        </div>
      </dl>
    </section>
  );
}

/* ─── overview: one line, four numbers ─── */
function Overview({ p }: { p: Project }) {
  return (
    <section className="sec ppo">
      <div className="container ppo__grid">
        <div>
          <span className="tag">
            <i>i.</i> {p.kind === "Villament" ? "The villament" : p.kind === "Commercial" ? "The building" : "The homes"}
          </span>
          <Split className="h2 ppo__h" text={`${p.blurb.split(".")[0]}.`} />
        </div>
        <div className="ppo__side">
          <p className="lead" data-r="up">
            {p.overview[0]}
          </p>
          <p className="ppo__rera" data-r="up">
            RERA {p.rera}
          </p>
        </div>
      </div>
      <dl className="container ppo__stats">
        {p.stats.map((s, i) => (
          <div key={s.k} data-r="up" style={{ ["--d" as string]: `${i * 90}ms` }}>
            <dd className="serif">{s.v}</dd>
            <dt>{s.k}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ─── ride the lift: the floor counter climbs, the view outside rises, the doors open ─── */
const VIEWS = [
  { src: "/photos/garden-lawn.webp", at: 0, line: "Ground floor,|the garden." },
  { src: "/photos/mlr-roofs.webp", at: 0.3, line: "Up past|the tiled roofs." },
  { src: "/photos/mlr-skyline.webp", at: 0.6, line: "Higher, and|the city spreads out." },
  { src: "/photos/sea-gold.webp", at: 0.85, line: "And then,|the sea." },
];
function Lift({ p }: { p: Project }) {
  const root = useRef<HTMLElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const views = useRef<(HTMLImageElement | null)[]>([]);
  const doors = useRef<HTMLDivElement>(null);
  const shaft = useRef<HTMLElement>(null);
  const [line, setLine] = useState(p.kind === "Commercial" ? "Ground floor,|shops on the street." : VIEWS[0].line);
  const top = p.floors;
  const sea = p.near.includes("sea") || p.floors > 20;
  const views2 = (sea ? VIEWS : VIEWS.slice(0, 3)).map((v, i) =>
    i === 0 && p.kind === "Commercial" ? { ...v, line: "Ground floor,|shops on the street." } : v,
  );
  useScrub(
    root,
    (q) => {
      const ride = range(q, 0.05, 0.78);
      const f = Math.round(easeOut(ride) * top);
      if (num.current) num.current.textContent = f === 0 ? "G" : String(f).padStart(2, "0");
      const h = easeOut(ride);
      views.current.forEach((el, i) => {
        if (!el) return;
        const v = views2[i];
        el.style.opacity = String(i === 0 ? 1 : clamp((h - v.at) / 0.12));
        el.style.transform = `translate3d(0, ${(h - v.at) * 40}%, 0) scale(1.25)`;
      });
      const d = range(q, 0.8, 0.96);
      doors.current?.style.setProperty("--open", d.toFixed(3));
      shaft.current?.style.setProperty("--h", h.toFixed(3));
      const cur = [...views2].reverse().find((v) => h >= v.at)?.line ?? views2[0].line;
      setLine((l) => (l === cur ? l : cur));
    },
    "pin",
  );
  return (
    <section ref={root} className="lift is-dark" style={{ height: `${Math.min(420, 220 + top * 4)}vh` }} data-arjun={`Curious which floor of ${p.short} suits you? Ask me.`}>
      <div className="lift__stick">
        <div className="container lift__grid">
          <div className="lift__copy">
            <span className="tag">
              <i>ii.</i> Ride the lift
            </span>
            <h2 className="h2">
              {line.split("|")[0]} <em>{line.split("|")[1]}</em>
            </h2>
            <div className="lift__panel" aria-hidden>
              <span className="lift__arrow">▲</span>
              <span ref={num} className="lift__num">
                G
              </span>
              <small>of {top}</small>
            </div>
          </div>
          <div className="lift__car">
            <div className="lift__window">
              {views2.map((v, i) => (
                <img key={v.src} ref={(el) => void (views.current[i] = el)} src={v.src} alt="" loading="lazy" />
              ))}
              <div ref={doors} className="lift__doors">
                <i />
                <i />
                <div className="lift__inside">
                  <img src={p.image} alt={`${p.name}`} loading="lazy" />
                  <span className="serif">{p.kind === "Commercial" ? "Open for business." : "Welcome home."}</span>
                </div>
              </div>
            </div>
            <i ref={shaft} className="lift__shaft" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── amenities: drawn, orbiting the building ─── */
function Amenities({ p }: { p: Project }) {
  const ring = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLLIElement | null)[]>([]);
  const ang = useRef(0);
  const [hover, setHover] = useState<number | null>(null);
  const n = p.amenities.length;
  useFrame(ring, (_t, dt) => {
    if (window.innerWidth < 900) return;
    if (hover === null) ang.current += dt * 0.06;
    nodes.current.forEach((el, i) => {
      if (!el) return;
      const inner = n > 12 && i % 2 === 1;
      const k = inner ? (i - 1) / 2 : n > 12 ? i / 2 : i;
      const count = n > 12 ? Math.ceil(n / 2) : n;
      const a = ang.current * (inner ? -1.3 : 1) + (k / count) * Math.PI * 2 + (inner ? 0.3 : 0);
      const rx = inner ? 27 : 42;
      const ry = inner ? 27 : 43;
      const x = 50 + Math.cos(a) * rx;
      const y = 50 + Math.sin(a) * ry;
      const depth = (Math.sin(a) + 1) / 2;
      el.style.left = `${x}%`;
      el.style.top = `${y}%`;
      el.style.setProperty("--depth", depth.toFixed(3));
      el.style.zIndex = String(Math.round(depth * 10));
    });
  });
  return (
    <section className="sec ppa" data-arjun="Want to see the amenities in person? I can book you a walk-through.">
      <div className="container ppa__head">
        <span className="tag">
          <i>iii.</i> Comes with the home
        </span>
        <h2 className="h2">
          {n} things you <em>won't have to add.</em>
        </h2>
      </div>
      <div ref={ring} className="container ppa__orbit" data-r="fade">
        <div className="ppa__core arch">
          <img src={p.image} alt="" />
          <span className="serif">{hover !== null ? p.amenities[hover] : p.short}</span>
        </div>
        <ul className="ppa__list">
          {p.amenities.map((a, i) => (
            <li
              key={a}
              ref={(el) => void (nodes.current[i] = el)}
              className={`ppa__item${hover === i ? " is-on" : ""}`}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            >
              <AmenityIcon name={a} />
              <span>{shortName(a)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─── plans: pan, zoom, and wipe between the 2D and 3D drawings ─── */
function Plans({ p }: { p: Project }) {
  const groups = useMemo(() => {
    const out: { title: string; note: string; flat: string; three?: string }[] = [];
    for (const pl of p.plans) {
      if (/,\s*3D$/i.test(pl.title)) {
        const g = out.find((o) => o.title === pl.title.replace(/,\s*3D$/i, ""));
        if (g) g.three = pl.src;
        continue;
      }
      out.push({ title: pl.title, note: pl.note, flat: pl.src });
    }
    return out;
  }, [p]);
  const [i, setI] = useState(0);
  const g = groups[Math.min(i, groups.length - 1)];
  const [wipe, setWipe] = useState(0.5);
  const [z, setZ] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; px: number; py: number; mode: "pan" | "wipe" } | null>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setZ(1);
    setPan({ x: 0, y: 0 });
    setWipe(0.5);
  }, [i]);
  const down = (e: RPE, mode: "pan" | "wipe") => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y, mode };
    if (mode === "wipe") move(e);
  };
  const move = (e: RPE) => {
    const d = drag.current;
    if (!d) return;
    if (d.mode === "wipe") {
      const r = box.current!.getBoundingClientRect();
      setWipe(clamp((e.clientX - r.left) / r.width, 0.02, 0.98));
    } else if (z > 1) setPan({ x: d.px + (e.clientX - d.x), y: d.py + (e.clientY - d.y) });
  };
  return (
    <section className="sec ppl is-paper" id="plans" data-arjun="Need the exact carpet area of a room? Ask me.">
      <div className="container ppl__grid">
        <div className="ppl__side">
          <span className="tag">
            <i>iv.</i> Plans
          </span>
          <h2 className="h2">
            Every square foot, <em>drawn.</em>
          </h2>
          <div className="ppl__tabs" role="tablist">
            {groups.map((x, k) => (
              <button key={x.flat} type="button" role="tab" aria-selected={k === i} onClick={() => setI(k)}>
                <i>{String(k + 1).padStart(2, "0")}</i>
                <b>{x.title}</b>
                <small>{x.note}</small>
              </button>
            ))}
          </div>
          <p className="ppl__fine">Architect’s drawings. They may be revised during construction.</p>
        </div>
        <div className="ppl__view" key={g.flat}>
          <div
            ref={box}
            className={`ppl__canvas${z > 1 ? " is-zoomed" : ""}`}
            onPointerDown={(e) => down(e, "pan")}
            onPointerMove={move}
            onPointerUp={() => (drag.current = null)}
            onWheel={(e) => {
              if (!e.ctrlKey && !e.metaKey) return;
              setZ((v) => clamp(v * (e.deltaY < 0 ? 1.12 : 0.9), 1, 4));
            }}
            data-cursor={z > 1 ? "Drag" : undefined}
          >
            <div className="ppl__layer" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${z})` }}>
              <img src={g.flat} alt={`${p.name} ${g.title} plan`} draggable={false} />
              {g.three ? (
                <img className="ppl__three" src={g.three} alt={`${p.name} ${g.title} 3D plan`} draggable={false} style={{ clipPath: `inset(0 0 0 ${wipe * 100}%)` }} />
              ) : null}
            </div>
            {g.three ? (
              <div className="ppl__wipe" style={{ left: `${wipe * 100}%` }} onPointerDown={(e) => (e.stopPropagation(), down(e, "wipe"))} role="slider" aria-label="Compare 2D and 3D plan" aria-valuenow={Math.round(wipe * 100)} tabIndex={0} onKeyDown={(e) => e.key === "ArrowLeft" ? setWipe((w) => clamp(w - 0.05, 0.02, 0.98)) : e.key === "ArrowRight" ? setWipe((w) => clamp(w + 0.05, 0.02, 0.98)) : null}>
                <i />
                <span>2D · 3D</span>
              </div>
            ) : null}
          </div>
          <div className="ppl__tools">
            <button type="button" onClick={() => setZ((v) => clamp(v * 1.4, 1, 4))} aria-label="Zoom in">
              <Icon name="plus" />
            </button>
            <button type="button" onClick={() => (setZ(1), setPan({ x: 0, y: 0 }))} aria-label="Reset zoom">
              1×
            </button>
            {g.three ? <small>Drag the line to compare 2D and 3D</small> : <small>Zoom in, then drag to explore</small>}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── homes and the month ─── */
function Homes({ p }: { p: Project }) {
  const [u, setU] = useState(0);
  const [down, setDown] = useState(20);
  const [years, setYears] = useState(20);
  const unit = p.units[u];
  const loan = unit.price * (1 - down / 100);
  const e = emiOf(unit.price, down / 100, 8.5, years);
  const share = loan / (e * years * 12);
  return (
    <section className="sec pphm is-sand" data-arjun="I can explain what the EMI really means for your salary.">
      <div className="container">
        <span className="tag">
          <i>v.</i> Homes & the month
        </span>
        <h2 className="h2">
          Pick a home, <em>see the month.</em>
        </h2>
        <div className="pphm__grid">
          <div className="pphm__units" role="radiogroup" aria-label="Home type">
            {p.units.map((x, k) => (
              <button key={x.type} type="button" role="radio" aria-checked={k === u} onClick={() => setU(k)} style={{ ["--w" as string]: Math.sqrt(x.sqft / Math.max(...p.units.map((y) => y.sqft))) }}>
                <span className="pphm__sq" aria-hidden />
                <b>{x.type}</b>
                <small>{x.sqft.toLocaleString("en-IN")} sqft</small>
                <em className="serif">{inr(x.price)}</em>
              </button>
            ))}
          </div>
          <div className="pphm__emi">
            <Tank principal={share} />
            <div>
              <small>Monthly EMI · {unit.type}</small>
              <b className="serif">₹{Math.round(e).toLocaleString("en-IN")}</b>
              <span>
                ₹{Math.round(unit.price / unit.sqft).toLocaleString("en-IN")} per sqft · loan {inr(loan)} at 8.5%
              </span>
              <label>
                Down payment <b>{down}%</b>
                <input className="rng" type="range" min={10} max={60} step={5} value={down} onChange={(ev) => setDown(+ev.target.value)} />
              </label>
              <label>
                Tenure <b>{years} years</b>
                <input className="rng" type="range" min={5} max={30} value={years} onChange={(ev) => setYears(+ev.target.value)} />
              </label>
            </div>
          </div>
        </div>
        <p className="pphm__fine">Indicative prices. The sales team confirms availability and the final price.</p>
      </div>
    </section>
  );
}

/* ─── commute rings ─── */
const TIMES: Record<string, Record<string, number>> = {
  "bhandary-vertica": { School: 4, Hospital: 6, "Kadri temple": 5, Market: 8, "Panambur beach": 22, Railway: 12, Airport: 30 },
  "bhandary-canyon": { School: 3, Hospital: 5, Temple: 4, Market: 3, "Tannirbhavi beach": 18, Railway: 10, Airport: 28 },
  "bhandary-iniha-business-centre": { "Central market": 6, Bank: 3, Hospital: 8, "Bus stand": 7, Port: 15, Railway: 9, Airport: 35 },
  "patla-garden": { School: 4, NH66: 1, Mall: 7, Temple: 5, Hospital: 9, Railway: 18, Airport: 25 },
  "bhandary-park-inn": { "Kadri temple": 3, School: 4, Hospital: 5, Market: 6, "Kadri park": 4, Railway: 11, Airport: 30 },
};
function Rings({ p }: { p: Project }) {
  const t = TIMES[p.slug] ?? {};
  const list = Object.entries(t);
  const [on, setOn] = useState<string | null>(null);
  
  return (
    <section className="sec ppr is-dark" data-arjun={`Want directions to ${p.short}? I can send them on WhatsApp.`}>
      <div className="container ppr__grid">
        <div>
          <span className="tag">
            <i>vi.</i> The address
          </span>
          <h2 className="h2">
            Everything, <em>in minutes.</em>
          </h2>
          <ul className="ppr__list">
            {list.map(([k, m]) => (
              <li key={k} className={on === k ? "is-on" : ""} onMouseEnter={() => setOn(k)} onMouseLeave={() => setOn(null)}>
                <span>{k}</span>
                <i />
                <b className="serif">{m} min</b>
              </li>
            ))}
          </ul>
          <p className="ppr__fine">Indicative drive times, outside rush hour.</p>
        </div>
        
        {/* Clean organized radial city map */}
        <svg 
          viewBox="0 0 1000 700" 
          style={{ 
            width: '100%', 
            height: '100%',
            maxHeight: '600px'
          }}
        >
          <defs>
            <linearGradient id="project-gold" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <radialGradient id="ground-radial">
              <stop offset="0%" stopColor="rgba(255,255,255,0.05)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.3)" />
            </radialGradient>
          </defs>
          
          {/* Ground circle */}
          <circle cx="500" cy="400" r="320" fill="url(#ground-radial)" opacity="0.5" />
          
          {/* Concentric circles for distance rings */}
          <circle cx="500" cy="400" r="100" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="5,5" />
          <circle cx="500" cy="400" r="180" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="5,5" />
          <circle cx="500" cy="400" r="260" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="5,5" />
          
          {/* Roads connecting to center */}
          {list.map(([_, __], i) => {
            const angle = (i / list.length) * Math.PI * 2 - Math.PI / 2;
            const outerRadius = 280;
            const innerRadius = 60;
            const x1 = 500 + Math.cos(angle) * innerRadius;
            const y1 = 400 + Math.sin(angle) * innerRadius;
            const x2 = 500 + Math.cos(angle) * outerRadius;
            const y2 = 400 + Math.sin(angle) * outerRadius;
            
            return (
              <line 
                key={`road${i}`}
                x1={x1} 
                y1={y1} 
                x2={x2} 
                y2={y2}
                stroke="rgba(100,100,100,0.3)"
                strokeWidth="8"
                strokeLinecap="round"
              />
            );
          })}
          
          {/* Landmark buildings - evenly spaced in circle */}
          {list.map(([k, m], i) => {
            // Calculate position on circle
            const angle = (i / list.length) * Math.PI * 2 - Math.PI / 2; // Start from top
            const radius = 230; // Distance from center
            const cx = 500 + Math.cos(angle) * radius;
            const cy = 400 + Math.sin(angle) * radius;
            
            // Building dimensions
            const height = Math.max(50, 100 - m * 2.5);
            const width = 30;
            const depth = 25;
            
            // Color based on distance
            const color = m < 10 ? '#10b981' : m < 20 ? '#f59e0b' : '#ef4444';
            const isActive = on === k;
            
            return (
              <g 
                key={i}
                onMouseEnter={() => setOn(k)}
                onMouseLeave={() => setOn(null)}
                style={{ cursor: 'pointer' }}
                opacity={isActive ? 1 : 0.9}
              >
                {/* Shadow */}
                <ellipse 
                  cx={cx} 
                  cy={cy + 3} 
                  rx={width * 0.5} 
                  ry={depth * 0.25}
                  fill="rgba(0,0,0,0.4)"
                />
                
                {/* Left face (isometric) */}
                <path
                  d={`M ${cx - width/2} ${cy}
                      L ${cx - width/2 - depth/2} ${cy - depth/2}
                      L ${cx - width/2 - depth/2} ${cy - depth/2 - height}
                      L ${cx - width/2} ${cy - height}
                      Z`}
                  fill={color}
                  opacity="0.6"
                />
                
                {/* Right face (isometric) */}
                <path
                  d={`M ${cx + width/2} ${cy}
                      L ${cx + width/2 - depth/2} ${cy - depth/2}
                      L ${cx + width/2 - depth/2} ${cy - depth/2 - height}
                      L ${cx + width/2} ${cy - height}
                      Z`}
                  fill={color}
                  opacity="0.75"
                />
                
                {/* Front face */}
                <rect
                  x={cx - width/2}
                  y={cy - height}
                  width={width}
                  height={height}
                  fill={color}
                />
                
                {/* Top face */}
                <path
                  d={`M ${cx - width/2} ${cy - height}
                      L ${cx} ${cy - height - depth/2}
                      L ${cx + width/2} ${cy - height}
                      L ${cx + width/2 - depth/2} ${cy - depth/2 - height}
                      L ${cx - width/2 - depth/2} ${cy - depth/2 - height}
                      Z`}
                  fill={color}
                  opacity="0.9"
                />
                
                {/* Windows */}
                {Array.from({ length: Math.floor(height / 12) }).map((_, w) => (
                  <g key={w}>
                    <rect 
                      x={cx - width/2 + 4}
                      y={cy - height + w * 12 + 4}
                      width="6"
                      height="6"
                      fill="rgba(255,255,255,0.35)"
                      rx="0.5"
                    />
                    <rect 
                      x={cx - width/2 + 12}
                      y={cy - height + w * 12 + 4}
                      width="6"
                      height="6"
                      fill="rgba(255,255,255,0.35)"
                      rx="0.5"
                    />
                  </g>
                ))}
                
                {/* Hover highlight */}
                {isActive && (
                  <>
                    <rect
                      x={cx - width/2 - 2}
                      y={cy - height - 2}
                      width={width + 4}
                      height={height + 4}
                      fill="none"
                      stroke="white"
                      strokeWidth="2.5"
                    />
                    
                    {/* Label on hover */}
                    <g>
                      <rect
                        x={cx - 55}
                        y={cy - height - 50}
                        width="110"
                        height="38"
                        fill="rgba(0,0,0,0.95)"
                        rx="5"
                        stroke="white"
                        strokeWidth="1"
                      />
                      <text
                        x={cx}
                        y={cy - height - 32}
                        textAnchor="middle"
                        fill="white"
                        fontSize="12"
                        fontWeight="700"
                      >
                        {k}
                      </text>
                      <text
                        x={cx}
                        y={cy - height - 18}
                        textAnchor="middle"
                        fill="#fbbf24"
                        fontSize="11"
                        fontWeight="600"
                      >
                        {m} minutes away
                      </text>
                    </g>
                  </>
                )}
              </g>
            );
          })}
          
          {/* Central PROJECT - Tallest building */}
          <g>
            {/* Large shadow */}
            <ellipse 
              cx="500" 
              cy="405" 
              rx="38" 
              ry="18"
              fill="rgba(0,0,0,0.5)"
            />
            
            {/* Left face */}
            <path
              d="M 470 400 L 455 390 L 455 220 L 470 230 Z"
              fill="#d97706"
            />
            
            {/* Right face */}
            <path
              d="M 530 400 L 515 390 L 515 220 L 530 230 Z"
              fill="#f59e0b"
            />
            
            {/* Front face */}
            <rect
              x="470"
              y="230"
              width="60"
              height="170"
              fill="url(#project-gold)"
            />
            
            {/* Top face */}
            <path
              d="M 470 230 L 500 220 L 530 230 L 515 220 L 455 220 Z"
              fill="#fbbf24"
            />
            
            {/* Windows in organized grid */}
            {Array.from({ length: 11 }).map((_, floor) => (
              <g key={floor}>
                <rect x="478" y={238 + floor * 15} width="8" height="8" fill="rgba(255,255,255,0.5)" rx="1" />
                <rect x="490" y={238 + floor * 15} width="8" height="8" fill="rgba(255,255,255,0.5)" rx="1" />
                <rect x="502" y={238 + floor * 15} width="8" height="8" fill="rgba(255,255,255,0.5)" rx="1" />
                <rect x="514" y={238 + floor * 15} width="8" height="8" fill="rgba(255,255,255,0.5)" rx="1" />
              </g>
            ))}
            
            {/* Crown/spire */}
            <line x1="500" y1="220" x2="500" y2="200" stroke="#fbbf24" strokeWidth="3" />
            <circle cx="500" cy="200" r="5" fill="#fbbf24" stroke="#fff" strokeWidth="1" />
            
            {/* Glow aura */}
            <circle cx="500" cy="315" r="70" fill="#fbbf24" opacity="0.08" />
            <circle cx="500" cy="315" r="50" fill="#f59e0b" opacity="0.12" />
            
            {/* Project label - always visible */}
            <g>
              <rect
                x="420"
                y="170"
                width="160"
                height="40"
                fill="rgba(0,0,0,0.95)"
                rx="6"
                stroke="#fbbf24"
                strokeWidth="2"
              />
              <text
                x="500"
                y="188"
                textAnchor="middle"
                fill="white"
                fontSize="14"
                fontWeight="800"
              >
                {p.short}
              </text>
              <text
                x="500"
                y="203"
                textAnchor="middle"
                fill="#fbbf24"
                fontSize="11"
                fontWeight="700"
              >
                YOUR PROJECT
              </text>
            </g>
          </g>
        </svg>
      </div>
    </section>
  );
}

/* ─── gallery and brochure ─── */
/* ─── gallery and brochure ─── */
function Gallery({ p }: { p: Project }) {
  const mood = ["/photos/living-sun.webp", "/photos/kitchen-island.webp", "/photos/balcony-hills.webp", "/photos/family-floor.webp", "/photos/arch-terrace.webp"];
  const items = [
    { src: p.image, title: p.short, subtitle: "The building", alt: p.name },
    ...mood.map((m, i) => ({ src: m, title: ["Living", "Kitchen", "Balcony", "Family", "Terrace"][i], subtitle: "The feel of it", alt: "" })),
  ];
  return (
    <section className="sec ppg">
      <div className="container ppg__head">
        <span className="tag">
          <i>vii.</i> Picture it
        </span>
        <h2 className="h2">
          A day <em>at {p.short}.</em>
        </h2>
      </div>
      <div className="ppg__car" data-cursor="Drag">
        <FlexCarousel items={items} preset="liquid" cardHeight={0.66} gap={18} radius={28} fit="cover" captureWheel={false} autoplay interval={5} />
      </div>
    </section>
  );
}

function Visit({ p }: { p: Project }) {
  return (
    <section className="sec ppv is-dark" id="visit">
      <div className="container ppv__grid">
        <div className="ppv__left">
          <span className="tag">
            <i>viii.</i> Come and see it
          </span>
          <h2 className="h2">
            Visit <em>{p.short}.</em>
          </h2>
          <div className="ppv__fold">
            <Folder
              color={p.accent}
              label={`${p.short} brochure`}
              theme="dark"
              items={[{ image: p.image, title: "Render" }, ...p.plans.slice(0, 2).map((x) => ({ image: x.src, title: x.title }))]}
            />
            <span className="serif">Open the folder for the plans. The full brochure comes on WhatsApp.</span>
          </div>
        </div>
        <div className="ppv__form">
          <LeadForm project={p.name} dark />
          <a className="ln ppv__wa" href={wa(`Hello Bhandary Builders, I am interested in ${p.name} at ${p.area}. Please share availability.`)} target="_blank" rel="noreferrer">
            Or message us on WhatsApp →
          </a>
        </div>
      </div>
    </section>
  );
}

function Next({ next }: { next: Project }) {
  return (
    <Link to={`/projects/${next.slug}`} className="ppn" data-cursor="Next">
      <img src={next.image} alt="" />
      <span className="ppn__in">
        <small>Next project</small>
        <b>{next.name}</b>
        <em className="serif">{next.tagline}</em>
      </span>
    </Link>
  );
}
