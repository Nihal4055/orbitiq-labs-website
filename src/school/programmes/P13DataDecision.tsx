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
 * Programme 13 · Executive & Enterprise · Data Analytics & Decision Intelligence.
 * For analysts, managers and functional leaders. Built as a decision desk:
 * spreadsheet curriculum, dashboard critique, forecast-to-memo.
 * Prefix .p13-. Illustrative copy: CONTENT_REVIEW.md §28.13.
 */
const SLUG = "prof-data-analytics-decision-intelligence";
const pad = (n: number) => String(n).padStart(2, "0");
const r1 = (n: number) => Math.round(n * 10) / 10;
function useReady(ms = 80) {
  const [r, setR] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setR(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return r;
}

/* ───────── Hero: a live decision dashboard ───────── */
const HBARS = [46, 58, 52, 70, 64, 82, 76, 94];
function HeroBoard() {
  const line = HBARS.map((v, i) => `${i * 40 + 20},${110 - v}`).join(" ");
  return (
    <div className="p13-hb" aria-hidden>
      <header>
        <b>Weekly decision board</b>
        <span>sample</span>
      </header>
      <div className="p13-hb__kpis">
        <div className="k0">
          <small>Orders</small>
          <b>8,240</b>
          <em>▲ 4.1%</em>
        </div>
        <div className="k1">
          <small>On-time</small>
          <b>93%</b>
          <em>▼ 2 pts</em>
        </div>
        <div className="k2">
          <small>Capacity used</small>
          <b>69%</b>
          <em>forecast ↑</em>
        </div>
      </div>
      <div className="p13-hb__chart">
        <svg viewBox="0 0 320 120" preserveAspectRatio="none">
          {HBARS.map((v, i) => (
            <rect
              key={i}
              x={i * 40 + 8}
              y={110 - v}
              width="24"
              height={v}
              rx="4"
              style={{ ["--i" as string]: i }}
            />
          ))}
          <polyline points={line} pathLength={1} />
          <path d="M300 16 L320 8 L320 30 Z" className="fan" />
        </svg>
      </div>
      <span className="p13-stk s0">forecast</span>
      <span className="p13-stk s1">Decision: add a second shift ✓</span>
      <span className="p13-stk s2">memo ready</span>
    </div>
  );
}
function Hero() {
  const ready = useReady();
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const fs = formatsFor(p);
  return (
    <section className={`p13-hero${ready ? " is-ready" : ""}`} aria-labelledby="p13-h">
      <div className="sc-container p13-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <SLink href="/school/academics/executive-enterprise">{d.shortName}</SLink>
            <span>/</span>
            <span aria-current="page">Programme {p.n}</span>
          </nav>
          <span className="p13-tag">Professional programme · for analysts & managers</span>
          <h1 id="p13-h" className="p13-hero__title">
            <span className="ln">
              <span>Build an organisation</span>
            </span>
            <span className="ln">
              <span>that decides</span>
            </span>
            <span className="ln">
              <em>with data.</em>
            </span>
          </h1>
          <p className="p13-hero__name">{p.title}</p>
          <p className="p13-hero__lead">{p.short}</p>
          <div className="p13-hero__btns">
            <SLink href="#apply" className="sc-btn sc-btn--primary">
              Apply now <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#critique" className="sc-btn sc-btn--ghost">
              Fix a dashboard <ArrowRight aria-hidden />
            </SLink>
          </div>
          <dl className="p13-hero__stats">
            <div>
              <dd>{pad(p.modules.length)}</dd>
              <dt>modules</dt>
            </div>
            <div>
              <dd>{fs[0].duration}</dd>
              <dt>{fs[0].name}</dt>
            </div>
            <div>
              <dd>{p.mix.find((m) => /Present/.test(m.label))?.value}%</dd>
              <dt>memos & review</dt>
            </div>
          </dl>
        </div>
        <HeroBoard />
      </div>
    </section>
  );
}

/* ───────── Overview: the decision chain ───────── */
const CHAIN = [
  { k: "Data", s: "clean enough to trust" },
  { k: "Metric", s: "defined once, used everywhere" },
  { k: "Insight", s: "what changed, and why" },
  { k: "Decision", s: "who does what, by when" },
];
function Chain() {
  const [ref, seen] = useSeen<HTMLOListElement>();
  return (
    <ol ref={ref} className={`p13-chain${seen ? " is-in" : ""}`}>
      {CHAIN.map((c, i) => (
        <li key={c.k} className={`c${i}`} style={{ ["--i" as string]: i }}>
          <span>{pad(i + 1)}</span>
          <b>{c.k}</b>
          <small>{c.s}</small>
        </li>
      ))}
    </ol>
  );
}

/* ───────── Curriculum: a workbook, one sheet per module ───────── */
function Workbook() {
  const p = programmeBySlug(SLUG)!;
  const [a, setA] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const m = p.modules[a];
  const cols = ["", "A", "B", "C"];
  return (
    <div ref={ref} className={`p13-wb${seen ? " is-in" : ""}`}>
      <div className="p13-wb__bar">
        <span className="fx">fx</span>
        <code key={m.title}>=OUTCOME("{m.outcome}")</code>
      </div>
      <div className="p13-wb__grid" role="tabpanel" aria-live="polite" key={m.title}>
        {cols.map((c) => (
          <span key={`h${c}`} className="hd">
            {c}
          </span>
        ))}
        <span className="rn">1</span>
        <span className="th">Module {pad(a + 1)}</span>
        <span className="th is-wide">{m.title}</span>
        {m.topics.map((t, i) => (
          <span key={t} className="p13-wb__row" style={{ ["--i" as string]: i }}>
            <span className="rn">{i + 2}</span>
            <span className="num">{pad(i + 1)}</span>
            <span className="cell">{t}</span>
            <span className="tick">
              <Check aria-hidden />
            </span>
          </span>
        ))}
        <span className="rn">{m.topics.length + 2}</span>
        <span className="sum">Σ</span>
        <span className="cell is-sum">
          {m.topics.length} topics → {m.outcome.toLowerCase()}
        </span>
        <span />
      </div>
      <div className="p13-wb__tabs" role="tablist" aria-label="Modules">
        {p.modules.map((x, i) => (
          <button
            key={x.title}
            type="button"
            role="tab"
            aria-selected={i === a}
            className={i === a ? "is-on" : undefined}
            style={{ ["--i" as string]: i }}
            onClick={() => setA(i)}
          >
            <small>{pad(i + 1)}</small>
            {x.title}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ───────── Dashboard critique: before and after, same data ───────── */
const REG = [
  { k: "North", v: 92 },
  { k: "South", v: 118 },
  { k: "East", v: 104 },
  { k: "West", v: 131 },
  { k: "Central", v: 97 },
];
const TARGET = 110;
const RAINBOW = ["#ff4d6d", "#ffb703", "#06d6a0", "#118ab2", "#9b5de5"];
const SINS = [
  "Axis starts at 85, so small gaps look huge",
  "Five colours that mean nothing",
  "No target, so no way to judge",
  "Nine KPIs, no headline",
];
function Critique() {
  const [after, setAfter] = useState(false);
  const below = REG.filter((r) => r.v < TARGET);
  const worst = [...REG].sort((a, b) => a.v - b.v)[0];
  const gap = Math.round(((TARGET - worst.v) / TARGET) * 100);
  const sorted = [...REG].sort((a, b) => b.v - a.v);
  return (
    <div className={`p13-cr${after ? " is-after" : ""}`}>
      <div className="p13-cr__sw" role="group" aria-label="Dashboard version">
        <button type="button" aria-pressed={!after} onClick={() => setAfter(false)}>
          Before
        </button>
        <button type="button" aria-pressed={after} onClick={() => setAfter(true)}>
          After redesign
        </button>
        <i aria-hidden />
      </div>
      <div className="p13-cr__body">
        <div className="p13-cr__dash" key={String(after)}>
          {after ? (
            <>
              <p className="p13-cr__head">
                <b>
                  {below.length} of {REG.length} regions are below target.
                </b>{" "}
                {worst.k} is furthest off, {gap}% short.
              </p>
              <div className="p13-cr__hbars">
                {sorted.map((r, i) => (
                  <div
                    key={r.k}
                    className={r.v < TARGET ? "is-low" : undefined}
                    style={{ ["--i" as string]: i }}
                  >
                    <span>{r.k}</span>
                    <span className="tr">
                      <i style={{ width: `${r1((r.v / 140) * 100)}%` }} />
                      <em style={{ left: `${r1((TARGET / 140) * 100)}%` }} />
                    </span>
                    <b>{r.v}</b>
                  </div>
                ))}
              </div>
              <p className="p13-fine">
                Revenue by region, ₹ lakh. Dashed line: target {TARGET}. Sample data.
              </p>
            </>
          ) : (
            <>
              <div className="p13-cr__soup">
                {["Rev", "GM%", "AOV", "MoM", "YoY", "Units", "NPS", "CAC", "Churn"].map((k, i) => (
                  <span key={k} style={{ background: RAINBOW[i % 5] }}>
                    {k}
                  </span>
                ))}
              </div>
              <div className="p13-cr__vbars">
                {REG.map((r, i) => (
                  <div key={r.k} style={{ ["--i" as string]: i }}>
                    <i
                      style={{
                        height: `${r1(((r.v - 85) / (135 - 85)) * 100)}%`,
                        background: RAINBOW[i],
                      }}
                    />
                    <span>{r.k}</span>
                  </div>
                ))}
                <span className="ax">85</span>
              </div>
              {SINS.map((s, i) => (
                <span key={s} className={`p13-pin p${i}`}>
                  {i + 1}
                </span>
              ))}
            </>
          )}
        </div>
        <ol className="p13-cr__notes" aria-live="polite">
          {(after
            ? [
                "Axis from zero, bars sorted",
                "One colour for the problem, grey for the rest",
                "Target line on every bar",
                "A headline that says what to look at",
              ]
            : SINS
          ).map((s, i) => (
            <li key={s} style={{ ["--i" as string]: i }}>
              <span>{after ? <Check aria-hidden /> : i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ───────── Forecast → decision memo ───────── */
const BASE = 8000;
const CAP = 12000;
const X = (t: number) => Math.round(40 + t * 45);
const Y = (v: number) => Math.round(230 - ((Math.min(v, 22000) - 6000) / 16000) * 210);
function Forecast() {
  const [g, setG] = useState(4);
  const [lead, setLead] = useState(4);
  const ts = Array.from({ length: 13 }, (_, t) => t);
  const med = ts.map((t) => BASE * Math.pow(1 + g / 100, t));
  const up = med.map((v, t) => v * (1 + t * 0.025));
  const lo = med.map((v, t) => v * (1 - t * 0.025));
  const crossMed = med.findIndex((v) => v >= CAP);
  const crossUp = up.findIndex((v) => v >= CAP);
  const start = crossUp === -1 ? -1 : Math.max(0, crossUp - lead);
  const band =
    ts.map((t) => `${X(t)},${Y(up[t])}`).join(" ") +
    " " +
    [...ts]
      .reverse()
      .map((t) => `${X(t)},${Y(lo[t])}`)
      .join(" ");
  const medLine = ts.map((t) => `${X(t)},${Y(med[t])}`).join(" ");
  const verdict = crossUp === -1 ? "hold" : start === 0 ? "now" : "plan";
  return (
    <div className="p13-fc">
      <div className="p13-fc__chart">
        <div className="p13-fc__ctl">
          <label>
            <span>
              Monthly demand growth <b>{g}%</b>
            </span>
            <input
              type="range"
              min={0}
              max={6}
              step={0.5}
              value={g}
              onChange={(e) => setG(Number(e.target.value))}
            />
          </label>
          <label>
            <span>
              Months to open a warehouse <b>{lead}</b>
            </span>
            <input
              type="range"
              min={2}
              max={6}
              step={1}
              value={lead}
              onChange={(e) => setLead(Number(e.target.value))}
            />
          </label>
        </div>
        <svg viewBox="0 0 600 280" role="img" aria-label="Demand forecast against capacity">
          {[8000, 12000, 16000, 20000].map((v) => (
            <g key={v}>
              <line x1="40" x2="580" y1={Y(v)} y2={Y(v)} className="gl" />
              <text x="34" y={Y(v) + 4} className="yl">
                {v / 1000}k
              </text>
            </g>
          ))}
          <polygon points={band} className="band" />
          <polyline points={medLine} className="med" />
          <line x1="40" x2="580" y1={Y(CAP)} y2={Y(CAP)} className="cap" />
          <text x="578" y={Y(CAP) - 8} className="capl">
            capacity 12k
          </text>
          {crossUp !== -1 ? (
            <g className="mk" key={`u${crossUp}`}>
              <line x1={X(crossUp)} x2={X(crossUp)} y1="20" y2="230" />
              <circle cx={X(crossUp)} cy={Y(CAP)} r="8" />
            </g>
          ) : null}
          {start !== -1 ? (
            <g className="st" key={`s${start}`}>
              <path d={`M${X(start)} 258 l-6 10 h12 Z`} />
              <text x={X(start)} y="279">
                start
              </text>
            </g>
          ) : null}
          {ts.map((t) =>
            t % 3 === 0 ? (
              <text key={t} x={X(t)} y="252" className="xl">
                M{t}
              </text>
            ) : null,
          )}
        </svg>
        <p className="p13-fine">
          Simulated orders per month. The band widens because further months are less certain.
        </p>
      </div>
      <article className={`p13-memo is-${verdict}`} aria-live="polite">
        <header>
          <small>Decision memo</small>
          <b>Do we need a second warehouse?</b>
        </header>
        <dl>
          <div>
            <dt>Forecast</dt>
            <dd>
              {crossMed === -1
                ? "Median demand stays under capacity for 12 months."
                : `Median demand reaches capacity in month ${crossMed}.`}
            </dd>
          </div>
          <div>
            <dt>Risk</dt>
            <dd>
              {crossUp === -1
                ? "Even the high case stays under capacity."
                : `In the high case, capacity runs out in month ${crossUp}.`}
            </dd>
          </div>
          <div>
            <dt>Lead time</dt>
            <dd>{lead} months to open.</dd>
          </div>
        </dl>
        <div className="p13-memo__rec" key={`${verdict}${start}`}>
          <small>Recommendation</small>
          <b>
            {verdict === "hold"
              ? "Hold. Review the forecast next quarter."
              : verdict === "now"
                ? "Start now. We are already inside the lead time."
                : `Commit by month ${start}.`}
          </b>
        </div>
        <span className="p13-memo__stamp" key={`st${verdict}`}>
          {verdict === "hold" ? "Hold" : verdict === "now" ? "Act now" : "Plan"}
        </span>
      </article>
    </div>
  );
}

/* ───────── Signatures, capstone, outcomes, formats, next ───────── */
function Signatures() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p13-sig${seen ? " is-in" : ""}`}>
      {p.signature.map((s, i) => (
        <article key={s.title} className={`c${i}`} style={{ ["--i" as string]: i }}>
          <span>{pad(i + 1)}</span>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
        </article>
      ))}
    </div>
  );
}
function Capstone() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const parts = ["Dashboard", "Forecasting model", "Decision memo", "Capability plan"];
  return (
    <div ref={ref} className={`p13-cap${seen ? " is-in" : ""}`}>
      <div>
        <span className="p13-k is-light">Capstone</span>
        <h2 className="p13-h2 is-light">
          A decision-intelligence <em>system.</em>
        </h2>
        <p className="p13-cap__body">{p.capstone.body}</p>
        <ol className="p13-cap__proj">
          {p.projects.map((x, i) => (
            <li key={x} style={{ ["--i" as string]: i }}>
              <span>{pad(i + 1)}</span>
              {x}
            </li>
          ))}
        </ol>
      </div>
      <div className="p13-pile" aria-hidden>
        {parts.map((x, i) => (
          <div key={x} className={`p13-pile__s s${i}`} style={{ ["--i" as string]: i }}>
            <small>{pad(i + 1)}</small>
            <b>{x}</b>
            <span className="ln" />
            <span className="ln is-s" />
          </div>
        ))}
        <span className="p13-stk s3">one real decision</span>
      </div>
    </div>
  );
}
function Outcomes() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p13-out${seen ? " is-in" : ""}`}>
      <ul>
        {p.outcomes.map((o, i) => (
          <li key={o} style={{ ["--i" as string]: i }}>
            <span className="p13-out__ok">
              <Check aria-hidden />
            </span>
            <b>{o}</b>
          </li>
        ))}
      </ul>
      <div className="p13-out__as" id="assessment">
        <span className="p13-k">How it is assessed</span>
        {d.assessment.map((x) => (
          <div key={x.method}>
            <b>{x.method}</b>
            <p>{x.body}</p>
          </div>
        ))}
        <p className="p13-fine">{d.mentorship}</p>
      </div>
    </div>
  );
}
function Formats() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p13-fmt${seen ? " is-in" : ""}`}>
      {formatsFor(p).map((f, i) => (
        <article key={f.id} style={{ ["--i" as string]: i }}>
          <small>Format {pad(i + 1)}</small>
          <h3>{f.name}</h3>
          <b>{f.duration}</b>
          <p>{f.description}</p>
          <Price fee={f.fee} founding={f.founding} />
          {i === 1 ? (
            <SLink href="/school/enterprise#custom" className="sc-btn sc-btn--dark sc-btn--sm">
              Enterprise L&D <ArrowRight aria-hidden />
            </SLink>
          ) : null}
        </article>
      ))}
      <ol className="p13-fmt__ph">
        {d.structure.map((s, i) => (
          <li key={s.phase} style={{ ["--i" as string]: i }}>
            <span>{pad(i + 1)}</span>
            <b>{s.phase}</b>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
const NEXT = [
  "up-data-science-business-analytics",
  "exec-ai-leadership-digital-transformation",
  "prof-ai-engineering-application-development",
];
function NextSteps() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p13-next${seen ? " is-in" : ""}`}>
      {NEXT.map((s, i) => {
        const r = programmeBySlug(s)!;
        return (
          <SLink
            key={s}
            href={`/school/programmes/${s}`}
            className="p13-nx"
            style={{ ["--i" as string]: i }}
          >
            <img src={photo(r)} alt="" loading="lazy" />
            <span>
              <small>{["Earlier in the path", "For your leaders", "For your engineers"][i]}</small>
              <b>{r.title}</b>
            </span>
            <ArrowUpRight aria-hidden />
          </SLink>
        );
      })}
    </div>
  );
}

export function DataDecisionPage() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const faqs = [
    { q: "Who is this programme for?", a: p.whoShouldApply },
    { q: "What do I need before I start?", a: p.prerequisites },
    { q: "How is it delivered?", a: d.delivery },
    { q: "What does it cost?", a: FEES.text },
    ...d.faqs,
  ];
  return (
    <div className="ab p13 sc-noar">
      <Hero />

      <section className="p13-sec is-paper" id="overview">
        <div className="sc-container p13-ov">
          <div>
            <span className="p13-k">Overview</span>
            <h2 className="p13-h2">
              Most organisations have data. <em>Few decide with it.</em>
            </h2>
            {p.overview.map((o) => (
              <p key={o} className="p13-ov__p">
                {o}
              </p>
            ))}
            <p className="p13-ov__why">{p.whyNow}</p>
          </div>
          <div>
            <span className="p13-k">The chain every analysis follows</span>
            <Chain />
            <ul className="p13-areas">
              {p.areas.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="p13-sec is-deep" id="curriculum">
        <div className="sc-container">
          <div className="p13-head">
            <div>
              <span className="p13-k is-light">Curriculum</span>
              <h2 className="p13-h2 is-light">
                Start in the spreadsheet. <em>End in the boardroom.</em>
              </h2>
            </div>
            <p className="is-light">
              {p.prerequisites} Four modules, one sheet each. Switch tabs to open a module.
            </p>
          </div>
          <Workbook />
        </div>
      </section>

      <section className="p13-sec is-sun" id="critique">
        <div className="sc-container">
          <div className="p13-head">
            <div>
              <span className="p13-k">Try it · {p.signature[1].title}</span>
              <h2 className="p13-h2">
                Same data. <em>Better dashboard.</em>
              </h2>
            </div>
            <p>{p.signature[1].body} Flip between the two and read what changed.</p>
          </div>
          <Critique />
        </div>
      </section>

      <section className="p13-sec is-grid" id="forecast">
        <div className="sc-container">
          <div className="p13-head">
            <div>
              <span className="p13-k">Try it · {p.signature[2].title}</span>
              <h2 className="p13-h2">
                Forecast it, <em>then decide.</em>
              </h2>
            </div>
            <p>{p.signature[2].body} Move the assumptions and watch the memo rewrite itself.</p>
          </div>
          <Forecast />
        </div>
      </section>

      <section className="p13-sec is-paper" id="experiences">
        <div className="sc-container">
          <div className="p13-head">
            <div>
              <span className="p13-k">Signature experiences</span>
              <h2 className="p13-h2">
                Your problems, <em>worked properly.</em>
              </h2>
            </div>
            <p>{d.appliedLearning}</p>
          </div>
          <Signatures />
          <div className="p13-tools">
            <span className="p13-k">Fields pane · tools you’ll use</span>
            <ul>
              {p.tools.map((t, i) => (
                <li key={t} style={{ ["--i" as string]: i }}>
                  <span>{["Σ", "▦", "◔", "λ", "↗", "✦"][i % 6]}</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="p13-sec is-deep" id="capstone">
        <div className="sc-container">
          <Capstone />
        </div>
      </section>

      <section className="p13-sec is-paper" id="outcomes">
        <div className="sc-container">
          <div className="p13-head">
            <div>
              <span className="p13-k">Outcomes</span>
              <h2 className="p13-h2">
                What you can <em>do on Monday.</em>
              </h2>
            </div>
          </div>
          <Outcomes />
        </div>
      </section>

      <section className="p13-sec is-grid" id="formats">
        <div className="sc-container">
          <div className="p13-head">
            <div>
              <span className="p13-k">Formats</span>
              <h2 className="p13-h2">
                Join a cohort, <em>or bring your team.</em>
              </h2>
            </div>
            <p>{d.eligibility}</p>
          </div>
          <Formats />
        </div>
      </section>

      <section className="p13-sec is-deep" id="careers">
        <div className="sc-container">
          <div className="p13-head">
            <div>
              <span className="p13-k is-light">Where it leads</span>
              <h2 className="p13-h2 is-light">
                The people <em>decisions depend on.</em>
              </h2>
            </div>
            <p className="is-light">
              Outcomes depend on your experience and employer; none are guaranteed.
            </p>
          </div>
          <div className="p13-car">
            {p.careers.map((c, i) => (
              <div key={c} style={{ ["--i" as string]: i }}>
                <span>{pad(i + 1)}</span>
                <b>{c}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="p13-sec is-paper" id="faq">
        <div className="sc-container p13-faq">
          <div>
            <span className="p13-k">Questions</span>
            <h2 className="p13-h2">
              Frequently <em>asked.</em>
            </h2>
            <p className="p13-disc">{DISCLOSURE.short}</p>
          </div>
          <FAQ items={faqs} />
        </div>
      </section>

      <section className="p13-sec is-orange" id="apply">
        <div className="sc-container p13-apply">
          <div>
            <span className="p13-k is-light">Apply · founding cohort</span>
            <h2 className="p13-h2 is-light">
              Bring a decision. <em>Leave with evidence.</em>
            </h2>
            <p className="p13-apply__lead">
              Applications are open for the founding cohort, from ₹2,850. Apply now, or start an enterprise conversation for your team.
            </p>
            <SLink href="/school/enterprise#enquire" className="sc-btn sc-btn--ghost">
              Enterprise enquiry <ArrowRight aria-hidden />
            </SLink>
          </div>
          <div className="p13-form">
            <AdmissionsEnquiryForm programme={p.slug} />
          </div>
        </div>
      </section>

      <section className="p13-sec is-grid" id="next">
        <div className="sc-container">
          <div className="p13-head">
            <div>
              <span className="p13-k">Keep exploring</span>
              <h2 className="p13-h2">
                Related <em>programmes.</em>
              </h2>
            </div>
          </div>
          <NextSteps />
          <div className="p13-fb">
            <PageFeedback id={`programme:${p.slug}`} />
          </div>
        </div>
      </section>
    </div>
  );
}
