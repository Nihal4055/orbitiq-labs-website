import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import {
  ACADEMIC_CALENDAR,
  ADMISSIONS_STATUS,
  APPLICATION_STEPS,
  ASSESSMENT_PROCESS,
  FEES,
  SCHOLARSHIPS,
} from "../../content/admissions";
import { DIVISIONS } from "../../content/divisions";
import { PROGRAMMES, programmesByDivision } from "../../content/programmes";
import { Price, SLink } from "../primitives";
import { Label, usePinProgress, useSeen } from "../about/AboutParts";
import { nice, poster } from "../academics/AcadParts";

/**
 * Admissions (/school/admissions) — dedicated sections. Prefix .ad-.
 * Every count is computed from content; every status line comes from content/admissions.ts.
 */
const pad = (n: number) => String(n).padStart(2, "0");

function useReady(ms = 80) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return ready;
}

/* ═════════ 1 · Hero: an envelope opens and the status letter slides out ═════════ */
export function AdmissionsHero() {
  const ready = useReady(120);
  const lines = [
    { k: "Applications", v: "Open · founding cohort", on: true },    { k: "4-month programme", v: "₹4,999 (regular ₹9,999)", on: true },
    { k: "12-month programme", v: "₹14,999 (regular ₹29,999)", on: true },
    { k: "Scholarships", v: "Available", on: true },
    { k: "Industry-partner projects", v: "In every programme", on: true },
  ];
  const stats = [
    { v: DIVISIONS.length, k: "Divisions" },
    { v: PROGRAMMES.length, k: "Programmes" },
    { v: APPLICATION_STEPS.length, k: "Steps to admission" },
    { v: ASSESSMENT_PROCESS.length, k: "Assessment stages" },
  ];
  return (
    <section className={`ad-hero${ready ? " is-ready" : ""}`} aria-labelledby="ad-hero-h">
      <div className="sc-container ad-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <span aria-current="page">Admissions</span>
          </nav>
          <Label light>Admissions</Label>
          <h1 id="ad-hero-h" className="ad-hero__title">
            <span className="ln">
              <span>Begin with</span>
            </span>
            <span className="ln">
              <span>a programme</span>
            </span>
            <span className="ln">
              <em>that fits.</em>
            </span>
          </h1>
          <p className="ad-hero__lead">
            {ADMISSIONS_STATUS.headline} {ADMISSIONS_STATUS.body}
          </p>
          <div className="ad-hero__btns">
            <SLink href="#enquire" className="sc-btn sc-btn--primary">
              Apply now <ArrowRight aria-hidden />
            </SLink>
            <SLink href="/school/academics#finder" className="sc-btn sc-btn--ghost">
              Programme finder <ArrowRight aria-hidden />
            </SLink>
          </div>
          <dl className="ad-hero__stats">
            {stats.map((s) => (
              <div key={s.k}>
                <dd>{pad(s.v)}</dd>
                <dt>{s.k}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="ad-env" aria-label="Admissions status">
          <div className="ad-env__back" aria-hidden />
          <article className="ad-letter">
            <header>
              <span>OrbitIQ Labs School of Applied Intelligence & Research</span>
              <b>Admissions status</b>
            </header>
            <ul>
              {lines.map((l, i) => (
                <li
                  key={l.k}
                  className={l.on ? "is-on" : undefined}
                  style={{ ["--i" as string]: i }}
                >
                  <span>{l.k}</span>
                  <i aria-hidden />
                  <b>{l.v}</b>
                </li>
              ))}
            </ul>
            <p>Admissions will reply with your next steps. The first cohort starts on 1 January 2027.</p>
          </article>
          <div className="ad-env__front" aria-hidden>
            <svg viewBox="0 0 400 260" preserveAspectRatio="none">
              <path d="M0 0 L200 150 L400 0 L400 260 L0 260Z" />
              <path className="ln" d="M0 260 L170 128 M400 260 L230 128" />
            </svg>
            <span className="ad-env__addr">
              <small>To</small>
              <b>Future learner</b>
              <span>Anywhere · online</span>
            </span>
          </div>
          <div className="ad-env__flap" aria-hidden>
            <svg viewBox="0 0 400 160" preserveAspectRatio="none">
              <path d="M0 0 L400 0 L200 150Z" />
            </svg>
          </div>
          <span className="ad-env__stamp" aria-hidden>
            <b>Interest</b>
            <small>open now</small>
          </span>
        </div>
      </div>
    </section>
  );
}

/* ═════════ 2 · Process: a pinned road, the token walks six stations ═════════ */
const STEP_LINKS: { label: string; href: string }[] = [
  { label: "Programme finder", href: "/school/academics#finder" },
  { label: "Who each division is for", href: "#eligibility" },
  { label: "Eligibility by division", href: "#eligibility" },
  { label: "What to prepare", href: "#guidelines" },
  { label: "Assessment process", href: "#assessment" },
  { label: "Questions about decisions", href: "#faq" },
];
const ROAD =
  "M60 40 C 60 140, 340 120, 340 220 S 60 320, 60 420 S 340 520, 340 620 S 60 720, 60 820 S 340 920, 340 1000";
export function ProcessRoad() {
  const wrap = useRef<HTMLDivElement>(null);
  const road = useRef<SVGPathElement>(null);
  const p = usePinProgress(wrap);
  const [pt, setPt] = useState<{ x: number; y: number; len: number } | null>(null);
  const [stations, setStations] = useState<{ x: number; y: number }[]>([]);
  const n = APPLICATION_STEPS.length;
  useEffect(() => {
    const el = road.current;
    if (!el) return;
    const L = el.getTotalLength();
    setStations(
      APPLICATION_STEPS.map((_, i) => {
        const q = el.getPointAtLength((L * (i + 0.5)) / n);
        return { x: Math.round(q.x), y: Math.round(q.y) };
      }),
    );
  }, [n]);
  useEffect(() => {
    const el = road.current;
    if (!el) return;
    const L = el.getTotalLength();
    const q = el.getPointAtLength(L * Math.min(1, Math.max(0, p)));
    setPt({ x: q.x, y: q.y, len: L });
  }, [p, n]);
  const at = Math.min(n - 1, Math.floor(p * n));
  const s = APPLICATION_STEPS[at];
  return (
    <div ref={wrap} className="ad-road" id="process" style={{ ["--n" as string]: n }}>
      <div className="ad-road__stick">
        <div className="ad-road__map">
          <svg viewBox="0 0 400 1040" aria-hidden>
            <path className="ad-road__base" d={ROAD} />
            <path ref={road} className="ad-road__dash" d={ROAD} />
            <path
              className="ad-road__done"
              d={ROAD}
              pathLength={1}
              style={{ strokeDashoffset: 1 - p }}
            />
            {stations.map((q, i) => (
              <g key={i} className={i <= at ? "is-done" : undefined}>
                <circle cx={q.x} cy={q.y} r="30" />
                <text x={q.x} y={q.y + 9}>
                  {pad(i + 1)}
                </text>
              </g>
            ))}
            {pt ? (
              <g
                className="ad-road__token"
                style={{ transform: `translate(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px)` }}
              >
                <circle r="16" />
                <circle r="30" className="ring" />
              </g>
            ) : null}
          </svg>
        </div>
        <div className="ad-road__card" key={s.n}>
          <span className="ad-road__k">
            Step {s.n} <small>of {pad(n)}</small>
          </span>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
          <SLink href={STEP_LINKS[at].href} className="sc-btn sc-btn--dark sc-btn--sm">
            {STEP_LINKS[at].label} <ArrowRight aria-hidden />
          </SLink>
          <ol className="ad-road__mini" aria-label="All steps">
            {APPLICATION_STEPS.map((x, i) => (
              <li key={x.n} className={i === at ? "is-on" : i < at ? "is-done" : undefined}>
                <b>{x.n}</b> {x.title}
              </li>
            ))}
          </ol>
        </div>
      </div>
      {/* Static list for small screens and assistive technology */}
      <ol className="ad-road__list">
        {APPLICATION_STEPS.map((x, i) => (
          <li key={x.n}>
            <b>{x.n}</b>
            <div>
              <h3>{x.title}</h3>
              <p>{x.body}</p>
              <SLink href={STEP_LINKS[i].href}>
                {STEP_LINKS[i].label} <ArrowRight aria-hidden />
              </SLink>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ═════════ 3 · Eligibility: pick who you are, the division card flips in ═════════ */
const BUCKET_W = { short: 34, medium: 100, long: 100 } as const;
export function DivisionPicker() {
  const [active, setActive] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const d = DIVISIONS[active];
  const progs = programmesByDivision(d.slug);
  return (
    <div ref={ref} className={`ad-pick${seen ? " is-in" : ""}`}>
      <div className="ad-pick__tabs" role="tablist" aria-label="Who are you?">
        {DIVISIONS.map((x, i) => (
          <button
            key={x.slug}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls="ad-pick-panel"
            className={i === active ? "is-on" : undefined}
            style={{ ["--i" as string]: i }}
            onClick={() => setActive(i)}
          >
            <small>{x.n}</small>
            <span>{x.audience.split(" · ").slice(0, 2).join(" · ")}</span>
          </button>
        ))}
      </div>
      <div id="ad-pick-panel" role="tabpanel" className="ad-pick__panel" key={d.slug}>
        <figure className="ad-pick__poster">
          <img src={poster(d)} alt={`${nice(d.name)} poster`} />
        </figure>
        <div className="ad-pick__body">
          <span className="ad-pick__n">Division {d.n}</span>
          <h3>{nice(d.name)}</h3>
          <p className="ad-pick__aud">{d.audience}</p>
          <div className="ad-pick__elig">
            <span className="ab-label is-light">Eligibility</span>
            <p>{d.eligibility}</p>
          </div>
          <div className="ad-pick__formats">
            <span className="ab-label is-light">Formats & duration</span>
            {d.formats.map((f, i) => (
              <div key={f.id} className="ad-fmt" style={{ ["--i" as string]: i }}>
                <span className="ad-fmt__name">{f.name}</span>
                <span className="ad-fmt__bar">
                  <i style={{ width: `${BUCKET_W[f.bucket]}%` }} />
                </span>
                <b>{f.duration}</b>
                <Price fee={f.fee} founding={f.founding} className="ad-fmt__price" />
              </div>
            ))}
          </div>
          <div className="ad-pick__foot">
            <span>
              <b>{progs.length}</b> programmes
            </span>
            <SLink
              href={`/school/academics/${d.slug}`}
              className="sc-btn sc-btn--primary sc-btn--sm"
            >
              See the programmes <ArrowRight aria-hidden />
            </SLink>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═════════ 4 · Guidelines (clipboard) + assessment (four gates) ═════════ */
const PREPARE = [
  "Your current stage and academic background",
  "A short statement of why the programme interests you",
  "For technical programmes, any relevant code, projects or coursework",
  "For research programmes, a brief description of your research",
  "For FutureLab, the details of a parent or guardian",
];
export function PrepareClipboard() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`ad-clip${seen ? " is-in" : ""}`}>
      <span className="ad-clip__clamp" aria-hidden />
      <span className="ad-clip__title">Before you apply</span>
      <ul>
        {PREPARE.map((t, i) => (
          <li key={t} style={{ ["--i" as string]: i }}>
            <span className="ad-clip__box" aria-hidden>
              <Check />
            </span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
export function AssessmentGates() {
  const [ref, seen] = useSeen<HTMLOListElement>();
  return (
    <ol ref={ref} className={`ad-gates${seen ? " is-in" : ""}`}>
      {ASSESSMENT_PROCESS.map((a, i) => (
        <li key={a.title} style={{ ["--i" as string]: i }}>
          <span className="ad-gates__n">{pad(i + 1)}</span>
          <div>
            <h3>{a.title}</h3>
            <p>{a.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ═════════ 5 · Fees + calendar: honest blanks, stamped “to be announced” ═════════ */
const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
export function FeesCalendar() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`ad-fc${seen ? " is-in" : ""}`}>
      <article className="ad-tag" id="fees">
        <span className="ad-tag__string" aria-hidden />
        <div className="ad-tag__card">
          <span className="ad-tag__hole" aria-hidden />
          <span className="ab-label">Programme fees</span>
          <b className="ad-tag__price">
            ₹4,999 <i>· 4 months</i>
          </b>
          <b className="ad-tag__price">
            ₹14,999 <i>· 12 months</i>
          </b>
          <h3>
            Founding-cohort <em>fees.</em>
          </h3>
          <p>{FEES.text}</p>
        </div>
      </article>
      <article className="ad-cal" id="calendar">
        <span className="ab-label">Admissions calendar</span>
        <h3>
          First cohort starts <em>1 January 2027.</em>
        </h3>
        <div className="ad-cal__grid" aria-hidden>
          {MONTHS.map((m, i) => (
            <span key={i} style={{ ["--i" as string]: i }}>
              <small>{m}</small>
              <i />
              <i />
              <i />
            </span>
          ))}
          <b className="ad-cal__stamp">1 Jan 2027</b>
        </div>
        <p>{ACADEMIC_CALENDAR.text}</p>
      </article>
    </div>
  );
}

/* ═════════ 6 · Scholarships: four proposed envelopes ═════════ */
export function ScholarshipFan() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`ad-sch${seen ? " is-in" : ""}`}>
      {SCHOLARSHIPS.concepts.map((c, i) => (
        <article key={c.title} className="ad-sch__card" style={{ ["--i" as string]: i }}>
          <span className="ad-sch__seal" aria-hidden>
            {pad(i + 1)}
          </span>
          <span className="ad-sch__s">Available</span>
          <h3>{c.title}</h3>
          <p>{c.body}</p>
        </article>
      ))}
    </div>
  );
}
