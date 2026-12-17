import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { programmeBySlug, formatsFor } from "../content/programmes";
import { divisionBySlug } from "../content/divisions";
import { FEES } from "../content/admissions";
import { DISCLOSURE } from "../content/institution";
import { Price, SLink } from "../components/primitives";
import { FAQ } from "../components/Interactive";
import { AdmissionsEnquiryForm } from "../components/Forms";
import { PageFeedback } from "../components/Engage";
import { useSeen } from "../components/about/AboutParts";
import { photo } from "../components/academics/AcadParts";

/**
 * Programme · Frontier Launchpad · Business, Economics & Financial Technology.
 * For PU learners from any stream. Built as a market street: a UPI phone, a
 * lemonade-stand market and a money-over-time lab. Prefix .p14-.
 */
const SLUG = "launchpad-business-economics-financial-technology";
const pad = (n: number) => String(n).padStart(2, "0");
const inr = (n: number) => {
  const s = String(Math.round(Math.abs(n)));
  const head = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${n < 0 ? "−" : ""}₹${head ? `${head},${s.slice(-3)}` : s}`;
};
function useReady(ms = 80) {
  const [r, setR] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setR(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return r;
}

/* ───────── Hero: a UPI phone, a price ticker and coins in flight ───────── */
const TICK = [
  ["NIFTY", "+0.8%"],
  ["GOLD", "+0.3%"],
  ["REPO", "6.50%"],
  ["CPI", "4.9%"],
  ["UPI/day", "50 Cr+"],
  ["USD/INR", "83.2"],
];
function Phone() {
  const [paid, setPaid] = useState(false);
  useEffect(() => {
    const t = window.setInterval(() => setPaid((x) => !x), 2600);
    return () => window.clearInterval(t);
  }, []);
  return (
    <div className="p14-ph" aria-hidden>
      <div className="p14-ph__body">
        <span className="p14-ph__notch" />
        <small>Pay · Lemon Lab Stall</small>
        <b className="p14-ph__amt">₹40</b>
        <span className={`p14-ph__btn${paid ? " is-paid" : ""}`}>
          {paid ? "✓ Paid" : "Swipe to pay"}
        </span>
        <ul>
          <li>
            <span>Sales today</span>
            <b>₹3,240</b>
          </li>
          <li>
            <span>Cost per cup</span>
            <b>₹12</b>
          </li>
          <li>
            <span>Margin</span>
            <b className="up">70%</b>
          </li>
        </ul>
      </div>
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className={`p14-coin c${i}`}>
          ₹
        </span>
      ))}
      <span className="p14-stk s0">supply ↘ demand ↗</span>
      <span className="p14-stk s1">UPI</span>
    </div>
  );
}
function Hero() {
  const ready = useReady();
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  return (
    <section className={`p14-hero${ready ? " is-ready" : ""}`} aria-labelledby="p14-h">
      <div className="p14-tape" aria-hidden>
        <div>
          {[...TICK, ...TICK, ...TICK].map(([k, v], i) => (
            <span key={i}>
              <b>{k}</b> {v}
            </span>
          ))}
        </div>
      </div>
      <div className="sc-container p14-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <SLink href="/school/academics/frontier-launchpad">{d.shortName}</SLink>
            <span>/</span>
            <span aria-current="page">Programme {p.n}</span>
          </nav>
          <span className="p14-tag">Frontier Launchpad · Class 11–12 & PU · any stream</span>
          <h1 id="p14-h" className="p14-hero__title">
            <span className="ln">
              <span>Understand how</span>
            </span>
            <span className="ln">
              <span>money moves,</span>
            </span>
            <span className="ln">
              <em>then build what moves it.</em>
            </span>
          </h1>
          <p className="p14-hero__name">{p.title}</p>
          <p className="p14-hero__lead">{p.short}</p>
          <div className="p14-hero__btns">
            <SLink href="#apply" className="sc-btn sc-btn--primary">
              Apply now <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#market" className="sc-btn sc-btn--ghost">
              Run the market <ArrowRight aria-hidden />
            </SLink>
          </div>
          <dl className="p14-hero__stats">
            <div>
              <dd>{pad(p.modules.length)}</dd>
              <dt>modules</dt>
            </div>
            <div>
              <dd>4·12</dd>
              <dt>months</dt>
            </div>
            <div>
              <dd>₹4,999</dd>
              <dt>founding fee</dt>
            </div>
          </dl>
        </div>
        <Phone />
      </div>
    </section>
  );
}

/* ───────── Curriculum: a wallet of module cards ───────── */
function Wallet() {
  const p = programmeBySlug(SLUG)!;
  const [a, setA] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const m = p.modules[a];
  return (
    <div ref={ref} className={`p14-wal${seen ? " is-in" : ""}`}>
      <div className="p14-wal__cards" role="tablist" aria-label="Modules">
        {p.modules.map((x, i) => (
          <button
            key={x.title}
            type="button"
            role="tab"
            aria-selected={i === a}
            className={`p14-card c${i}${i === a ? " is-on" : ""}`}
            style={{ ["--i" as string]: i }}
            onClick={() => setA(i)}
            onMouseEnter={() => setA(i)}
          >
            <span className="p14-card__chip" aria-hidden />
            <small>Module {pad(i + 1)}</small>
            <b>{x.title}</b>
            <span className="p14-card__no" aria-hidden>
              •••• {String(1000 + i * 1111).slice(-4)}
            </span>
          </button>
        ))}
      </div>
      <article className="p14-wal__panel" key={m.title} role="tabpanel" aria-live="polite">
        <span className="p14-k">Module {pad(a + 1)}</span>
        <h3>{m.title}</h3>
        <p className="p14-wal__out">{m.outcome}.</p>
        <ul>
          {m.topics.map((t, i) => (
            <li key={t} style={{ ["--i" as string]: i }}>
              <span>{pad(i + 1)}</span>
              {t}
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}

/* ───────── Market lab: set a price, watch demand, revenue and profit ───────── */
function Market() {
  const [price, setPrice] = useState(30);
  const [rent, setRent] = useState(600);
  const unit = 12;
  const demand = (pr: number) => Math.max(0, Math.round(220 - 5 * pr));
  const q = demand(price);
  const revenue = q * price;
  const profit = revenue - q * unit - rent;
  // best price over the range, computed live
  let best = 13;
  for (let pr = 13; pr <= 44; pr++)
    if (demand(pr) * (pr - unit) > demand(best) * (best - unit)) best = pr;
  const X = (pr: number) => Math.round(((pr - 10) / 34) * 300);
  const Y = (v: number) => Math.round(150 - (v / 220) * 140);
  const curve = Array.from({ length: 35 }, (_, i) => `${X(10 + i)},${Y(demand(10 + i))}`).join(" ");
  return (
    <div className="p14-mk">
      <div className="p14-mk__ctl">
        <span className="p14-k">You run the stall</span>
        <label>
          <span>
            Price per cup <b>{inr(price)}</b>
          </span>
          <input
            type="range"
            min={10}
            max={44}
            value={price}
            onChange={(e) => setPrice(+e.target.value)}
          />
        </label>
        <label>
          <span>
            Stall rent per day <b>{inr(rent)}</b>
          </span>
          <input
            type="range"
            min={0}
            max={1500}
            step={100}
            value={rent}
            onChange={(e) => setRent(+e.target.value)}
          />
        </label>
        <div className="p14-mk__kpis">
          <div>
            <small>Cups sold</small>
            <b>{q}</b>
          </div>
          <div>
            <small>Revenue</small>
            <b>{inr(revenue)}</b>
          </div>
          <div className={profit >= 0 ? "is-up" : "is-down"}>
            <small>Profit</small>
            <b>{inr(profit)}</b>
          </div>
        </div>
        <p className="p14-mk__tip" key={price === best ? "b" : price > best ? "h" : "l"}>
          {price === best
            ? "That’s the profit-maximising price. Raise it and you lose more cups than you gain in margin."
            : price > best
              ? `Too high: customers walk away. Try nearer ${inr(best)}.`
              : `Too low: you sell lots but earn little on each. Try nearer ${inr(best)}.`}
        </p>
      </div>
      <div className="p14-mk__chart">
        <header>
          <b>Demand curve</b>
          <span>cups vs price</span>
        </header>
        <svg viewBox="-10 -6 320 170" role="img" aria-label={`At ${inr(price)} you sell ${q} cups`}>
          <line x1="0" y1="150" x2="300" y2="150" className="ax" />
          <line x1="0" y1="0" x2="0" y2="150" className="ax" />
          <polyline points={curve} className="cv" />
          <line x1={X(best)} x2={X(best)} y1="0" y2="150" className="best" />
          <rect x="0" y={Y(q)} width={X(price)} height={150 - Y(q)} className="area" />
          <circle cx={X(price)} cy={Y(q)} r="7" className="dot" />
        </svg>
        <p>Shaded box = revenue (price × cups). Dashed line = best price.</p>
      </div>
    </div>
  );
}

/* ───────── Money over time: monthly saving vs inflation ───────── */
function MoneyTime() {
  const [sip, setSip] = useState(2000);
  const [yrs, setYrs] = useState(10);
  const [rate, setRate] = useState(11);
  const infl = 6;
  const pts = Array.from({ length: yrs + 1 }, (_, y) => {
    const n = y * 12;
    const r = rate / 1200;
    const fv = n ? sip * ((Math.pow(1 + r, n) - 1) / r) * (1 + r) : 0;
    const paid = sip * n;
    const kept = n ? sip * n : 0; // cash in a drawer
    const real = fv / Math.pow(1 + infl / 100, y);
    return { y, fv, paid, kept, real };
  });
  const last = pts[pts.length - 1];
  const max = Math.max(1, last.fv);
  return (
    <div className="p14-mt">
      <div className="p14-mt__ctl">
        {(
          [
            ["Save every month", sip, setSip, 500, 10000, 500, inr(sip)],
            ["For how many years", yrs, setYrs, 1, 25, 1, `${yrs} yrs`],
            ["Yearly return", rate, setRate, 4, 14, 1, `${rate}%`],
          ] as const
        ).map(([k, v, f, mn, mx, st, lab]) => (
          <label key={k}>
            <span>
              {k} <b>{lab}</b>
            </span>
            <input
              type="range"
              min={mn}
              max={mx}
              step={st}
              value={v}
              onChange={(e) => f(+e.target.value)}
            />
          </label>
        ))}
      </div>
      <div className="p14-mt__bars" aria-hidden>
        {pts.slice(1).map((p) => (
          <span
            key={p.y}
            style={{
              ["--h" as string]: `${(p.fv / max) * 100}%`,
              ["--p" as string]: `${(p.paid / max) * 100}%`,
            }}
          >
            <i className="fv" />
            <i className="pd" />
          </span>
        ))}
      </div>
      <dl className="p14-mt__out">
        <div>
          <dt>You put in</dt>
          <dd>{inr(last.paid)}</dd>
        </div>
        <div className="is-hi">
          <dt>It grows to</dt>
          <dd>{inr(last.fv)}</dd>
        </div>
        <div>
          <dt>Worth in today’s money ({infl}% inflation)</dt>
          <dd>{inr(last.real)}</dd>
        </div>
      </dl>
      <p className="p14-fine">
        A simple compounding model for learning, not financial advice. Real returns go up and down.
      </p>
    </div>
  );
}

/* ───────── Capstone, outcomes, formats, next ───────── */
function Capstone() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const slides = ["Problem", "Customer", "Product", "Money", "Ask"];
  return (
    <div ref={ref} className={`p14-cap${seen ? " is-in" : ""}`}>
      <div>
        <span className="p14-k is-light">Capstone</span>
        <h2 className="p14-h2 is-light">
          A plan that <em>holds up to questions.</em>
        </h2>
        <p className="p14-cap__body">{p.capstone.body}</p>
        <ol className="p14-cap__proj">
          {p.projects.map((x, i) => (
            <li key={x} style={{ ["--i" as string]: i }}>
              <span>{pad(i + 1)}</span>
              {x}
            </li>
          ))}
        </ol>
      </div>
      <div className="p14-deck" aria-hidden>
        {slides.map((s, i) => (
          <div key={s} className={`p14-slide s${i}`} style={{ ["--i" as string]: i }}>
            <small>{pad(i + 1)}</small>
            <b>{s}</b>
            <i />
            <i className="s" />
          </div>
        ))}
      </div>
    </div>
  );
}
const NEXT = [
  "up-business-technology-management",
  "up-data-science-business-analytics",
  "launchpad-artificial-intelligence-data-science",
];
export function BusinessEconFintechPage() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const faqs = [
    { q: "Who is this programme for?", a: p.whoShouldApply },
    { q: "What do I need before I start?", a: p.prerequisites },
    { q: "How is it delivered?", a: d.delivery },
    { q: "What does it cost?", a: FEES.text },
    ...d.faqs,
  ];
  const [sref, sseen] = useSeen<HTMLDivElement>();
  return (
    <div className="ab p14 sc-noar">
      <Hero />

      <section className="p14-sec is-paper" id="overview">
        <div className="sc-container p14-ov">
          <div>
            <span className="p14-k">Overview</span>
            <h2 className="p14-h2">
              Every chai, ticket and app <em>runs on economics.</em>
            </h2>
            {p.overview.map((o) => (
              <p key={o} className="p14-ov__p">
                {o}
              </p>
            ))}
            <p className="p14-ov__why">{p.whyNow}</p>
          </div>
          <ul className="p14-areas">
            {p.areas.map((x, i) => (
              <li key={x} style={{ ["--i" as string]: i }}>
                <span>{pad(i + 1)}</span>
                {x}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="p14-sec is-ink" id="curriculum">
        <div className="sc-container">
          <div className="p14-head">
            <div>
              <span className="p14-k is-light">Curriculum</span>
              <h2 className="p14-h2 is-light">
                Five cards <em>in your wallet.</em>
              </h2>
            </div>
            <p className="is-light">Pick a card to open the module.</p>
          </div>
          <Wallet />
        </div>
      </section>

      <section className="p14-sec is-mint" id="market">
        <div className="sc-container">
          <div className="p14-head">
            <div>
              <span className="p14-k">Try it · {p.signature[0].title}</span>
              <h2 className="p14-h2">
                Set the price. <em>The market answers.</em>
              </h2>
            </div>
            <p>{p.signature[0].body} Move the price and rent; the numbers update live.</p>
          </div>
          <Market />
        </div>
      </section>

      <section className="p14-sec is-sun" id="money">
        <div className="sc-container">
          <div className="p14-head">
            <div>
              <span className="p14-k">Try it · {p.modules[1].title}</span>
              <h2 className="p14-h2">
                Time is the <em>strongest force in finance.</em>
              </h2>
            </div>
            <p>Save a little every month and watch compounding race inflation.</p>
          </div>
          <MoneyTime />
        </div>
      </section>

      <section className="p14-sec is-paper" id="experiences">
        <div className="sc-container">
          <div className="p14-head">
            <div>
              <span className="p14-k">Signature experiences</span>
              <h2 className="p14-h2">
                Simulate it, sell it, <em>pitch it.</em>
              </h2>
            </div>
            <p>{d.appliedLearning}</p>
          </div>
          <div ref={sref} className={`p14-sig${sseen ? " is-in" : ""}`}>
            {p.signature.map((s, i) => (
              <article key={s.title} className={`c${i}`} style={{ ["--i" as string]: i }}>
                <span>{pad(i + 1)}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <div className="p14-tools">
            <span className="p14-k">Tools you’ll use</span>
            <ul>
              {p.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="p14-sec is-ink" id="capstone">
        <div className="sc-container">
          <Capstone />
        </div>
      </section>

      <section className="p14-sec is-paper" id="outcomes">
        <div className="sc-container">
          <div className="p14-head">
            <div>
              <span className="p14-k">Outcomes</span>
              <h2 className="p14-h2">
                What you leave <em>able to do.</em>
              </h2>
            </div>
          </div>
          <ul className="p14-out">
            {p.outcomes.map((o, i) => (
              <li key={o} style={{ ["--i" as string]: i }}>
                <span>
                  <Check aria-hidden />
                </span>
                <b>{o}</b>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="p14-sec is-mint" id="formats">
        <div className="sc-container">
          <div className="p14-head">
            <div>
              <span className="p14-k">Formats & fees</span>
              <h2 className="p14-h2">
                Four months, <em>or the full year.</em>
              </h2>
            </div>
            <p>{d.eligibility}</p>
          </div>
          <div className="p14-fmt">
            {formatsFor(p).map((f, i) => (
              <article key={f.id} style={{ ["--i" as string]: i }}>
                <small>Format {pad(i + 1)}</small>
                <h3>{f.name}</h3>
                <b>{f.duration}</b>
                <p>{f.description}</p>
                <Price fee={f.fee} founding={f.founding} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="p14-sec is-ink" id="careers">
        <div className="sc-container">
          <div className="p14-head">
            <div>
              <span className="p14-k is-light">Where it leads</span>
              <h2 className="p14-h2 is-light">
                Degrees and paths <em>it opens.</em>
              </h2>
            </div>
          </div>
          <div className="p14-car">
            {p.careers.map((c, i) => (
              <div key={c} style={{ ["--i" as string]: i }}>
                <span>{pad(i + 1)}</span>
                <b>{c}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="p14-sec is-paper" id="faq">
        <div className="sc-container p14-faq">
          <div>
            <span className="p14-k">Questions</span>
            <h2 className="p14-h2">
              Frequently <em>asked.</em>
            </h2>
            <p className="p14-disc">{DISCLOSURE.short}</p>
          </div>
          <FAQ items={faqs} />
        </div>
      </section>

      <section className="p14-sec is-ink" id="apply">
        <div className="sc-container p14-apply">
          <div>
            <span className="p14-k is-light">Apply · founding cohort</span>
            <h2 className="p14-h2 is-light">
              Your first business <em>starts here.</em>
            </h2>
            <p className="p14-apply__lead">
              Applications are open for the founding cohort starting 1 January 2027: ₹4,999 for 4
              months or ₹14,999 for 12 months.
            </p>
          </div>
          <div className="p14-form">
            <AdmissionsEnquiryForm programme={p.slug} />
          </div>
        </div>
      </section>

      <section className="p14-sec is-paper" id="next">
        <div className="sc-container">
          <div className="p14-head">
            <div>
              <span className="p14-k">Keep exploring</span>
              <h2 className="p14-h2">
                Related <em>programmes.</em>
              </h2>
            </div>
          </div>
          <div className="p14-next">
            {NEXT.map((s) => {
              const r = programmeBySlug(s)!;
              return (
                <SLink key={s} href={`/school/programmes/${s}`} className="p14-nx">
                  <img src={photo(r)} alt="" loading="lazy" />
                  <b>{r.title}</b>
                  <ArrowUpRight aria-hidden />
                </SLink>
              );
            })}
          </div>
          <div className="p14-fb">
            <PageFeedback id={`programme:${p.slug}`} />
          </div>
        </div>
      </section>
    </div>
  );
}
