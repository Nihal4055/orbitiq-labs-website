import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Database,
  HeartPulse,
  LineChart,
  ShoppingBag,
  Sigma,
  Target,
  Truck,
  Wallet,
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
 * Programme 06 · Undergraduate & Professional School · Data Science & Business Analytics.
 * For undergraduates, graduates and analysts. Built as a decision room.
 * Prefix .p06-. Illustrative copy: CONTENT_REVIEW.md §28.6.
 */
const SLUG = "up-data-science-business-analytics";
const pad = (n: number) => String(n).padStart(2, "0");

function useReady(ms = 80) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return ready;
}

/* ───────── Hero: an executive dashboard ending in a recommendation ───────── */
const HIST = [52, 55, 54, 58, 61, 59, 63, 66, 64, 68, 71, 70];
const FC = [73, 75, 77, 79];
const X = (i: number) => Math.round(20 + i * 30);
const Y = (v: number) => Math.round(170 - (v - 45) * 3.2);
function Dashboard() {
  const hist = HIST.map((v, i) => `${i ? "L" : "M"}${X(i)} ${Y(v)}`).join(" ");
  const last = HIST.length - 1;
  const fc = [
    `M${X(last)} ${Y(HIST[last])}`,
    ...FC.map((v, i) => `L${X(last + i + 1)} ${Y(v)}`),
  ].join(" ");
  const band =
    [
      `M${X(last)} ${Y(HIST[last])}`,
      ...FC.map((v, i) => `L${X(last + i + 1)} ${Y(v + 3 + i * 2)}`),
    ].join(" ") +
    " " +
    FC.map(
      (v, i) =>
        `L${X(last + FC.length - i)} ${Y(FC[FC.length - 1 - i] - 3 - (FC.length - 1 - i) * 2)}`,
    ).join(" ") +
    "Z";
  return (
    <div className="p06-dash" aria-hidden>
      <header>
        <b>Weekly operations review</b>
        <span>Sample</span>
      </header>
      <div className="p06-kpis">
        {[
          ["On-time delivery", "92.4%", "+1.8 pts"],
          ["Cost per order", "₹48", "−₹3"],
          ["Repeat customers", "37%", "+4 pts"],
        ].map(([k, v, d], i) => (
          <div key={k} style={{ ["--i" as string]: i }}>
            <small>{k}</small>
            <b>{v}</b>
            <em>{d}</em>
          </div>
        ))}
      </div>
      <div className="p06-chart">
        <small>Demand · actual and 4-week forecast with 80% interval</small>
        <svg viewBox="0 0 470 190">
          {[0, 1, 2, 3].map((k) => (
            <path key={k} d={`M20 ${30 + k * 45} H460`} className="c-grid" />
          ))}
          <path d={band} className="c-band" />
          <path d={hist} className="c-hist" pathLength={1} />
          <path d={fc} className="c-fc" pathLength={1} />
          <circle cx={X(last)} cy={Y(HIST[last])} r="5" className="c-now" />
        </svg>
      </div>
      <div className="p06-memo">
        <small>Recommendation</small>
        <b>Add a second shift at the Pune hub from week 3, before the forecast peak.</b>
      </div>
    </div>
  );
}
function Hero() {
  const ready = useReady();
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const formats = formatsFor(p);
  return (
    <section className={`p06-hero${ready ? " is-ready" : ""}`} aria-labelledby="p06-h">
      <div className="sc-container p06-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <SLink href="/school/academics/undergraduate-professional">{d.shortName}</SLink>
            <span>/</span>
            <span aria-current="page">Programme {p.n}</span>
          </nav>
          <span className="p06-eyebrow">Undergraduate & Professional School · Programme {p.n}</span>
          <h1 id="p06-h" className="p06-hero__title">
            <span className="ln">
              <span>Data Science &</span>
            </span>
            <span className="ln">
              <em>Business Analytics.</em>
            </span>
          </h1>
          <p className="p06-hero__tagline">{p.tagline}</p>
          <p className="p06-hero__lead">{p.short}</p>
          <div className="p06-hero__btns">
            <SLink href="#apply" className="sc-btn sc-btn--primary">
              Apply now <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#chain" className="sc-btn sc-btn--ghost">
              From data to decision <ArrowRight aria-hidden />
            </SLink>
          </div>
          <dl className="p06-hero__stats">
            <div>
              <dd>{pad(p.modules.length)}</dd>
              <dt>modules</dt>
            </div>
            <div>
              <dd>{pad(p.projects.length + 1)}</dd>
              <dt>decision projects</dt>
            </div>
            <div>
              <dd>{pad(formats.length)}</dd>
              <dt>formats</dt>
            </div>
            <div>
              <dd>{p.mix.find((m) => /Present/.test(m.label))?.value}%</dd>
              <dt>presenting & review</dt>
            </div>
          </dl>
        </div>
        <Dashboard />
      </div>
    </section>
  );
}

/* ───────── Overview: the brief ───────── */
function Brief() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <section className="p06-sec is-cream" id="overview">
      <div ref={ref} className={`sc-container p06-brief${seen ? " is-in" : ""}`}>
        <div>
          <span className="p06-k">The brief</span>
          <h2 className="p06-h2">
            Not more dashboards. <em>Better decisions.</em>
          </h2>
          {p.overview.map((o) => (
            <p key={o} className="p06-brief__p">
              {o}
            </p>
          ))}
        </div>
        <aside className="p06-brief__side">
          <figure className="p06-quote">
            <span>Why now</span>
            <blockquote>{p.whyNow}</blockquote>
          </figure>
          <dl className="p06-brief__kv" id="who">
            <div>
              <dt>Who it is for</dt>
              <dd>{p.whoShouldApply}</dd>
            </div>
            <div>
              <dt>You bring</dt>
              <dd>{p.prerequisites}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}

/* ───────── Curriculum: the analytics value chain ───────── */
const CHAIN_ICON = [Sigma, LineChart, Database, Target, Briefcase];
const CHAIN_Q = [
  "What is really going on?",
  "What will happen next?",
  "Can we trust the data?",
  "How will we know it worked?",
  "What should we do?",
];
function ValueChain() {
  const p = programmeBySlug(SLUG)!;
  const [active, setActive] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const m = p.modules[active];
  return (
    <div ref={ref} className={`p06-chain${seen ? " is-in" : ""}`}>
      <ol className="p06-chain__row" role="tablist" aria-label="Modules">
        {p.modules.map((x, i) => {
          const I = CHAIN_ICON[i];
          return (
            <li key={x.title} style={{ ["--i" as string]: i }}>
              <button
                type="button"
                role="tab"
                aria-selected={i === active}
                className={i === active ? "is-on" : undefined}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
              >
                <span className="p06-chain__ic">
                  <I aria-hidden />
                </span>
                <small>Module {pad(i + 1)}</small>
                <b>{x.title}</b>
                <em>{CHAIN_Q[i]}</em>
              </button>
              {i < p.modules.length - 1 ? <i className="p06-chain__flow" aria-hidden /> : null}
            </li>
          );
        })}
      </ol>
      <article className="p06-chain__card" key={m.title} role="tabpanel" aria-live="polite">
        <div>
          <span className="p06-k">The question it answers</span>
          <h3>{CHAIN_Q[active]}</h3>
          <p className="p06-chain__out">
            <small>Capability</small>
            {m.outcome}.
          </p>
        </div>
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

/* ───────── Messy-data lab: toggle the cleaning steps ───────── */
const RAW = [
  {
    id: "1042",
    city: "Bengaluru",
    date: "2026-03-02",
    amt: "1,240",
    dup: false,
    bad: [] as string[],
  },
  {
    id: "1043",
    city: "bangalore",
    date: "02/03/26",
    amt: "980",
    dup: false,
    bad: ["city", "date"],
  },
  { id: "1043", city: "bangalore", date: "02/03/26", amt: "980", dup: true, bad: ["city", "date"] },
  { id: "1044", city: "Mysuru", date: "2026-03-03", amt: "", dup: false, bad: ["amt"] },
  { id: "1045", city: "BLR", date: "2026-03-03", amt: "1,105", dup: false, bad: ["city"] },
  { id: "1046", city: "Mangaluru", date: "3 Mar 2026", amt: "760", dup: false, bad: ["date"] },
];
type Step = "dedupe" | "city" | "date" | "amt";
const STEPS: { id: Step; label: string }[] = [
  { id: "dedupe", label: "Remove duplicates" },
  { id: "city", label: "Standardise city names" },
  { id: "date", label: "Parse dates to one format" },
  { id: "amt", label: "Flag missing amounts" },
];
function MessyLab() {
  const [on, setOn] = useState<Step[]>([]);
  const toggle = (s: Step) =>
    setOn((xs) => (xs.includes(s) ? xs.filter((x) => x !== s) : [...xs, s]));
  const rows = RAW.filter((r) => !(on.includes("dedupe") && r.dup));
  const city = (c: string) => (on.includes("city") ? (/(bang|blr)/i.test(c) ? "Bengaluru" : c) : c);
  const date = (d: string) =>
    on.includes("date")
      ? d === "02/03/26"
        ? "2026-03-02"
        : d === "3 Mar 2026"
          ? "2026-03-03"
          : d
      : d;
  const issues = rows.reduce(
    (n, r) =>
      n +
      r.bad.filter((b) => !on.includes(b as Step)).length +
      (r.dup && !on.includes("dedupe") ? 1 : 0),
    0,
  );
  const trust = Math.round((on.length / STEPS.length) * 100);
  return (
    <div className="p06-messy">
      <div className="p06-messy__ctl">
        <span className="p06-k">Cleaning steps</span>
        {STEPS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className={on.includes(s.id) ? "is-on" : undefined}
            aria-pressed={on.includes(s.id)}
            onClick={() => toggle(s.id)}
          >
            <span>{pad(i + 1)}</span>
            {s.label}
            <i aria-hidden>{on.includes(s.id) ? <Check /> : null}</i>
          </button>
        ))}
        <div className="p06-trust">
          <small>Issues remaining</small>
          <b>{issues}</b>
          <span className="p06-trust__bar">
            <i style={{ width: `${trust}%` }} />
          </span>
          <em>{issues === 0 ? "Ready to join and analyse." : "Not yet safe to trust."}</em>
        </div>
      </div>
      <div className="p06-sheet" role="table" aria-label="Orders table">
        <div className="p06-sheet__row is-head" role="row">
          <span role="columnheader">order_id</span>
          <span role="columnheader">city</span>
          <span role="columnheader">date</span>
          <span role="columnheader">amount ₹</span>
        </div>
        {rows.map((r, i) => (
          <div
            key={`${r.id}-${i}`}
            className={`p06-sheet__row${r.dup && !on.includes("dedupe") ? " is-dup" : ""}`}
            role="row"
          >
            <span role="cell">{r.id}</span>
            <span
              role="cell"
              className={
                r.bad.includes("city") && !on.includes("city")
                  ? "is-bad"
                  : r.bad.includes("city")
                    ? "is-fixed"
                    : undefined
              }
            >
              {city(r.city)}
            </span>
            <span
              role="cell"
              className={
                r.bad.includes("date") && !on.includes("date")
                  ? "is-bad"
                  : r.bad.includes("date")
                    ? "is-fixed"
                    : undefined
              }
            >
              {date(r.date)}
            </span>
            <span
              role="cell"
              className={
                r.bad.includes("amt") ? (on.includes("amt") ? "is-flag" : "is-bad") : undefined
              }
            >
              {r.amt || (on.includes("amt") ? "missing · flagged" : "")}
            </span>
          </div>
        ))}
        <p className="p06-fine">
          A sample extract. Messy-data labs use real, imperfect datasets.
        </p>
      </div>
    </div>
  );
}

/* ───────── Decision science: an A/B test you can read ───────── */
function ABTest() {
  const [n, setN] = useState(2000);
  const [lift, setLift] = useState(1.2);
  const base = 0.1;
  const r = useMemo(() => {
    const pA = base;
    const pB = base + lift / 100;
    const se = Math.sqrt((pA * (1 - pA)) / n + (pB * (1 - pB)) / n);
    const diff = (pB - pA) * 100;
    const lo = diff - 1.96 * se * 100;
    const hi = diff + 1.96 * se * 100;
    return { diff, lo, hi };
  }, [n, lift]);
  const verdict =
    r.lo > 0
      ? { k: "ship", t: "Ship it. The whole interval is above zero." }
      : r.hi < 0
        ? { k: "stop", t: "Stop. The change is making things worse." }
        : {
            k: "wait",
            t: "Keep testing. The interval still includes zero, so this could be noise.",
          };
  const S = (v: number) => Math.round(((v + 4) / 8) * 100);
  return (
    <div className="p06-ab">
      <div className="p06-ab__ctl">
        <label>
          <span>
            Users in each group{" "}
            <b>{n >= 1000 ? `${Math.floor(n / 1000)},${String(n % 1000).padStart(3, "0")}` : n}</b>
          </span>
          <input
            type="range"
            min={200}
            max={20000}
            step={200}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
          />
        </label>
        <label>
          <span>
            Observed lift in conversion{" "}
            <b>
              {lift > 0 ? "+" : ""}
              {lift.toFixed(1)} pts
            </b>
          </span>
          <input
            type="range"
            min={-2}
            max={3}
            step={0.1}
            value={lift}
            onChange={(e) => setLift(Number(e.target.value))}
          />
        </label>
        <p className="p06-fine">
          Baseline conversion 10%. A 95% confidence interval on the difference.
        </p>
      </div>
      <div className="p06-ab__viz" aria-live="polite">
        <div className="p06-ab__axis" aria-hidden>
          <span className="zero" style={{ left: `${S(0)}%` }}>
            0
          </span>
          {[-4, -2, 2, 4].map((v) => (
            <span key={v} style={{ left: `${S(v)}%` }}>
              {v > 0 ? "+" : ""}
              {v}
            </span>
          ))}
          <i
            className={`ci is-${verdict.k}`}
            style={{
              left: `${Math.max(0, S(r.lo))}%`,
              width: `${Math.max(1, Math.min(100, S(r.hi)) - Math.max(0, S(r.lo)))}%`,
            }}
          />
          <b className="pt" style={{ left: `${S(r.diff)}%` }} />
        </div>
        <div className={`p06-ab__verdict is-${verdict.k}`}>
          <small>The decision</small>
          <b>{verdict.t}</b>
          <span>
            Estimated effect {r.diff.toFixed(1)} pts · interval {r.lo.toFixed(1)} to{" "}
            {r.hi.toFixed(1)}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ───────── Case library ───────── */
const CASES = [
  { k: "Retail", I: ShoppingBag, q: "Which stores should stock the new range first?" },
  { k: "Fintech", I: Wallet, q: "Is the new onboarding flow reducing drop-off?" },
  { k: "Healthcare", I: HeartPulse, q: "Where are appointment no-shows highest, and why?" },
  { k: "Logistics", I: Truck, q: "How many vehicles does next month’s demand need?" },
];
function CaseLibrary() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p06-cases${seen ? " is-in" : ""}`}>
      {CASES.map((c, i) => (
        <article key={c.k} style={{ ["--i" as string]: i }}>
          <span className="p06-cases__tab">{c.k}</span>
          <c.I aria-hidden />
          <b>{c.q}</b>
          <small>Case {pad(i + 1)} · example question</small>
        </article>
      ))}
      <p className="p06-fine">
        <b>{p.signature[2].title}.</b> {p.signature[2].body} Questions above are examples.
      </p>
    </div>
  );
}

/* ───────── Tools + mix ───────── */
function Tools() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const colors = ["#2fb383", "#e6b450", "#7ea6e0", "#e8553a"];
  return (
    <div ref={ref} className={`p06-tools${seen ? " is-in" : ""}`}>
      <div>
        <span className="p06-k is-light">The analyst’s toolkit</span>
        <ul className="p06-tools__list">
          {p.tools.map((t, i) => (
            <li key={t} style={{ ["--i" as string]: i }}>
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <span className="p06-k is-light">Time spent · approximate</span>
        <div className="p06-tools__bars">
          {p.mix.map((m, i) => (
            <div key={m.label} style={{ ["--i" as string]: i }}>
              <span className="p06-tools__col">
                <i style={{ height: `${m.value * 2}%`, background: colors[i] }} />
              </span>
              <b>{m.value}%</b>
              <small>{m.label}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────── Projects as decision memos ───────── */
const MEMO = [
  {
    to: "Head of Operations",
    rec: "Plan staffing two weeks ahead using the forecast, not last month’s numbers.",
  },
  {
    to: "Programme Director",
    rec: "Scale the pilot to two more districts; the effect held after controlling for season.",
  },
  {
    to: "Leadership team",
    rec: "Retire three reports nobody uses. Replace them with one decision dashboard.",
  },
];
function Memos() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p06-memos${seen ? " is-in" : ""}`}>
      {p.projects.map((pr, i) => (
        <article key={pr} style={{ ["--i" as string]: i }}>
          <header>
            <b>Memo</b>
            <span>Project {pad(i + 1)}</span>
          </header>
          <dl>
            <div>
              <dt>To</dt>
              <dd>{MEMO[i].to}</dd>
            </div>
            <div>
              <dt>Re</dt>
              <dd>{pr}</dd>
            </div>
          </dl>
          <p>
            <small>Recommendation</small>
            {MEMO[i].rec}
          </p>
          <footer>Every analysis ends in a decision, not a chart.</footer>
        </article>
      ))}
      <p className="p06-fine">Example projects and memos; briefs vary by cohort.</p>
    </div>
  );
}

/* ───────── Capstone: the decision room. Face the panel, one question at a time ───────── */
const PANEL = [
  {
    who: "CFO",
    name: "Finance",
    q: "How confident are you in this number?",
    a: "Retention lift of 4.2 pts, 95% interval 3.1 to 5.3, from a holdout test on 18,000 customers.",
    tool: "Confidence interval",
  },
  {
    who: "COO",
    name: "Operations",
    q: "What happens if you’re wrong?",
    a: "The downside case still breaks even in month five. We stop the shift if churn rises two weeks running.",
    tool: "Downside scenario",
  },
  {
    who: "CMO",
    name: "Marketing",
    q: "What would change your recommendation?",
    a: "If acquisition cost falls below ₹410, new customers beat retention. Today it is ₹560.",
    tool: "Sensitivity analysis",
  },
  {
    who: "CEO",
    name: "Leadership",
    q: "What does it cost to act, and not to act?",
    a: "Acting costs ₹18 lakh this quarter. Waiting loses about ₹42 lakh in churned revenue by year end.",
    tool: "Cost of inaction",
  },
];
function Boardroom() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [n, setN] = useState(0);
  const done = n >= PANEL.length;
  const cur = PANEL[Math.min(n, PANEL.length - 1)];
  const conf = Math.round((n / PANEL.length) * 100);
  return (
    <div ref={ref} className={`p06-board${seen ? " is-in" : ""}`}>
      <div className="p06-board__txt">
        <span className="p06-k is-light">Capstone · {p.signature[0].title}</span>
        <h2 className="p06-h2 is-light">
          Analytics strategy <em>for a real problem.</em>
        </h2>
        <p>{p.capstone.body}</p>
        <p className="p06-board__sig">{p.signature[0].body}</p>
        <ol className="p06-dr__log">
          {PANEL.map((x, i) => (
            <li key={x.who} className={i < n ? "is-done" : i === n ? "is-now" : undefined}>
              <span>{x.who}</span>
              {x.tool}
            </li>
          ))}
        </ol>
      </div>
      <div className={`p06-dr${done ? " is-done" : ""}`}>
        <div className="p06-dr__screen">
          <small>Recommendation on screen</small>
          <b>Move 20% of ad spend to retention</b>
          <span className="p06-dr__bars" aria-hidden>
            {[38, 52, 47, 66, 74, 88].map((h, i) => (
              <i key={i} style={{ height: `${h}%`, ["--i" as string]: i }} />
            ))}
          </span>
        </div>
        <div className="p06-dr__room">
          <div className="p06-dr__table">
            <span className="p06-dr__you">You</span>
          </div>
          {PANEL.map((x, i) => (
            <button
              key={x.who}
              type="button"
              className={`p06-dr__seat s${i}${i === n ? " is-on" : ""}${i < n ? " is-ok" : ""}`}
              onClick={() => setN(i)}
              aria-label={`${x.who}: ${x.q}`}
            >
              <b>{x.who}</b>
              <small>{x.name}</small>
            </button>
          ))}
        </div>
        <div className="p06-dr__card" key={done ? "done" : n} aria-live="polite">
          {done ? (
            <>
              <span className="p06-dr__stamp">Approved</span>
              <b>The panel backs your recommendation.</b>
              <p>Every question was answered with evidence, not opinion.</p>
              <button type="button" className="p06-dr__btn" onClick={() => setN(0)}>
                Run the room again
              </button>
            </>
          ) : (
            <>
              <small>
                {cur.who} asks · question {n + 1} of {PANEL.length}
              </small>
              <b>“{cur.q}”</b>
              <p>
                <em>{cur.tool}:</em> {cur.a}
              </p>
              <button type="button" className="p06-dr__btn" onClick={() => setN(n + 1)}>
                Answer with evidence →
              </button>
            </>
          )}
        </div>
        <div className="p06-dr__meter" aria-label={`Panel confidence ${conf}%`}>
          <span>Panel confidence</span>
          <i>
            <em style={{ width: `${conf}%` }} />
          </i>
          <b>{conf}%</b>
        </div>
        <p className="p06-fine is-light">An example decision room. Numbers are sample data.</p>
      </div>
    </div>
  );
}
/* ───────── Outcomes + assessment ───────── */
function Outcomes() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p06-out${seen ? " is-in" : ""}`}>
      <ul className="p06-out__grid">
        {p.outcomes.map((o, i) => (
          <li key={o} style={{ ["--i" as string]: i }}>
            <span>{pad(i + 1)}</span>
            <b>{o}</b>
          </li>
        ))}
      </ul>
      <div className="p06-assess" id="assessment">
        <span className="p06-k">Assessment</span>
        <ol>
          {d.assessment.map((a, i) => (
            <li key={a.method} style={{ ["--i" as string]: i }}>
              <b>{a.method}</b>
              <p>{a.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ───────── Formats ───────── */
function Formats() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const fs = formatsFor(p);
  const max = Math.max(...fs.map((f) => parseInt(f.duration, 10) || 1));
  return (
    <div ref={ref} className={`p06-fmts${seen ? " is-in" : ""}`}>
      {fs.map((f, i) => {
        const mo = parseInt(f.duration, 10) || 0;
        return (
          <article
            key={f.id}
            style={{ ["--i" as string]: i }}
            className={i === 1 ? "is-main" : undefined}
          >
            <small>Format {pad(i + 1)}</small>
            <h3>{f.name}</h3>
            <b>{f.duration}</b>
            <span className="p06-fmts__months" aria-hidden>
              {Array.from({ length: max }, (_, k) => (
                <i key={k} className={k < mo ? "is-on" : undefined} />
              ))}
            </span>
            <p>{f.description}</p>
            <Price fee={f.fee} founding={f.founding} />
          </article>
        );
      })}
    </div>
  );
}

/* ───────── Careers ───────── */
function Careers() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p06-car${seen ? " is-in" : ""}`}>
      {p.careers.map((c, i) => (
        <div key={c} style={{ ["--i" as string]: i }}>
          <span>{pad(i + 1)}</span>
          <b>{c}</b>
          <i aria-hidden />
        </div>
      ))}
    </div>
  );
}

const NEXT = [
  "up-applied-artificial-intelligence",
  "up-business-technology-management",
  "prof-data-analytics-decision-intelligence",
];
function NextSteps() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p06-next${seen ? " is-in" : ""}`}>
      {NEXT.map((s, i) => {
        const r = programmeBySlug(s)!;
        return (
          <SLink
            key={s}
            href={`/school/programmes/${s}`}
            className="p06-nx"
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
export function DataScienceBAPage() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const faqs = [
    { q: "What do I need before I start?", a: p.prerequisites },
    { q: "How is the programme delivered?", a: d.delivery },
    { q: "What does it cost?", a: FEES.text },
    ...d.faqs,
  ];
  return (
    <div className="ab p06 sc-noar">
      <Hero />
      <Brief />

      <section className="p06-sec is-green" id="chain">
        <div className="sc-container">
          <div className="p06-head">
            <div>
              <span className="p06-k is-light">Curriculum</span>
              <h2 className="p06-h2 is-light">
                Five modules, <em>five questions every decision needs.</em>
              </h2>
            </div>
            <p className="is-light">
              Each module answers one question on the way from raw data to a decision leaders can
              act on. Pick a module to open it.
            </p>
          </div>
          <ValueChain />
        </div>
      </section>

      <section className="p06-sec is-cream" id="messy">
        <div className="sc-container">
          <div className="p06-head">
            <div>
              <span className="p06-k">{p.signature[1].title} · try it</span>
              <h2 className="p06-h2">
                Real data is <em>never clean.</em>
              </h2>
            </div>
            <p>{p.signature[1].body} Apply the cleaning steps and watch what is left to fix.</p>
          </div>
          <MessyLab />
        </div>
      </section>

      <section className="p06-sec is-paper" id="experiment">
        <div className="sc-container">
          <div className="p06-head">
            <div>
              <span className="p06-k">Module 05 · Decision science · try it</span>
              <h2 className="p06-h2">
                Is the change real, <em>or is it noise?</em>
              </h2>
            </div>
            <p>
              Before scaling a decision, estimate its effect. Change the sample size and the lift
              you observed, and see when the evidence is strong enough to act.
            </p>
          </div>
          <ABTest />
        </div>
      </section>

      <section className="p06-sec is-cream" id="cases">
        <div className="sc-container">
          <div className="p06-head">
            <div>
              <span className="p06-k">Case library</span>
              <h2 className="p06-h2">
                Four industries, <em>one way of thinking.</em>
              </h2>
            </div>
            <p>{d.appliedLearning}</p>
          </div>
          <CaseLibrary />
        </div>
      </section>

      <section className="p06-sec is-green" id="tools">
        <div className="sc-container">
          <Tools />
        </div>
      </section>

      <section className="p06-sec is-paper" id="projects">
        <div className="sc-container">
          <div className="p06-head">
            <div>
              <span className="p06-k">Project experience</span>
              <h2 className="p06-h2">
                Three memos <em>that change something.</em>
              </h2>
            </div>
            <p>Each project ends in a written recommendation to a named decision-maker.</p>
          </div>
          <Memos />
        </div>
      </section>

      <section className="p06-sec is-green" id="capstone">
        <div className="sc-container">
          <Boardroom />
        </div>
      </section>

      <section className="p06-sec is-paper" id="outcomes">
        <div className="sc-container">
          <div className="p06-head">
            <div>
              <span className="p06-k">Outcomes & assessment</span>
              <h2 className="p06-h2">
                What you leave <em>able to do.</em>
              </h2>
            </div>
            <p>{d.mentorship}</p>
          </div>
          <Outcomes />
        </div>
      </section>

      <section className="p06-sec is-cream" id="formats">
        <div className="sc-container">
          <div className="p06-head">
            <div>
              <span className="p06-k">Formats & duration</span>
              <h2 className="p06-h2">
                Choose the depth <em>that fits.</em>
              </h2>
            </div>
            <p>{d.eligibility}</p>
          </div>
          <Formats />
        </div>
      </section>

      <section className="p06-sec is-green" id="careers">
        <div className="sc-container">
          <div className="p06-head">
            <div>
              <span className="p06-k is-light">Career relevance</span>
              <h2 className="p06-h2 is-light">
                Where decision-makers <em>need analysts.</em>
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

      <section className="p06-sec is-paper" id="faq">
        <div className="sc-container p06-faq">
          <div>
            <span className="p06-k">Questions</span>
            <h2 className="p06-h2">
              Frequently <em>asked.</em>
            </h2>
            <p className="p06-disc">{DISCLOSURE.short}</p>
          </div>
          <FAQ items={faqs} />
        </div>
      </section>

      <section className="p06-sec is-green" id="apply">
        <div className="sc-container p06-apply">
          <div>
            <span className="p06-k is-light">Apply · founding cohort</span>
            <h2 className="p06-h2 is-light">
              Turn data <em>into decisions.</em>
            </h2>
            <p className="p06-apply__lead">
              Applications are open for the founding cohort: ₹4,999 for 4 months or ₹14,999 for 12 months, with a live industry-partner project from the first month.
            </p>
            <SLink href="/school/admissions" className="sc-btn sc-btn--ghost">
              How admissions work <ArrowRight aria-hidden />
            </SLink>
          </div>
          <div className="p06-form">
            <AdmissionsEnquiryForm programme={p.slug} />
          </div>
        </div>
      </section>

      <section className="p06-sec is-cream" id="next">
        <div className="sc-container">
          <div className="p06-head">
            <div>
              <span className="p06-k">Keep exploring</span>
              <h2 className="p06-h2">
                Related <em>programmes.</em>
              </h2>
            </div>
          </div>
          <NextSteps />
          <div className="p06-fb">
            <PageFeedback id={`programme:${p.slug}`} />
          </div>
        </div>
      </section>
    </div>
  );
}
