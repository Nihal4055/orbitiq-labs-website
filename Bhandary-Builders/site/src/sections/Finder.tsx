import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { PROJECTS, inr, type Project, type Unit } from "../data/projects";
import { Btn } from "../motion/kit";
import { onFrame } from "../motion/core";
import { LeadForm } from "../ui/LeadForm";
import { openArjun } from "../ui/arjun/bus";

/**
 * Find your floor: every home across the five buildings is a window in one skyline. Move
 * the budget and the homes you can afford light up. Tap a window to open that home and its
 * EMI. Floor-by-floor prices are indicative (base price plus a small premium per floor).
 */
type Home = { id: string; p: Project; u: Unit; floor: number; col: number; price: number };
const LAYOUT: Record<string, { floors: number; cols: number }> = {
  "bhandary-vertica": { floors: 41, cols: 1 },
  "bhandary-canyon": { floors: 5, cols: 8 },
  "bhandary-iniha-business-centre": { floors: 6, cols: 5 },
  "patla-garden": { floors: 8, cols: 6 },
  "bhandary-park-inn": { floors: 7, cols: 6 },
};
const ORDER = ["patla-garden", "bhandary-canyon", "bhandary-vertica", "bhandary-park-inn", "bhandary-iniha-business-centre"];

function buildHomes(): Home[] {
  const out: Home[] = [];
  for (const slug of ORDER) {
    const p = PROJECTS.find((x) => x.slug === slug)!;
    const { floors, cols } = LAYOUT[slug];
    for (let f = 0; f < floors; f++)
      for (let c = 0; c < cols; c++) {
        let u: Unit;
        if (slug === "bhandary-vertica") u = f >= floors - 4 ? p.units[1] : p.units[0];
        else if (p.kind === "Commercial") u = f === 0 ? p.units[0] : c === cols - 1 || c === 0 ? p.units[2] : p.units[1];
        else u = p.units[(c + (c > cols / 2 ? 1 : 0)) % p.units.length];
        const price = Math.round((u.price * (1 + f * (slug === "bhandary-vertica" ? 0.006 : 0.012))) / 50000) * 50000;
        out.push({ id: `${slug}-${f}-${c}`, p, u, floor: f, col: c, price });
      }
  }
  return out;
}
const emiOf = (loan: number, rate: number, years: number) => {
  const r = rate / 1200;
  const n = years * 12;
  return r ? (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : loan / n;
};
const NEEDS = [
  { id: "sea", k: "Sea view", ok: (p: Project) => p.near.includes("sea") },
  { id: "ready", k: "Ready now", ok: (p: Project) => p.status === "Ready to occupy" },
  { id: "pool", k: "Pool", ok: (p: Project) => p.amenities.join(" ").toLowerCase().includes("pool") },
  { id: "private", k: "Own floor", ok: (p: Project) => p.kind === "Villament" },
  { id: "school", k: "Near schools", ok: (p: Project) => p.near.includes("school") },
] as const;

export function Finder({ standalone }: { standalone?: boolean }) {
  const homes = useMemo(buildHomes, []);
  const [budget, setBudget] = useState(8_500_000);
  const [bhk, setBhk] = useState<number | null>(null);
  const [business, setBusiness] = useState(false);
  const [needs, setNeeds] = useState<string[]>([]);
  const [sel, setSel] = useState<Home | null>(null);
  const [hover, setHover] = useState<Home | null>(null);
  const [lead, setLead] = useState(false);

  const fits = (h: Home) =>
    h.price <= budget &&
    (business ? h.u.bhk === 0 : h.u.bhk !== 0) &&
    (bhk === null || business || h.u.bhk === bhk || (bhk === 4 && h.u.bhk >= 4)) &&
    needs.every((n) => NEEDS.find((x) => x.id === n)!.ok(h.p));
  const lit = homes.filter(fits);
  const byProject = ORDER.map((s) => ({ s, n: lit.filter((h) => h.p.slug === s).length }));
  const best = useMemo(() => [...lit].sort((a, b) => b.price - a.price)[0] ?? null, [lit]);
  const shown = sel && fits(sel) ? sel : best;

  // geometry of the skyline
  const W = 1000;
  const BASE = 470;
  const cell = { w: 13, h: 9, gx: 5, gy: 4 };
  let x = 30;
  const towers = ORDER.map((slug) => {
    const { floors, cols } = LAYOUT[slug];
    const isV = slug === "bhandary-vertica";
    const cw = isV ? 34 : cell.w;
    const ch = isV ? 6.6 : cell.h + (slug === "bhandary-iniha-business-centre" ? 6 : 0);
    const gy = isV ? 3 : cell.gy;
    const w = cols * (cw + cell.gx) + cell.gx + 16;
    const h = floors * (ch + gy) + gy + 30;
    const t = { slug, x, w, h, cw, ch, gy, cols };
    x += w + 44;
    return t;
  });
  const scale = W / (x - 14);

  return (
    <div className={`fd${standalone ? " is-page" : ""}`}>
      <div className="fd__top">
        <div className="fd__budget">
          <span className="tag">
            <i>¶</i> Your budget
          </span>
          <b className="fd__amt">{inr(budget)}</b>
          <input className="rng" type="range" min={3_000_000} max={110_000_000} step={250_000} value={budget} onChange={(e) => setBudget(+e.target.value)} aria-label="Budget" />
          <div className="fd__ticks" aria-hidden>
            <span>₹30 L</span>
            <span>₹1 Cr</span>
            <span>₹11 Cr</span>
          </div>
        </div>
        <div className="fd__filters">
          <div className="fd__seg" role="radiogroup" aria-label="Type">
            <button type="button" role="radio" aria-checked={!business} onClick={() => setBusiness(false)}>
              A home
            </button>
            <button type="button" role="radio" aria-checked={business} onClick={() => setBusiness(true)}>
              Shop or office
            </button>
          </div>
          {!business ? (
            <div className="fd__seg" role="radiogroup" aria-label="Bedrooms">
              {[null, 1, 2, 3, 4].map((n) => (
                <button key={String(n)} type="button" role="radio" aria-checked={bhk === n} onClick={() => setBhk(n)}>
                  {n === null ? "Any" : n === 4 ? "4+" : n} {n ? "BHK" : ""}
                </button>
              ))}
            </div>
          ) : null}
          <div className="fd__needs">
            {NEEDS.map((n) => (
              <button key={n.id} type="button" aria-pressed={needs.includes(n.id)} onClick={() => setNeeds((xs) => (xs.includes(n.id) ? xs.filter((y) => y !== n.id) : [...xs, n.id]))}>
                {n.k}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="fd__city">
        <p className="fd__count" aria-live="polite">
          <b className="serif">{lit.length}</b> {lit.length === 1 ? "home lights up" : "homes light up"} for you
        </p>
        <svg viewBox={`0 0 ${W} ${BASE + 40}`} className="fd__svg" role="img" aria-label="Skyline of every Bhandary home; affordable homes are lit">
          <defs>
            <filter id="fd-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <g transform={`scale(${scale}) translate(0 ${BASE / scale - BASE})`}>
            {towers.map((t) => {
              const p = PROJECTS.find((q) => q.slug === t.slug)!;
              const top = BASE - t.h;
              const isV = t.slug === "bhandary-vertica";
              return (
                <g key={t.slug} className="fd__tower">
                  <path
                    d={isV ? `M${t.x} ${BASE} V${top + 30} Q${t.x + t.w / 2} ${top - 20} ${t.x + t.w} ${top + 30} V${BASE} Z` : `M${t.x} ${BASE} V${top + 12} L${t.x + t.w / 2} ${top - 8} L${t.x + t.w} ${top + 12} V${BASE} Z`}
                    className="fd__body"
                  />
                  {homes
                    .filter((h) => h.p.slug === t.slug)
                    .map((h) => {
                      const on = fits(h);
                      const wx = t.x + 8 + cell.gx + h.col * (t.cw + cell.gx);
                      const wy = BASE - 12 - (h.floor + 1) * (t.ch + t.gy);
                      return (
                        <rect
                          key={h.id}
                          x={wx}
                          y={wy}
                          width={t.cw}
                          height={t.ch}
                          rx="1.2"
                          className={`fd__win${on ? " is-on" : ""}${shown?.id === h.id ? " is-sel" : ""}`}
                          style={{ transitionDelay: `${((h.floor * 7 + h.col * 13) % 40) * 9}ms` }}
                          onMouseEnter={() => setHover(h)}
                          onMouseLeave={() => setHover(null)}
                          onClick={() => on && setSel(h)}
                        />
                      );
                    })}
                  <text x={t.x + t.w / 2} y={BASE + 22} className="fd__name">
                    {p.short}
                  </text>
                  <text x={t.x + t.w / 2} y={BASE + 36} className="fd__n">
                    {byProject.find((b) => b.s === t.slug)?.n ?? 0} lit
                  </text>
                </g>
              );
            })}
            <path d={`M0 ${BASE} H${x}`} className="fd__ground" />
          </g>
        </svg>
        {hover ? (
          <div className="fd__tip" role="status">
            <small>
              {hover.p.short} · {hover.floor === 0 ? "Ground" : `Floor ${hover.floor + 1}`}
            </small>
            <b>{hover.u.type}</b>
            <span>
              {hover.u.sqft.toLocaleString("en-IN")} sqft · {inr(hover.price)}
            </span>
          </div>
        ) : null}
      </div>

      <div className="fd__home">
        {shown ? <HomeCard h={shown} onLead={() => setLead(true)} /> : <Empty budget={budget} />}
        {lead && shown ? (
          <div className="modal" role="dialog" aria-modal="true" onClick={() => setLead(false)}>
            <div className="modal__in" onClick={(e) => e.stopPropagation()}>
              <span className="tag">
                <i>✦</i> Hold this home
              </span>
              <h3>
                {shown.p.short}, {shown.u.type}, floor {shown.floor + 1}
              </h3>
              <p>Leave a number and the team will confirm it's available and fix your visit.</p>
              <LeadForm kind="Home hold request" project={shown.p.name} extra={{ home: `${shown.u.type}, floor ${shown.floor + 1}`, price: inr(shown.price), budget: inr(budget) }} cta="Hold it for me" />
            </div>
          </div>
        ) : null}
      </div>
      <p className="fd__fine">Indicative prices. Live availability and the final price are confirmed by the sales team.</p>
    </div>
  );
}

function Empty({ budget }: { budget: number }) {
  return (
    <div className="fd__empty">
      <p className="serif">Nothing lights up at {inr(budget)} with these filters yet.</p>
      <button type="button" className="btn is-line is-sm" onClick={() => openArjun(`My budget is ${inr(budget)}. What are my options?`)}>
        <Btn>Ask Arjun for options</Btn>
      </button>
    </div>
  );
}

function HomeCard({ h, onLead }: { h: Home; onLead: () => void }) {
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const loan = h.price * (1 - down / 100);
  const emi = emiOf(loan, rate, years);
  const total = emi * years * 12;
  const share = loan / total;
  return (
    <div className="hc" key={h.id}>
      <div className="hc__img arch">
        <img src={h.p.image} alt={h.p.name} />
      </div>
      <div className="hc__info">
        <small>
          {h.p.area} · {h.p.status === "Ongoing" ? "Rising now" : "Ready to move in"}
        </small>
        <h3>
          {h.p.short} <em>{h.u.type}</em>
        </h3>
        <dl>
          <div>
            <dt>Floor</dt>
            <dd>{h.floor === 0 ? "G" : h.floor + 1}</dd>
          </div>
          <div>
            <dt>Area</dt>
            <dd>{h.u.sqft.toLocaleString("en-IN")} sqft</dd>
          </div>
          <div>
            <dt>Indicative</dt>
            <dd>{inr(h.price)}</dd>
          </div>
        </dl>
        <div className="hc__btns">
          <button type="button" className="btn is-laterite is-sm" onClick={onLead}>
            <Btn>Hold this home</Btn>
          </button>
          <Link to={`/projects/${h.p.slug}`} className="ln">
            See {h.p.short} →
          </Link>
        </div>
      </div>
      <div className="hc__emi" id="emi">
        <Tank principal={share} />
        <div className="hc__emi-v">
          <small>Monthly EMI</small>
          <b className="serif">₹{Math.round(emi).toLocaleString("en-IN")}</b>
          <span>
            <i className="p" /> Principal {inr(loan)} <i className="i" /> Interest {inr(total - loan)}
          </span>
        </div>
        <div className="hc__sl">
          <label>
            Down payment <b>{down}%</b>
            <input className="rng" type="range" min={10} max={60} step={5} value={down} onChange={(e) => setDown(+e.target.value)} />
          </label>
          <label>
            Interest <b>{rate.toFixed(1)}%</b>
            <input className="rng" type="range" min={7} max={12} step={0.1} value={rate} onChange={(e) => setRate(+e.target.value)} />
          </label>
          <label>
            Tenure <b>{years} yrs</b>
            <input className="rng" type="range" min={5} max={30} step={1} value={years} onChange={(e) => setYears(+e.target.value)} />
          </label>
        </div>
      </div>
    </div>
  );
}

/** An arch-shaped vessel of liquid: principal at the bottom (sea), interest above (laterite). */
export function Tank({ principal }: { principal: number }) {
  const a = useRef<SVGPathElement>(null);
  const b = useRef<SVGPathElement>(null);
  const box = useRef<SVGSVGElement>(null);
  const level = useRef({ p: principal, cur: principal });
  level.current.p = principal;
  useEffect(() => {
    return onFrame((t, dt) => {
      const L = level.current;
      L.cur += (L.p - L.cur) * Math.min(1, dt * 4);
      const wave = (y: number, amp: number, ph: number) => {
        let d = `M0 ${y}`;
        for (let x = 0; x <= 120; x += 6) d += ` L${x} ${y + Math.sin(x / 14 + t * 2.4 + ph) * amp}`;
        return d + " L120 180 L0 180 Z";
      };
      const top = 26;
      const yP = 180 - (180 - top) * L.cur;
      a.current?.setAttribute("d", wave(top + 4, 2.4, 0));
      b.current?.setAttribute("d", wave(yP, 3.2, 1.7));
    });
  }, []);
  return (
    <svg ref={box} viewBox="0 0 120 180" className="tank" aria-hidden>
      <defs>
        <clipPath id="tank-c">
          <path d="M4 180 V64 A56 56 0 0 1 116 64 V180 Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#tank-c)">
        <rect width="120" height="180" className="tank__bg" />
        <path ref={a} className="tank__i" />
        <path ref={b} className="tank__p" />
      </g>
      <path d="M4 180 V64 A56 56 0 0 1 116 64 V180" className="tank__rim" />
    </svg>
  );
}
