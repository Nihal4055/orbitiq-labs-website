import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { allOpen, type Flat } from "../data/insights";
import { inr } from "../data/projects";
import { Btn } from "../motion/kit";
import { LeadForm } from "../ui/LeadForm";
import { onFrame } from "../motion/core";

type FlatEx = Flat & { p: ReturnType<typeof allOpen>[0]["p"] };

const NEEDS = [
  { id: "sea", k: "Sea view", ok: (f: FlatEx) => f.p.near.includes("sea") },
  { id: "ready", k: "Ready now", ok: (f: FlatEx) => f.p.status === "Ready to occupy" },
  { id: "pool", k: "Pool", ok: (f: FlatEx) => f.p.amenities.join(" ").toLowerCase().includes("pool") },
  { id: "private", k: "Own floor", ok: (f: FlatEx) => f.p.kind === "Villament" },
  { id: "school", k: "Near schools", ok: (f: FlatEx) => f.p.near.includes("school") },
] as const;

const emiOf = (loan: number, rate: number, years: number) => {
  const r = rate / 1200;
  const n = years * 12;
  return r ? (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : loan / n;
};

/**
 * KeyBoard: every available home is a brass key on a dark wall. Move the budget slider and
 * the keys you can afford light up. Click a key to see its EMI. Inspired by a hotel key board.
 */
export function KeyBoard({ standalone }: { standalone?: boolean }) {
  const all = useMemo(allOpen, []);
  const [budget, setBudget] = useState(8_500_000);
  const [bhk, setBhk] = useState<number | null>(null);
  const [business, setBusiness] = useState(false);
  const [needs, setNeeds] = useState<string[]>([]);
  const [sel, setSel] = useState<FlatEx | null>(null);
  const [hover, setHover] = useState<FlatEx | null>(null);
  const [lead, setLead] = useState(false);

  const fits = (f: FlatEx) =>
    f.price <= budget &&
    (business ? f.u.bhk === 0 : f.u.bhk !== 0) &&
    (bhk === null || business || f.u.bhk === bhk || (bhk === 4 && f.u.bhk >= 4)) &&
    needs.every((n) => NEEDS.find((x) => x.id === n)!.ok(f));

  const lit = all.filter(fits);
  const best = useMemo(() => [...lit].sort((a, b) => b.price - a.price)[0] ?? null, [lit]);
  const shown = sel && fits(sel) ? sel : best;

  return (
    <div className={`kb${standalone ? " is-page" : ""}`}>
      <div className="kb__top">
        <div className="kb__budget">
          <span className="tag">
            <i>¶</i> Your budget
          </span>
          <b className="kb__amt">{inr(budget)}</b>
          <input className="rng" type="range" min={3_000_000} max={110_000_000} step={250_000} value={budget} onChange={(e) => setBudget(+e.target.value)} aria-label="Budget" />
          <div className="kb__ticks" aria-hidden>
            <span>₹30 L</span>
            <span>₹1 Cr</span>
            <span>₹11 Cr</span>
          </div>
        </div>
        <div className="kb__filters">
          <div className="kb__seg" role="radiogroup" aria-label="Type">
            <button type="button" role="radio" aria-checked={!business} onClick={() => setBusiness(false)}>
              A home
            </button>
            <button type="button" role="radio" aria-checked={business} onClick={() => setBusiness(true)}>
              Shop or office
            </button>
          </div>
          {!business ? (
            <div className="kb__seg" role="radiogroup" aria-label="Bedrooms">
              {[null, 1, 2, 3, 4].map((n) => (
                <button key={String(n)} type="button" role="radio" aria-checked={bhk === n} onClick={() => setBhk(n)}>
                  {n === null ? "Any" : n === 4 ? "4+" : n} {n ? "BHK" : ""}
                </button>
              ))}
            </div>
          ) : null}
          <div className="kb__needs">
            {NEEDS.map((n) => (
              <button key={n.id} type="button" aria-pressed={needs.includes(n.id)} onClick={() => setNeeds((xs) => (xs.includes(n.id) ? xs.filter((y) => y !== n.id) : [...xs, n.id]))}>
                {n.k}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="kb__board">
        <p className="kb__count" aria-live="polite">
          <b className="serif">{lit.length}</b> {lit.length === 1 ? "key lights up" : "keys light up"} for you
        </p>
        <div className="kb__wall">
          {all.map((f) => {
            const on = fits(f);
            return (
              <button
                key={f.id}
                type="button"
                className={`kb__key${on ? " is-on" : ""}${shown?.id === f.id ? " is-sel" : ""}`}
                onClick={() => on && setSel(f)}
                onMouseEnter={() => setHover(f)}
                onMouseLeave={() => setHover(null)}
                aria-label={`${f.p.short} ${f.id} ${f.u.type} ${inr(f.price)}`}
              >
                <small>{f.id}</small>
              </button>
            );
          })}
        </div>
        {hover && fits(hover) ? (
          <div className="kb__tip" role="status">
            <small>
              {hover.p.short} · {hover.id}
            </small>
            <b>{hover.u.type}</b>
            <span>
              {hover.u.sqft.toLocaleString("en-IN")} sqft · {inr(hover.price)}
            </span>
          </div>
        ) : null}
      </div>

      <div className="kb__home">
        {shown ? <HomeCard h={shown} onLead={() => setLead(true)} /> : <Empty budget={budget} />}
        {lead && shown ? (
          <div className="modal" role="dialog" aria-modal="true" onClick={() => setLead(false)}>
            <div className="modal__in" onClick={(e) => e.stopPropagation()}>
              <span className="tag">
                <i>✦</i> Hold this home
              </span>
              <h3>
                {shown.p.short}, {shown.u.type}, {shown.id}
              </h3>
              <p>Leave a number and the team will confirm it's available and fix your visit.</p>
              <LeadForm kind="Home hold request" project={shown.p.name} extra={{ home: `${shown.u.type}, ${shown.id}`, price: inr(shown.price), budget: inr(budget) }} cta="Hold it for me" />
            </div>
          </div>
        ) : null}
      </div>
      <p className="kb__fine">Indicative prices. Live availability and the final price are confirmed by the sales team.</p>
    </div>
  );
}

function Empty({ budget }: { budget: number }) {
  return (
    <div className="fd__empty">
      <p className="serif">Nothing lights up at {inr(budget)} with these filters yet.</p>
    </div>
  );
}

function HomeCard({ h, onLead }: { h: FlatEx; onLead: () => void }) {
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
            <dt>Flat</dt>
            <dd>{h.id}</dd>
          </div>
          <div>
            <dt>Facing</dt>
            <dd>{h.facing}</dd>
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
