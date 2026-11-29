import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, RotateCcw } from "lucide-react";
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
 * Programme 11 · Executive & Enterprise · AI Leadership & Digital Transformation.
 * For CXOs, directors and founders. Built as a strategy war-room.
 * Prefix .p11-. Illustrative copy: CONTENT_REVIEW.md §28.11.
 */
const SLUG = "exec-ai-leadership-digital-transformation";
const pad = (n: number) => String(n).padStart(2, "0");
function useReady(ms = 80) {
  const [r, setR] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setR(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return r;
}

/* ───────── Hero: an AI opportunity matrix, bubbles settling into quadrants ───────── */
const OPPS = [
  { k: "Invoice triage", x: 78, y: 22, s: 54, q: "win" },
  { k: "Support copilot", x: 66, y: 34, s: 64, q: "win" },
  { k: "Demand forecasting", x: 40, y: 18, s: 70, q: "bet" },
  { k: "Contract review", x: 82, y: 58, s: 44, q: "quick" },
  { k: "Autonomous pricing", x: 22, y: 30, s: 50, q: "bet" },
  { k: "Meeting notes", x: 74, y: 80, s: 36, q: "quick" },
  { k: "Chatbot on home page", x: 28, y: 76, s: 40, q: "skip" },
];
function Matrix() {
  return (
    <div className="p11-mx" aria-hidden>
      <span className="p11-mx__ax is-y">Business value →</span>
      <span className="p11-mx__ax is-x">Feasibility now →</span>
      <div className="p11-mx__grid">
        <i className="q bet">
          <b>Big bets</b>
        </i>
        <i className="q win">
          <b>Do now</b>
        </i>
        <i className="q skip">
          <b>Avoid</b>
        </i>
        <i className="q quick">
          <b>Quick wins</b>
        </i>
        {OPPS.map((o, i) => (
          <span
            key={o.k}
            className={`p11-bub is-${o.q}`}
            style={{
              left: `${o.x}%`,
              top: `${o.y}%`,
              width: o.s * 1.7,
              ["--i" as string]: i,
            }}
          >
            {o.k}
          </span>
        ))}
      </div>
      <span className="p11-mx__note">Sample portfolio</span>
    </div>
  );
}
function Hero() {
  const ready = useReady();
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const fs = formatsFor(p);
  return (
    <section className={`p11-hero${ready ? " is-ready" : ""}`} aria-labelledby="p11-h">
      <div className="sc-container p11-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <SLink href="/school/academics/executive-enterprise">{d.shortName}</SLink>
            <span>/</span>
            <span aria-current="page">Programme {p.n}</span>
          </nav>
          <span className="p11-tag">Executive programme · for CXOs, directors & founders</span>
          <h1 id="p11-h" className="p11-hero__title">
            <span className="ln">
              <span>Lead the AI</span>
            </span>
            <span className="ln">
              <span>transformation,</span>
            </span>
            <span className="ln">
              <em>not just approve it.</em>
            </span>
          </h1>
          <p className="p11-hero__name">{p.title}</p>
          <p className="p11-hero__lead">{p.short}</p>
          <div className="p11-hero__btns">
            <SLink href="#apply" className="sc-btn sc-btn--primary">
              Apply now <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#readiness" className="sc-btn sc-btn--ghost">
              Score your readiness <ArrowRight aria-hidden />
            </SLink>
          </div>
          <dl className="p11-hero__stats">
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
              <dt>boardroom & review</dt>
            </div>
          </dl>
        </div>
        <Matrix />
      </div>
    </section>
  );
}

/* ───────── Hype vs reality: flip cards from module 01 ───────── */
const HYPE = [
  {
    h: "“AI will replace the team.”",
    r: "It changes tasks inside roles. Redesigning work is the leadership job.",
  },
  {
    h: "“Buy one platform and we’re done.”",
    r: "Most value comes from data, process and adoption, not the licence.",
  },
  {
    h: "“The pilot worked, so scale it.”",
    r: "Pilots hide cost, edge cases and change effort. Plan production separately.",
  },
  { h: "“Our data is ready.”", r: "Usually it isn’t. Data readiness is a programme of its own." },
];
function HypeCards() {
  const [flip, setFlip] = useState<number[]>([]);
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p11-hype${seen ? " is-in" : ""}`}>
      {HYPE.map((c, i) => {
        const on = flip.includes(i);
        return (
          <button
            key={c.h}
            type="button"
            className={`p11-flip${on ? " is-on" : ""}`}
            style={{ ["--i" as string]: i }}
            aria-pressed={on}
            onClick={() => setFlip((f) => (on ? f.filter((x) => x !== i) : [...f, i]))}
          >
            <span className="p11-flip__in">
              <span className="p11-flip__f">
                <small>Hype</small>
                <b>{c.h}</b>
                <em>Tap for reality</em>
              </span>
              <span className="p11-flip__b">
                <small>Reality</small>
                <b>{c.r}</b>
                <em>
                  <RotateCcw aria-hidden /> flip back
                </em>
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ───────── Curriculum: four quarters on a transformation roadmap ───────── */
function Roadmap() {
  const p = programmeBySlug(SLUG)!;
  const [a, setA] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const m = p.modules[a];
  return (
    <div ref={ref} className={`p11-rm${seen ? " is-in" : ""}`}>
      <div className="p11-rm__road" role="tablist" aria-label="Modules">
        <svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden>
          <path d="M0 80 C 160 20, 320 110, 500 60 S 820 10, 1000 50" className="r-base" />
          <path
            d="M0 80 C 160 20, 320 110, 500 60 S 820 10, 1000 50"
            className="r-done"
            pathLength={1}
            style={{ strokeDashoffset: (1 - (a + 1) / p.modules.length).toFixed(3) }}
          />
        </svg>
        {p.modules.map((x, i) => (
          <button
            key={x.title}
            type="button"
            role="tab"
            aria-selected={i === a}
            className={`p11-mile${i === a ? " is-on" : ""}${i < a ? " is-done" : ""}`}
            style={{ ["--i" as string]: i }}
            onClick={() => setA(i)}
            onMouseEnter={() => setA(i)}
          >
            <small>Q{i + 1}</small>
            <b>{x.title}</b>
          </button>
        ))}
      </div>
      <article className="p11-rm__card" key={m.title} role="tabpanel" aria-live="polite">
        <div>
          <span className="p11-k">Module {pad(a + 1)}</span>
          <h3>{m.title}</h3>
          <p className="p11-rm__out">{m.outcome}.</p>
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

/* ───────── Readiness radar: rate six dimensions, see the shape ───────── */
const DIMS = ["Strategy", "Data", "Talent", "Technology", "Governance", "Culture"];
const ADVICE: Record<string, string> = {
  Strategy:
    "Start with opportunity mapping: tie AI to three business outcomes before buying anything.",
  Data: "Fund data readiness first. Every use case will depend on it.",
  Talent: "Build a small cross-functional team before scaling pilots.",
  Technology: "Decide build, buy or partner per use case, not once for the whole company.",
  Governance: "Write the governance charter now; it is cheaper before incidents than after.",
  Culture: "Show leaders real systems working and failing; demystify before you mandate.",
};
function Readiness() {
  const [v, setV] = useState([3, 2, 2, 3, 1, 2]);
  const n = DIMS.length;
  const pt = (i: number, r: number) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [Math.round(160 + Math.cos(a) * r * 26), Math.round(160 + Math.sin(a) * r * 26)];
  };
  const poly = v.map((r, i) => pt(i, r).join(",")).join(" ");
  const weakest = useMemo(() => DIMS[v.indexOf(Math.min(...v))], [v]);
  const score = Math.round((v.reduce((s, x) => s + x, 0) / (n * 5)) * 100);
  return (
    <div className="p11-rd">
      <div className="p11-rd__viz">
        <svg viewBox="0 0 320 320" role="img" aria-label={`Readiness ${score}%`}>
          {[1, 2, 3, 4, 5].map((r) => (
            <polygon
              key={r}
              points={DIMS.map((_, i) => pt(i, r).join(",")).join(" ")}
              className="rd-ring"
            />
          ))}
          {DIMS.map((_, i) => {
            const [x, y] = pt(i, 5);
            return <path key={i} d={`M160 160 L${x} ${y}`} className="rd-spoke" />;
          })}
          <polygon points={poly} className="rd-shape" />
          {v.map((r, i) => {
            const [x, y] = pt(i, r);
            return <circle key={i} cx={x} cy={y} r="7" className="rd-dot" />;
          })}
          {DIMS.map((k, i) => {
            const [x, y] = pt(i, 6.1);
            return (
              <text key={k} x={x} y={y + 4} className="rd-lab">
                {k}
              </text>
            );
          })}
        </svg>
        <div className="p11-rd__score">
          <b>{score}%</b>
          <small>readiness</small>
        </div>
      </div>
      <div className="p11-rd__ctl">
        {DIMS.map((k, i) => (
          <label key={k}>
            <span>{k}</span>
            <span className="p11-rd__pips" role="radiogroup" aria-label={k}>
              {[1, 2, 3, 4, 5].map((r) => (
                <button
                  key={r}
                  type="button"
                  role="radio"
                  aria-checked={v[i] === r}
                  className={r <= v[i] ? "is-on" : undefined}
                  onClick={() => setV((xs) => xs.map((x, j) => (j === i ? r : x)))}
                >
                  {r}
                </button>
              ))}
            </span>
          </label>
        ))}
        <div className="p11-rd__advice" aria-live="polite">
          <small>Start with your weakest dimension · {weakest}</small>
          <b>{ADVICE[weakest]}</b>
        </div>
        <p className="p11-fine">
          A simplified version of the readiness assessments used in the programme.
        </p>
      </div>
    </div>
  );
}

/* ───────── Signatures, projects, capstone ───────── */
function Signatures() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p11-sig${seen ? " is-in" : ""}`}>
      {p.signature.map((s, i) => (
        <article key={s.title} style={{ ["--i" as string]: i }}>
          <span>{pad(i + 1)}</span>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
        </article>
      ))}
    </div>
  );
}
function Board() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const qs = [
    "What’s the cost if this fails?",
    "Who owns the risk?",
    "How do we measure value?",
    "Why now, not next year?",
  ];
  return (
    <div ref={ref} className={`p11-board${seen ? " is-in" : ""}`}>
      <div className="p11-board__txt">
        <span className="p11-k is-light">Capstone · {p.signature[2].title}</span>
        <h2 className="p11-h2 is-light">
          {p.capstone.title.split(" ").slice(0, 2).join(" ")}{" "}
          <em>{p.capstone.title.split(" ").slice(2).join(" ")}.</em>
        </h2>
        <p>{p.capstone.body}</p>
        <ol className="p11-board__proj">
          {p.projects.map((x, i) => (
            <li key={x} style={{ ["--i" as string]: i }}>
              <span>{pad(i + 1)}</span>
              {x}
            </li>
          ))}
        </ol>
      </div>
      <div className="p11-gantt" aria-hidden>
        <header>
          <b>Your organisation · AI roadmap</b>
          <span>Sample</span>
        </header>
        {[
          ["Governance charter", 0, 2, "g"],
          ["Data foundations", 0, 5, "b"],
          ["Pilot: invoice triage", 1, 3, "c"],
          ["Pilot → production", 3, 6, "c"],
          ["Talent & training", 2, 8, "y"],
          ["Scale portfolio", 5, 8, "g"],
        ].map(([k, s, e, c], i) => (
          <div key={k as string} className="p11-gantt__row" style={{ ["--i" as string]: i }}>
            <span>{k}</span>
            <span className="p11-gantt__tr">
              <i
                className={`is-${c}`}
                style={{
                  left: `${((s as number) / 8) * 100}%`,
                  width: `${(((e as number) - (s as number)) / 8) * 100}%`,
                }}
              />
            </span>
          </div>
        ))}
        <div className="p11-gantt__q">
          {["Q1", "Q2", "Q3", "Q4", "Q5", "Q6", "Q7", "Q8"].map((q) => (
            <span key={q}>{q}</span>
          ))}
        </div>
        {qs.map((q, i) => (
          <span key={q} className={`p11-ask a${i}`} style={{ ["--i" as string]: i }}>
            {q}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────── Outcomes, formats, careers ───────── */
function Outcomes() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p11-out${seen ? " is-in" : ""}`}>
      <ul>
        {p.outcomes.map((o, i) => (
          <li key={o} style={{ ["--i" as string]: i }}>
            <span className="p11-out__seal">
              <Check aria-hidden />
            </span>
            <b>{o}</b>
          </li>
        ))}
      </ul>
      <div className="p11-out__as" id="assessment">
        <span className="p11-k">How it is assessed</span>
        {d.assessment.map((x) => (
          <div key={x.method}>
            <b>{x.method}</b>
            <p>{x.body}</p>
          </div>
        ))}
        <p className="p11-fine">{d.mentorship}</p>
      </div>
    </div>
  );
}
function Formats() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p11-fmt${seen ? " is-in" : ""}`}>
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
      <ol className="p11-fmt__ph">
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
  "prof-ai-engineering-application-development",
  "prof-data-analytics-decision-intelligence",
  "up-business-technology-management",
];
function NextSteps() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p11-next${seen ? " is-in" : ""}`}>
      {NEXT.map((s, i) => {
        const r = programmeBySlug(s)!;
        return (
          <SLink
            key={s}
            href={`/school/programmes/${s}`}
            className="p11-nx"
            style={{ ["--i" as string]: i }}
          >
            <img src={photo(r)} alt="" loading="lazy" />
            <span>
              <small>{i < 2 ? "For your teams" : "For rising leaders"}</small>
              <b>{r.title}</b>
            </span>
            <ArrowUpRight aria-hidden />
          </SLink>
        );
      })}
    </div>
  );
}

export function ExecAILeadershipPage() {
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
    <div className="ab p11 sc-noar">
      <Hero />

      <section className="p11-sec is-cream" id="overview">
        <div className="sc-container p11-ov">
          <div>
            <span className="p11-k">Overview</span>
            <h2 className="p11-h2">
              Read AI claims <em>critically.</em>
            </h2>
            {p.overview.map((o) => (
              <p key={o} className="p11-ov__p">
                {o}
              </p>
            ))}
            <p className="p11-ov__why">{p.whyNow}</p>
          </div>
          <div>
            <span className="p11-k">Module 01 · {p.modules[0].title} · tap a card</span>
            <HypeCards />
          </div>
        </div>
      </section>

      <section className="p11-sec is-navy" id="curriculum">
        <div className="sc-container">
          <div className="p11-head">
            <div>
              <span className="p11-k is-light">Curriculum</span>
              <h2 className="p11-h2 is-light">
                From what AI can do <em>to leading the change.</em>
              </h2>
            </div>
            <p className="is-light">Four modules, in the order a transformation actually runs.</p>
          </div>
          <Roadmap />
        </div>
      </section>

      <section className="p11-sec is-cream" id="readiness">
        <div className="sc-container">
          <div className="p11-head">
            <div>
              <span className="p11-k">Try it · readiness</span>
              <h2 className="p11-h2">
                How ready is <em>your organisation?</em>
              </h2>
            </div>
            <p>Rate six dimensions from 1 to 5. The shape tells you where to start.</p>
          </div>
          <Readiness />
        </div>
      </section>

      <section className="p11-sec is-paper" id="experiences">
        <div className="sc-container">
          <div className="p11-head">
            <div>
              <span className="p11-k">Signature experiences</span>
              <h2 className="p11-h2">
                See it, stress-test it, <em>apply it.</em>
              </h2>
            </div>
            <p>{d.appliedLearning}</p>
          </div>
          <Signatures />
          <div className="p11-tools">
            <span className="p11-k">The leader’s toolkit</span>
            <ul>
              {p.tools.map((t, i) => (
                <li key={t} style={{ ["--i" as string]: i }}>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="p11-sec is-navy" id="capstone">
        <div className="sc-container">
          <Board />
        </div>
      </section>

      <section className="p11-sec is-cream" id="outcomes">
        <div className="sc-container">
          <div className="p11-head">
            <div>
              <span className="p11-k">Outcomes</span>
              <h2 className="p11-h2">
                What you leave <em>able to lead.</em>
              </h2>
            </div>
          </div>
          <Outcomes />
        </div>
      </section>

      <section className="p11-sec is-paper" id="formats">
        <div className="sc-container">
          <div className="p11-head">
            <div>
              <span className="p11-k">Formats</span>
              <h2 className="p11-h2">
                Join a cohort, <em>or bring your team.</em>
              </h2>
            </div>
            <p>{d.eligibility}</p>
          </div>
          <Formats />
        </div>
      </section>

      <section className="p11-sec is-navy" id="careers">
        <div className="sc-container">
          <div className="p11-head">
            <div>
              <span className="p11-k is-light">Where it applies</span>
              <h2 className="p11-h2 is-light">
                The seats <em>where AI gets decided.</em>
              </h2>
            </div>
            <p className="is-light">
              Outcomes depend on your organisation and role; none are guaranteed.
            </p>
          </div>
          <div className="p11-car">
            {p.careers.map((c, i) => (
              <div key={c} style={{ ["--i" as string]: i }}>
                <span>{pad(i + 1)}</span>
                <b>{c}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="p11-sec is-cream" id="faq">
        <div className="sc-container p11-faq">
          <div>
            <span className="p11-k">Questions</span>
            <h2 className="p11-h2">
              Frequently <em>asked.</em>
            </h2>
            <p className="p11-disc">{DISCLOSURE.short}</p>
          </div>
          <FAQ items={faqs} />
        </div>
      </section>

      <section className="p11-sec is-navy" id="apply">
        <div className="sc-container p11-apply">
          <div>
            <span className="p11-k is-light">Apply · founding cohort</span>
            <h2 className="p11-h2 is-light">
              Take a seat <em>at the table.</em>
            </h2>
            <p className="p11-apply__lead">
              Applications are open for the founding cohort, from ₹2,850. Apply now, or start an enterprise conversation for a customised programme.
            </p>
            <SLink href="/school/enterprise#enquire" className="sc-btn sc-btn--ghost">
              Enterprise enquiry <ArrowRight aria-hidden />
            </SLink>
          </div>
          <div className="p11-form">
            <AdmissionsEnquiryForm programme={p.slug} />
          </div>
        </div>
      </section>

      <section className="p11-sec is-paper" id="next">
        <div className="sc-container">
          <div className="p11-head">
            <div>
              <span className="p11-k">Keep exploring</span>
              <h2 className="p11-h2">
                Related <em>programmes.</em>
              </h2>
            </div>
          </div>
          <NextSteps />
          <div className="p11-fb">
            <PageFeedback id={`programme:${p.slug}`} />
          </div>
        </div>
      </section>
    </div>
  );
}
