import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Layers3,
  Lightbulb,
  Rocket,
  Users,
  Wrench,
} from "lucide-react";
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
 * Programme 07 · Undergraduate & Professional School · Business & Technology Management.
 * For students, managers and founders from any discipline. Built as a strategy studio.
 * Prefix .p07-. Illustrative copy: CONTENT_REVIEW.md §28.7.
 */
const SLUG = "up-business-technology-management";
const pad = (n: number) => String(n).padStart(2, "0");
const inr = (n: number) => {
  const s = String(Math.round(Math.abs(n)));
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return (n < 0 ? "−" : "") + "₹" + (rest ? rest + "," + last3 : last3);
};

function useReady(ms = 80) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return ready;
}

/* ───────── Hero: a business-model canvas filling with sticky notes ───────── */
const CANVAS = [
  { k: "Customer", n: "Clinic owners in tier-2 cities", c: "y" },
  { k: "Problem", n: "Missed appointments cost a day a week", c: "p" },
  { k: "Solution", n: "WhatsApp reminders + one-tap reschedule", c: "g" },
  { k: "Channel", n: "Pharmacy distributor network", c: "b" },
  { k: "Revenue", n: "₹1,499 / clinic / month", c: "y" },
  { k: "Metric", n: "No-show rate, monthly", c: "p" },
];
function Hero() {
  const ready = useReady();
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  return (
    <section className={`p07-hero${ready ? " is-ready" : ""}`} aria-labelledby="p07-h">
      <div className="sc-container p07-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <SLink href="/school/academics/undergraduate-professional">{d.shortName}</SLink>
            <span>/</span>
            <span aria-current="page">Programme {p.n}</span>
          </nav>
          <span className="p07-eyebrow">For any discipline · students, managers, founders</span>
          <h1 id="p07-h" className="p07-hero__title">
            <span className="ln">
              <span>Business &</span>
            </span>
            <span className="ln">
              <em>Technology Management.</em>
            </span>
          </h1>
          <p className="p07-hero__tagline">{p.tagline}</p>
          <p className="p07-hero__lead">{p.short}</p>
          <div className="p07-hero__btns">
            <SLink href="#apply" className="sc-btn sc-btn--primary">
              Apply now <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#canvas" className="sc-btn sc-btn--ghost">
              Open the strategy canvas <ArrowRight aria-hidden />
            </SLink>
          </div>
        </div>
        <div className="p07-cv" aria-hidden>
          <div className="p07-cv__board">
            <span className="p07-cv__title">Venture canvas · v3</span>
            {CANVAS.map((c, i) => (
              <div key={c.k} className="p07-cv__cell" style={{ ["--i" as string]: i }}>
                <small>{c.k}</small>
                <span className={`p07-note is-${c.c}`}>{c.n}</span>
              </div>
            ))}
          </div>
          <span className="p07-cv__pin">Sample</span>
        </div>
      </div>
    </section>
  );
}

/* ───────── Partner growth desk: run real levers for a partner business ───────── */
const LEVERS = [
  {
    id: "web",
    k: "Rebuild the website",
    d: "Faster pages, clear project pages, enquiry forms",
    st: 1,
    x: 1.45,
  },
  {
    id: "social",
    k: "Run social media",
    d: "Reels, walkthroughs and a weekly calendar",
    st: 0,
    x: 1.6,
  },
  {
    id: "portfolio",
    k: "Refresh the portfolio",
    d: "Completed projects, photos and testimonials",
    st: 2,
    x: 1.3,
  },
  {
    id: "crm",
    k: "Automate follow-up",
    d: "Every enquiry answered within five minutes",
    st: 3,
    x: 1.5,
  },
] as const;
const STAGES = ["Reach", "Website visits", "Enquiries", "Site visits", "Bookings"];
const BASE = [40000, 2400, 96, 24, 3];
function GrowthDesk() {
  const [on, setOn] = useState<string[]>(["web"]);
  const [ads, setAds] = useState(40);
  const [ref, seen] = useSeen<HTMLDivElement>();
  // Each lever lifts the conversion into one stage; ad budget lifts reach.
  const rates = BASE.slice(1).map((v, i) => v / BASE[i]);
  const reach = Math.round(BASE[0] * (0.6 + ads / 100));
  const vals = [reach];
  rates.forEach((r, i) => {
    const lift = LEVERS.filter((l) => on.includes(l.id) && l.st === i).reduce((m, l) => m * l.x, 1);
    vals.push(vals[i] * r * lift);
  });
  const bookings = vals[4];
  const before = BASE[0] * rates.reduce((m, r) => m * r, 1);
  const ticket = 6500000;
  const spend = ads * 2500;
  const max = vals[0];
  return (
    <div ref={ref} className={`p07-gd${seen ? " is-in" : ""}`}>
      <div className="p07-gd__brief">
        <span className="p07-gd__stk">Example partner brief</span>
        <small>Real estate & construction</small>
        <h3>Bhandare Builders</h3>
        <p>
          Sell out a new residential project faster. The business has a strong reputation offline
          and almost no presence online.
        </p>
        <span className="p07-k">Switch on your squad’s levers</span>
        <div className="p07-gd__levers">
          {LEVERS.map((l) => {
            const v = on.includes(l.id);
            return (
              <button
                key={l.id}
                type="button"
                role="switch"
                aria-checked={v}
                className={v ? "is-on" : undefined}
                onClick={() => setOn((xs) => (v ? xs.filter((x) => x !== l.id) : [...xs, l.id]))}
              >
                <span className="sw" aria-hidden>
                  <i />
                </span>
                <span>
                  <b>{l.k}</b>
                  <small>{l.d}</small>
                </span>
              </button>
            );
          })}
        </div>
        <label className="p07-gd__ads">
          <span>
            Monthly ad budget <b>{inr(spend)}</b>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={10}
            value={ads}
            onChange={(e) => setAds(Number(e.target.value))}
          />
        </label>
      </div>
      <div className="p07-gd__board" aria-live="polite">
        <header>
          <b>Growth board · month 4</b>
          <span>sample numbers</span>
        </header>
        <ol className="p07-gd__funnel">
          {STAGES.map((s, i) => (
            <li key={s} style={{ ["--i" as string]: i }}>
              <span>{s}</span>
              <i
                style={{
                  width: `${Math.max(6, Math.round((Math.log10(vals[i] + 1) / Math.log10(max + 1)) * 100))}%`,
                }}
              />
              <b>{Math.round(vals[i]).toLocaleString("en-IN")}</b>
            </li>
          ))}
        </ol>
        <div className="p07-gd__kpis">
          <div>
            <small>Bookings a month</small>
            <b>{bookings.toFixed(1)}</b>
            <em>
              {bookings >= before ? "▲" : "▼"} from {before.toFixed(1)}
            </em>
          </div>
          <div>
            <small>Sales value a month</small>
            <b>{inr((bookings * ticket) / 100000)} L</b>
            <em>at {inr(ticket / 100000)} L a home</em>
          </div>
          <div>
            <small>Ad cost per booking</small>
            <b>{bookings > 0 ? inr(spend / bookings) : "—"}</b>
            <em>lower is better</em>
          </div>
        </div>
        <p className="p07-fine is-light">
          A simplified funnel with sample numbers. On the programme, the partner’s own data replaces
          them, and your squad reports to the partner every week.
        </p>
      </div>
    </div>
  );
}
/* ───────── The partner year: what a squad ships, month by month ───────── */
const YEAR = [
  {
    m: 1,
    k: "Brief & audit",
    d: "Meet the partner, map the business, audit its website, brand and numbers.",
  },
  {
    m: 2,
    k: "Strategy",
    d: "Positioning, a growth plan and the metrics the partner will judge you on.",
  },
  { m: 3, k: "Build", d: "Website, portfolio, content calendar and first campaigns go live." },
  {
    m: 4,
    k: "Launch review",
    d: "First results presented to the partner. The 4-month format ends here.",
  },
  { m: 6, k: "Scale", d: "Double down on what works: ads, partnerships, sales follow-up." },
  { m: 8, k: "New product", d: "Test a new offer or market with the partner’s team." },
  { m: 10, k: "Systems", d: "Dashboards, automation and a playbook the partner keeps." },
  {
    m: 12,
    k: "Board review",
    d: "A year of results, a case study for your portfolio, and a reference.",
  },
];
function PartnerYear() {
  const [m, setM] = useState(4);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const cur = [...YEAR].reverse().find((y) => y.m <= m)!;
  return (
    <div ref={ref} className={`p07-yr${seen ? " is-in" : ""}`}>
      <div className="p07-yr__track">
        <span className="p07-yr__fill" style={{ width: `${((m - 1) / 11) * 100}%` }} />
        <span className="p07-yr__cut" style={{ left: `${(3 / 11) * 100}%` }}>
          4-month format
        </span>
        <span className="p07-yr__cut is-end" style={{ left: "100%" }}>
          12-month format
        </span>
        {YEAR.map((y) => (
          <button
            key={y.m}
            type="button"
            className={`p07-yr__dot${y.m <= m ? " is-done" : ""}${y === cur ? " is-on" : ""}`}
            style={{ left: `${((y.m - 1) / 11) * 100}%` }}
            onClick={() => setM(y.m)}
            aria-label={`Month ${y.m}: ${y.k}`}
          >
            M{y.m}
          </button>
        ))}
      </div>
      <input
        className="p07-yr__range"
        type="range"
        min={1}
        max={12}
        value={m}
        onChange={(e) => setM(Number(e.target.value))}
        aria-label="Month"
      />
      <article className="p07-yr__card" key={cur.k}>
        <small>Month {cur.m}</small>
        <h3>{cur.k}</h3>
        <p>{cur.d}</p>
        <ul>
          {YEAR.filter((y) => y.m <= m).map((y) => (
            <li key={y.k}>{y.k}</li>
          ))}
        </ul>
      </article>
    </div>
  );
}
/* ───────── Overview: two languages, one leader ───────── */
function Bilingual() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const pairs = [
    ["Market share", "Release cadence"],
    ["Unit economics", "Build vs buy"],
    ["Customer churn", "Technical debt"],
    ["Business case", "System architecture"],
  ];
  return (
    <section className="p07-sec is-sand" id="overview">
      <div ref={ref} className={`sc-container p07-bi${seen ? " is-in" : ""}`}>
        <div>
          <span className="p07-k">Overview</span>
          <h2 className="p07-h2">
            Fluent in the boardroom <em>and the build.</em>
          </h2>
          {p.overview.map((o) => (
            <p key={o} className="p07-bi__p">
              {o}
            </p>
          ))}
          <p className="p07-bi__why">{p.whyNow}</p>
        </div>
        <div className="p07-bi__pairs">
          <div className="p07-bi__head">
            <b>Business</b>
            <i />
            <b>Technology</b>
          </div>
          {pairs.map(([a, b], i) => (
            <div key={a} className="p07-bi__row" style={{ ["--i" as string]: i }}>
              <span>{a}</span>
              <i aria-hidden />
              <span>{b}</span>
            </div>
          ))}
          <div className="p07-bi__who" id="who">
            <small>Who it is for</small>
            <p>{p.whoShouldApply}</p>
            <small>Prerequisites</small>
            <p>{p.prerequisites}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Curriculum as a strategy canvas ───────── */
const BLOCK_ICON = [Compass, Users, Wrench, Layers3, Lightbulb];
const AREA = ["Strategy", "Customers", "Engineering", "Organisation", "Ventures"];
function StrategyCanvas() {
  const p = programmeBySlug(SLUG)!;
  const [active, setActive] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const m = p.modules[active];
  return (
    <div ref={ref} className={`p07-sc${seen ? " is-in" : ""}`}>
      <div className="p07-sc__grid" role="tablist" aria-label="Modules">
        {p.modules.map((x, i) => {
          const I = BLOCK_ICON[i];
          return (
            <button
              key={x.title}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`p07-blk b${i}${i === active ? " is-on" : ""}`}
              style={{ ["--i" as string]: i }}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
            >
              <span className="p07-blk__top">
                <I aria-hidden />
                <small>{AREA[i]}</small>
              </span>
              <b>{x.title}</b>
              <span className="p07-blk__notes" aria-hidden>
                {x.topics.map((t) => (
                  <i key={t}>{t}</i>
                ))}
              </span>
            </button>
          );
        })}
      </div>
      <article className="p07-sc__card" key={m.title} role="tabpanel" aria-live="polite">
        <span className="p07-k is-light">
          Module {pad(active + 1)} · {AREA[active]}
        </span>
        <h3>{m.title}</h3>
        <p className="p07-sc__out">{m.outcome}.</p>
        <ol>
          {m.topics.map((t, i) => (
            <li key={t} style={{ ["--i" as string]: i }}>
              <span>{pad(i + 1)}</span>
              {t}
            </li>
          ))}
        </ol>
      </article>
    </div>
  );
}

/* ───────── Product management: a RICE prioritiser ───────── */
type Feat = { k: string; reach: number; impact: number; conf: number; effort: number };
const FEATS: Feat[] = [
  { k: "WhatsApp reminders", reach: 800, impact: 2, conf: 80, effort: 2 },
  { k: "Online payments", reach: 500, impact: 3, conf: 50, effort: 5 },
  { k: "Doctor dashboard", reach: 300, impact: 1, conf: 90, effort: 3 },
  { k: "Multi-language app", reach: 650, impact: 2, conf: 60, effort: 4 },
];
function Prioritiser() {
  const [f, setF] = useState(FEATS);
  const scored = useMemo(
    () =>
      f
        .map((x) => ({ ...x, s: Math.round((x.reach * x.impact * (x.conf / 100)) / x.effort) }))
        .sort((a, b) => b.s - a.s),
    [f],
  );
  const max = Math.max(...scored.map((x) => x.s), 1);
  const set = (k: string, field: keyof Feat, v: number) =>
    setF((xs) => xs.map((x) => (x.k === k ? { ...x, [field]: v } : x)));
  return (
    <div className="p07-rice">
      <div className="p07-rice__table" role="table" aria-label="Feature scoring">
        <div className="p07-rice__row is-head" role="row">
          <span role="columnheader">Feature</span>
          <span role="columnheader">Reach</span>
          <span role="columnheader">Impact</span>
          <span role="columnheader">Confidence</span>
          <span role="columnheader">Effort</span>
        </div>
        {f.map((x) => (
          <div key={x.k} className="p07-rice__row" role="row">
            <b role="cell">{x.k}</b>
            <label role="cell">
              <input
                type="range"
                min={100}
                max={1000}
                step={50}
                value={x.reach}
                onChange={(e) => set(x.k, "reach", Number(e.target.value))}
                aria-label={`${x.k} reach`}
              />
              <em>{x.reach}</em>
            </label>
            <label role="cell">
              <select
                value={x.impact}
                onChange={(e) => set(x.k, "impact", Number(e.target.value))}
                aria-label={`${x.k} impact`}
              >
                <option value={1}>Low</option>
                <option value={2}>Medium</option>
                <option value={3}>High</option>
              </select>
            </label>
            <label role="cell">
              <input
                type="range"
                min={20}
                max={100}
                step={10}
                value={x.conf}
                onChange={(e) => set(x.k, "conf", Number(e.target.value))}
                aria-label={`${x.k} confidence`}
              />
              <em>{x.conf}%</em>
            </label>
            <label role="cell">
              <input
                type="range"
                min={1}
                max={8}
                step={1}
                value={x.effort}
                onChange={(e) => set(x.k, "effort", Number(e.target.value))}
                aria-label={`${x.k} effort`}
              />
              <em>{x.effort} wk</em>
            </label>
          </div>
        ))}
      </div>
      <div className="p07-rice__rank" aria-live="polite">
        <span className="p07-k">Your roadmap order</span>
        <ol>
          {scored.map((x, i) => (
            <li key={x.k} style={{ ["--w" as string]: `${(x.s / max) * 100}%` }}>
              <span>{i + 1}</span>
              <b>{x.k}</b>
              <i />
              <em>{x.s}</em>
            </li>
          ))}
        </ol>
        <p className="p07-fine">
          RICE score = reach × impact × confidence ÷ effort. A sample product; from Module 02,
          “Prioritisation”.
        </p>
      </div>
    </div>
  );
}

/* ───────── Ventures: unit economics ───────── */
function UnitEconomics() {
  const [price, setPrice] = useState(1499);
  const [margin, setMargin] = useState(70);
  const [churn, setChurn] = useState(4);
  const [cac, setCac] = useState(9000);
  const m = useMemo(() => {
    const gm = (price * margin) / 100;
    const life = 100 / churn;
    const ltv = gm * life;
    const ratio = ltv / cac;
    const payback = cac / gm;
    return { gm, life, ltv, ratio, payback };
  }, [price, margin, churn, cac]);
  const verdict =
    m.ratio >= 3
      ? {
          k: "good",
          t: "Healthy. Each customer returns more than three times what it cost to win.",
        }
      : m.ratio >= 1
        ? {
            k: "warn",
            t: "Thin. You earn back acquisition cost, but slowly. Fix churn or CAC first.",
          }
        : { k: "bad", t: "Losing money on every customer. Growth would make this worse." };
  const sliders = [
    {
      k: "Price per month",
      v: price,
      set: setPrice,
      min: 299,
      max: 4999,
      step: 100,
      f: inr(price),
    },
    { k: "Gross margin", v: margin, set: setMargin, min: 20, max: 90, step: 5, f: `${margin}%` },
    { k: "Monthly churn", v: churn, set: setChurn, min: 1, max: 15, step: 1, f: `${churn}%` },
    {
      k: "Cost to acquire a customer",
      v: cac,
      set: setCac,
      min: 1000,
      max: 40000,
      step: 500,
      f: inr(cac),
    },
  ];
  return (
    <div className="p07-ue">
      <div className="p07-ue__ctl">
        {sliders.map((s) => (
          <label key={s.k}>
            <span>
              {s.k} <b>{s.f}</b>
            </span>
            <input
              type="range"
              min={s.min}
              max={s.max}
              step={s.step}
              value={s.v}
              onChange={(e) => s.set(Number(e.target.value))}
            />
          </label>
        ))}
      </div>
      <div className="p07-ue__out" aria-live="polite">
        <div className="p07-ue__kpis">
          <div>
            <small>Lifetime value</small>
            <b>{inr(m.ltv)}</b>
          </div>
          <div>
            <small>LTV : CAC</small>
            <b className={`is-${verdict.k}`}>{m.ratio.toFixed(1)}×</b>
          </div>
          <div>
            <small>Payback</small>
            <b>{m.payback.toFixed(1)} mo</b>
          </div>
          <div>
            <small>Average lifetime</small>
            <b>{m.life.toFixed(0)} mo</b>
          </div>
        </div>
        <div className="p07-ue__scale" aria-hidden>
          <span className="z1" />
          <span className="z2" />
          <span className="z3" />
          <i style={{ left: `${Math.min(100, (m.ratio / 6) * 100)}%` }} />
          <small style={{ left: "16.6%" }}>1×</small>
          <small style={{ left: "50%" }}>3×</small>
        </div>
        <p className={`p07-ue__verdict is-${verdict.k}`}>{verdict.t}</p>
        <p className="p07-fine">From Module 05, “Unit economics”. Sample inputs.</p>
      </div>
    </div>
  );
}

/* ───────── Signature experiences ───────── */
function Signatures() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p07-sig${seen ? " is-in" : ""}`}>
      {p.signature.map((s, i) => (
        <article key={s.title} style={{ ["--i" as string]: i }}>
          <span className="p07-sig__n">{pad(i + 1)}</span>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
        </article>
      ))}
    </div>
  );
}

/* ───────── Projects on a Now / Next / Later roadmap ───────── */
function Roadmap() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const cols = ["Discover", "Build", "Decide"];
  const detail = [
    "Interview real customers; write what you learned, not what you hoped.",
    "Turn the best insight into something people can click.",
    "A costed plan, the risks, and the ask.",
  ];
  return (
    <div ref={ref} className={`p07-rm${seen ? " is-in" : ""}`}>
      {p.projects.map((pr, i) => (
        <section key={pr} className="p07-rm__col" style={{ ["--i" as string]: i }}>
          <header>
            <small>{["Now", "Next", "Later"][i]}</small>
            <b>{cols[i]}</b>
          </header>
          <article className="p07-rm__card">
            <span>Project {pad(i + 1)}</span>
            <b>{pr}</b>
            <p>{detail[i]}</p>
          </article>
        </section>
      ))}
      <p className="p07-fine">Example projects; briefs vary by cohort.</p>
    </div>
  );
}

/* ───────── Capstone: a pitch deck you can flip through ───────── */
function PitchDeck() {
  const p = programmeBySlug(SLUG)!;
  const [s, setS] = useState(0);
  const slides = [
    { k: "Title", t: p.capstone.title, b: p.capstone.body },
    {
      k: "Problem",
      t: "Whose problem, and how big is it?",
      b: "Evidence from your customer-discovery interviews.",
    },
    {
      k: "Solution",
      t: "What you built, and why it works",
      b: "A working prototype, demoed live.",
    },
    {
      k: "Business case",
      t: "Does the money work?",
      b: "Unit economics, costs and a realistic timeline.",
    },
    {
      k: "The ask",
      t: "What you need to proceed",
      b: "Defended in a boardroom simulation, under questioning.",
    },
  ];
  const cur = slides[s];
  return (
    <div className="p07-deck">
      <div className="p07-deck__txt">
        <span className="p07-k is-light">Capstone</span>
        <h2 className="p07-h2 is-light">
          Pitch it. <em>Defend it.</em>
        </h2>
        <p>{p.signature[1].body}</p>
        <ul>
          {["Validated concept", "Working prototype", "Business case", "Pitch"].map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
      <div className="p07-deck__stage">
        <div className="p07-slides">
          <div className="p07-slide" key={s} aria-live="polite">
            <header>
              <small>{cur.k}</small>
              <span>
                {pad(s + 1)} / {pad(slides.length)}
              </span>
            </header>
            <h3>{cur.t}</h3>
            <p>{cur.b}</p>
            <div className="p07-slide__viz" aria-hidden>
              {[30, 45, 40, 62, 78, 90].map((h, i) => (
                <i key={i} style={{ height: `${s === 3 ? h : 12 + ((i * 17 + s * 11) % 40)}%` }} />
              ))}
            </div>
          </div>
          <span className="p07-slide__back" aria-hidden />
          <span className="p07-slide__back b2" aria-hidden />
        </div>
        <div className="p07-deck__nav">
          <button
            type="button"
            onClick={() => setS((x) => Math.max(0, x - 1))}
            disabled={s === 0}
            aria-label="Previous slide"
          >
            <ArrowLeft aria-hidden />
          </button>
          <div aria-hidden>
            {slides.map((_, i) => (
              <i key={i} className={i === s ? "is-on" : undefined} />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setS((x) => Math.min(slides.length - 1, x + 1))}
            disabled={s === slides.length - 1}
            aria-label="Next slide"
          >
            <ArrowRight aria-hidden />
          </button>
        </div>
        <p className="p07-fine is-light">Example deck structure.</p>
      </div>
    </div>
  );
}

/* ───────── Tools, outcomes, formats, careers ───────── */
function Kit() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p07-kit${seen ? " is-in" : ""}`}>
      <div>
        <span className="p07-k">The manager’s toolkit</span>
        <ul>
          {p.tools.map((t, i) => (
            <li key={t} style={{ ["--i" as string]: i }}>
              {t}
            </li>
          ))}
        </ul>
        <p className="p07-fine">
          No-code and AI tools mean you can prototype without writing production code.
        </p>
      </div>
      <div className="p07-kit__mix">
        <span className="p07-k">Learning mix · approximate</span>
        <div className="p07-kit__pie" aria-hidden>
          {p.mix.map((m, i) => (
            <span key={m.label} style={{ flexGrow: m.value, ["--i" as string]: i }}>
              <b>{m.value}%</b>
              <small>{m.label}</small>
            </span>
          ))}
        </div>
        <p className="p07-fine">
          The most balanced mix in the school: build, think, research and present.
        </p>
      </div>
    </div>
  );
}
function Outcomes() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p07-out${seen ? " is-in" : ""}`}>
      <ol>
        {p.outcomes.map((o, i) => (
          <li key={o} style={{ ["--i" as string]: i }}>
            <span>{pad(i + 1)}</span>
            <b>{o}</b>
          </li>
        ))}
      </ol>
      <div className="p07-out__assess" id="assessment">
        <span className="p07-k">Assessment</span>
        {d.assessment.map((a) => (
          <div key={a.method}>
            <b>{a.method}</b>
            <p>{a.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
function Formats() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const fs = formatsFor(p);
  return (
    <div ref={ref} className={`p07-fmts${seen ? " is-in" : ""}`}>
      {fs.map((f, i) => (
        <article key={f.id} style={{ ["--i" as string]: i }}>
          <b>{f.duration}</b>
          <h3>{f.name}</h3>
          <p>{f.description}</p>
          <Price fee={f.fee} founding={f.founding} />
        </article>
      ))}
    </div>
  );
}
function Careers() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const icons = [Layers3, Compass, Rocket, Lightbulb];
  return (
    <div ref={ref} className={`p07-car${seen ? " is-in" : ""}`}>
      {p.careers.map((c, i) => {
        const I = icons[i];
        return (
          <div key={c} style={{ ["--i" as string]: i }}>
            <I aria-hidden />
            <b>{c}</b>
          </div>
        );
      })}
    </div>
  );
}

const NEXT = [
  "exec-ai-leadership-digital-transformation",
  "up-data-science-business-analytics",
  "prof-data-analytics-decision-intelligence",
];
function NextSteps() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p07-next${seen ? " is-in" : ""}`}>
      {NEXT.map((s, i) => {
        const r = programmeBySlug(s)!;
        return (
          <SLink
            key={s}
            href={`/school/programmes/${s}`}
            className="p07-nx"
            style={{ ["--i" as string]: i }}
          >
            <img src={photo(r)} alt="" loading="lazy" />
            <span>
              <b>{r.title}</b>
              <em>{r.tagline}</em>
            </span>
            <ArrowUpRight aria-hidden />
          </SLink>
        );
      })}
    </div>
  );
}

/* ═════════ Page ═════════ */
export function BusinessTechPage() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const faqs = [
    { q: "Do I need a technical background?", a: p.prerequisites },
    { q: "How is the programme delivered?", a: d.delivery },
    { q: "What does it cost?", a: FEES.text },
    ...d.faqs,
  ];
  return (
    <div className="ab p07 sc-noar">
      <Hero />
      <Bilingual />

      <section className="p07-sec is-plum" id="canvas">
        <div className="sc-container">
          <div className="p07-head">
            <div>
              <span className="p07-k is-light">Curriculum</span>
              <h2 className="p07-h2 is-light">
                Five modules <em>on one canvas.</em>
              </h2>
            </div>
            <p className="is-light">
              Strategy, customers, engineering, the organisation and the venture itself. Each module
              fills one block of the picture a technology leader has to hold at once.
            </p>
          </div>
          <StrategyCanvas />
        </div>
      </section>

      <section className="p07-sec is-paper" id="prioritise">
        <div className="sc-container">
          <div className="p07-head">
            <div>
              <span className="p07-k">Product management · try it</span>
              <h2 className="p07-h2">
                What do you <em>build first?</em>
              </h2>
            </div>
            <p>
              Four features, one team. Change the estimates and watch the roadmap reorder. Good
              product managers can defend every number.
            </p>
          </div>
          <Prioritiser />
        </div>
      </section>

      <section className="p07-sec is-sand" id="economics">
        <div className="sc-container">
          <div className="p07-head">
            <div>
              <span className="p07-k">Innovation & ventures · try it</span>
              <h2 className="p07-h2">
                Does the money <em>actually work?</em>
              </h2>
            </div>
            <p>
              A credible business case starts with unit economics. Adjust price, margin, churn and
              acquisition cost.
            </p>
          </div>
          <UnitEconomics />
        </div>
      </section>

      <section className="p07-sec is-growth" id="partners">
        <div className="sc-container">
          <div className="p07-head">
            <div>
              <span className="p07-k is-light">Industry partners · try it</span>
              <h2 className="p07-h2 is-light">
                Grow a real business, <em>not a case study.</em>
              </h2>
            </div>
            <p className="is-light">
              Every learner joins a squad working for one of OrbitIQ’s industry partners: building
              the website, shaping the brand and portfolio, running social media, ads and marketing,
              and reporting the numbers. The partner grows with your work. Try the levers.
            </p>
          </div>
          <GrowthDesk />
        </div>
      </section>
      <section className="p07-sec is-sand" id="partner-year">
        <div className="sc-container">
          <div className="p07-head">
            <div>
              <span className="p07-k">The partner year</span>
              <h2 className="p07-h2">
                From first brief <em>to board review.</em>
              </h2>
            </div>
            <p>
              Drag through the year. The 4-month format takes a partner from brief to launch; the
              12-month format takes it to scale, a new product and a full case study.
            </p>
          </div>
          <PartnerYear />
        </div>
      </section>
      <section className="p07-sec is-paper" id="experiences">
        <div className="sc-container">
          <div className="p07-head">
            <div>
              <span className="p07-k">Signature experiences</span>
              <h2 className="p07-h2">
                Learn it <em>the way it’s done.</em>
              </h2>
            </div>
            <p>{d.appliedLearning}</p>
          </div>
          <Signatures />
        </div>
      </section>

      <section className="p07-sec is-sand" id="projects">
        <div className="sc-container">
          <div className="p07-head">
            <div>
              <span className="p07-k">Project experience</span>
              <h2 className="p07-h2">
                Discover, build, <em>decide.</em>
              </h2>
            </div>
          </div>
          <Roadmap />
        </div>
      </section>

      <section className="p07-sec is-plum" id="capstone">
        <div className="sc-container">
          <PitchDeck />
        </div>
      </section>

      <section className="p07-sec is-paper" id="tools">
        <div className="sc-container">
          <Kit />
        </div>
      </section>

      <section className="p07-sec is-sand" id="outcomes">
        <div className="sc-container">
          <div className="p07-head">
            <div>
              <span className="p07-k">Outcomes & assessment</span>
              <h2 className="p07-h2">
                What you leave <em>able to lead.</em>
              </h2>
            </div>
            <p>{d.mentorship}</p>
          </div>
          <Outcomes />
        </div>
      </section>

      <section className="p07-sec is-paper" id="formats">
        <div className="sc-container">
          <div className="p07-head">
            <div>
              <span className="p07-k">Formats & duration</span>
              <h2 className="p07-h2">
                Alongside a degree <em>or a job.</em>
              </h2>
            </div>
            <p>{d.eligibility}</p>
          </div>
          <Formats />
        </div>
      </section>

      <section className="p07-sec is-plum" id="careers">
        <div className="sc-container">
          <div className="p07-head">
            <div>
              <span className="p07-k is-light">Career relevance</span>
              <h2 className="p07-h2 is-light">
                Where business <em>meets the build.</em>
              </h2>
            </div>
            <p className="is-light">
              Career outcomes are not guaranteed and depend on skills, performance, market
              requirements and available opportunities.
            </p>
          </div>
          <Careers />
        </div>
      </section>

      <section className="p07-sec is-paper" id="faq">
        <div className="sc-container p07-faq">
          <div>
            <span className="p07-k">Questions</span>
            <h2 className="p07-h2">
              Frequently <em>asked.</em>
            </h2>
            <p className="p07-disc">{DISCLOSURE.short}</p>
          </div>
          <FAQ items={faqs} />
        </div>
      </section>

      <section className="p07-sec is-plum" id="apply">
        <div className="sc-container p07-apply">
          <div>
            <span className="p07-k is-light">Apply · founding cohort</span>
            <h2 className="p07-h2 is-light">
              Lead where business <em>meets technology.</em>
            </h2>
            <p className="p07-apply__lead">
              Applications are open for the founding cohort: ₹4,999 for 4 months or ₹14,999 for 12
              months, with a live industry-partner project from the first month.
            </p>
            <SLink href="/school/admissions" className="sc-btn sc-btn--ghost">
              How admissions work <ArrowRight aria-hidden />
            </SLink>
          </div>
          <div className="p07-form">
            <AdmissionsEnquiryForm programme={p.slug} />
          </div>
        </div>
      </section>

      <section className="p07-sec is-sand" id="next">
        <div className="sc-container">
          <div className="p07-head">
            <div>
              <span className="p07-k">Keep exploring</span>
              <h2 className="p07-h2">
                Related <em>programmes.</em>
              </h2>
            </div>
          </div>
          <NextSteps />
          <div className="p07-fb">
            <PageFeedback id={`programme:${p.slug}`} />
          </div>
        </div>
      </section>
    </div>
  );
}
