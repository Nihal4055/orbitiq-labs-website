import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Camera,
  Cpu,
  FlaskConical,
  Lightbulb,
  LineChart,
  MessageCircle,
  NotebookPen,
  Rocket,
  Sheet,
  Zap,
} from "lucide-react";
import { programmeBySlug, STAGES, formatsFor } from "../content/programmes";
import { divisionBySlug } from "../content/divisions";
import { FEES } from "../content/admissions";
import { DISCLOSURE } from "../content/institution";
import { slotImage } from "../content/slots";
import { FormatFees, SLink } from "../components/primitives";
import { FAQ } from "../components/Interactive";
import { AdmissionsEnquiryForm } from "../components/Forms";
import { PageFeedback } from "../components/Engage";
import { usePinProgress, useSeen } from "../components/about/AboutParts";
import { photo } from "../components/academics/AcadParts";

/**
 * Programme 01 · FutureLab · Science, Technology & Innovation.
 * A dedicated page built as a young scientist's lab notebook. Prefix .p01-.
 * Illustrative copy on this page is listed in CONTENT_REVIEW.md §28.
 */
const SLUG = "futurelab-science-technology-innovation";
const pad = (n: number) => String(n).padStart(2, "0");

function useReady(ms = 80) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return ready;
}

/* ───────── Hero: a notebook page with a lab bench that runs an experiment ───────── */
function LabBench() {
  const ys = [150, 136, 118, 104, 84, 66];
  return (
    <svg className="p01-bench" viewBox="0 0 520 440" aria-hidden>
      <defs>
        <linearGradient id="p01-liq" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb27a" />
          <stop offset="1" stopColor="#e8553a" />
        </linearGradient>
      </defs>
      <rect x="20" y="20" width="230" height="170" rx="12" className="b-board" />
      <path d="M44 160 L44 44 M44 160 L228 160" className="b-axis" />
      <path
        d="M48 150 L80 136 L112 118 L144 104 L176 84 L208 66"
        className="b-plot"
        pathLength={1}
      />
      {[48, 80, 112, 144, 176, 208].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={ys[i]}
          r="5"
          className="b-dot"
          style={{ ["--i" as string]: i }}
        />
      ))}
      <text x="140" y="182" className="b-label">
        time →
      </text>
      <text x="30" y="40" className="b-label is-l">
        temp
      </text>

      <path d="M300 30 H470" className="b-rail" />
      <g className="b-pend">
        <path d="M385 30 V160" className="b-string" />
        <circle cx="385" cy="172" r="18" className="b-bob" />
      </g>
      <path d="M335 175 A 60 60 0 0 0 435 175" className="b-arc" />

      <rect x="10" y="330" width="500" height="22" rx="6" className="b-top" />
      <path d="M40 352 V430 M480 352 V430" className="b-leg" />

      <path
        d="M80 220 H120 V262 L160 322 Q166 330 156 330 H44 Q34 330 40 322 L80 262Z"
        className="b-glass"
      />
      <path
        d="M60 300 L140 300 L156 322 Q160 328 152 328 H48 Q40 328 44 322Z"
        fill="url(#p01-liq)"
      />
      {[0, 1, 2, 3].map((i) => (
        <circle
          key={i}
          cx={78 + i * 14}
          cy="310"
          r={4 + (i % 2) * 2}
          className="b-bubble"
          style={{ ["--i" as string]: i }}
        />
      ))}

      <g className="b-gear g1">
        <circle cx="300" cy="270" r="34" className="b-cog" />
        {Array.from({ length: 8 }, (_, i) => (
          <rect
            key={i}
            x="294"
            y="226"
            width="12"
            height="16"
            rx="3"
            className="b-cog"
            transform={`rotate(${i * 45} 300 270)`}
          />
        ))}
        <circle cx="300" cy="270" r="10" className="b-hub" />
      </g>
      <g className="b-gear g2">
        <circle cx="358" cy="300" r="22" className="b-cog is-2" />
        {Array.from({ length: 6 }, (_, i) => (
          <rect
            key={i}
            x="353"
            y="270"
            width="10"
            height="12"
            rx="3"
            className="b-cog is-2"
            transform={`rotate(${i * 60} 358 300)`}
          />
        ))}
        <circle cx="358" cy="300" r="7" className="b-hub" />
      </g>

      <path d="M400 330 V290 H440 V250" className="b-wire" />
      <circle cx="440" cy="228" r="24" className="b-glow" />
      <path d="M428 232 Q440 212 452 232" className="b-fil" />
      <circle cx="440" cy="226" r="20" className="b-glass" />
      <rect x="432" y="246" width="16" height="10" rx="2" className="b-base" />
      <rect x="388" y="316" width="24" height="14" rx="3" className="b-batt" />
    </svg>
  );
}

function Hero() {
  const ready = useReady();
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const f = formatsFor(p)[0];
  const topics = p.modules.reduce((n, m) => n + m.topics.length, 0);
  const tabs = [
    { v: pad(p.modules.length), k: "modules" },
    { v: String(topics), k: "topics" },
    { v: pad(p.projects.length + 1), k: "projects" },
    { v: "4·12", k: "months" },
  ];
  return (
    <section className={`p01-hero${ready ? " is-ready" : ""}`} aria-labelledby="p01-h">
      <div className="sc-container p01-hero__grid">
        <div className="p01-hero__copy">
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <SLink href="/school/academics/futurelab">{d.shortName}</SLink>
            <span>/</span>
            <span aria-current="page">Programme {p.n}</span>
          </nav>
          <span className="p01-kicker">OrbitIQ FutureLab · for school learners</span>
          <h1 id="p01-h" className="p01-hero__title">
            <span className="ln">
              <span>Ask why.</span>
            </span>
            <span className="ln">
              <span>Test it.</span>
            </span>
            <span className="ln">
              <em>Build what comes next.</em>
            </span>
          </h1>
          <p className="p01-hero__name">{p.title}</p>
          <p className="p01-hero__lead">{p.short}</p>
          <div className="p01-hero__btns">
            <SLink href="#apply" className="sc-btn sc-btn--primary">
              Apply now <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#method" className="sc-btn sc-btn--ghost">
              See the five modules <ArrowRight aria-hidden />
            </SLink>
          </div>
        </div>

        <div className="p01-book">
          <span className="p01-book__spiral" aria-hidden>
            {Array.from({ length: 11 }, (_, i) => (
              <i key={i} />
            ))}
          </span>
          <div className="p01-book__page">
            <header>
              <b>Experiment no. 01</b>
              <span>Does the warm drink cool faster in a steel or a paper cup?</span>
            </header>
            <LabBench />
            <span className="p01-book__note n1">fair test ✓</span>
            <span className="p01-book__note n2">controls: same water, same room</span>
          </div>
          <ul className="p01-book__tabs">
            {tabs.map((t, i) => (
              <li key={t.k} style={{ ["--i" as string]: i }}>
                <b>{t.v}</b>
                <span>{t.k}</span>
              </li>
            ))}
          </ul>
          <figure className="p01-book__photo">
            <img src={photo(p)} alt="A young learner at work on an experiment" />
            <span className="p01-tape" aria-hidden />
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ───────── Overview: the inside cover of the notebook ───────── */
function Overview() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <section className="p01-ov" id="overview">
      <div ref={ref} className={`sc-container p01-ov__grid${seen ? " is-in" : ""}`}>
        <div className="p01-lined">
          <span className="p01-lined__k">What this programme is</span>
          {p.overview.map((o) => (
            <p key={o}>{o}</p>
          ))}
          <p className="p01-lined__aim">
            <b>The aim</b> {d.intro[1]}
          </p>
        </div>
        <div className="p01-stickies">
          <article className="p01-sticky is-a">
            <span>Why now</span>
            <p>{p.whyNow}</p>
          </article>
          <article className="p01-sticky is-b" id="who">
            <span>Who it is for</span>
            <p>{p.whoShouldApply}</p>
            <small>
              {p.stages.map((s) => STAGES[s]).join(", ")} · typically Grades 6–10 · any background
            </small>
          </article>
          <article className="p01-sticky is-c">
            <span>No experience needed</span>
            <p>{p.prerequisites}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ───────── Curriculum: the five modules as the scientific method, a loop ───────── */
const STEP = ["Question", "Measure", "Explain", "Explore", "Invent"];
const ICON = [FlaskConical, LineChart, Cpu, Zap, Lightbulb];
function MethodLoop() {
  const p = programmeBySlug(SLUG)!;
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const n = p.modules.length;
  useEffect(() => {
    if (!seen || held) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % n), 4500);
    return () => window.clearInterval(t);
  }, [seen, held, n]);
  const R = 190;
  const pts = p.modules.map((_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return { x: Math.round(250 + R * Math.cos(a)), y: Math.round(250 + R * Math.sin(a)) };
  });
  const m = p.modules[active];
  const pick = (i: number) => {
    setHeld(true);
    setActive(i);
  };
  return (
    <div ref={ref} className={`p01-loop${seen ? " is-in" : ""}`}>
      <div className="p01-loop__wheel">
        <svg viewBox="0 0 500 500" aria-hidden>
          <circle cx="250" cy="250" r={R} className="w-track" />
          <circle
            cx="250"
            cy="250"
            r={R}
            className="w-prog"
            pathLength={1}
            style={{ strokeDashoffset: (1 - (active + 1) / n).toFixed(3) }}
          />
          <g className="w-needle" style={{ rotate: `${(active / n) * 360}deg` }}>
            <path d="M250 250 L250 92" />
            <circle cx="250" cy="250" r="10" />
          </g>
        </svg>
        {pts.map((pt, i) => {
          const I = ICON[i];
          return (
            <button
              key={STEP[i]}
              type="button"
              className={`p01-stn${i === active ? " is-on" : ""}${i < active ? " is-done" : ""}`}
              style={{
                left: `${(pt.x / 500) * 100}%`,
                top: `${(pt.y / 500) * 100}%`,
                ["--i" as string]: i,
              }}
              aria-pressed={i === active}
              aria-label={`Module ${i + 1}: ${p.modules[i].title}`}
              onClick={() => pick(i)}
            >
              <I aria-hidden />
              <span>{STEP[i]}</span>
            </button>
          );
        })}
        <div className="p01-loop__hub" key={active}>
          <small>Module {pad(active + 1)}</small>
          <b>{STEP[active]}</b>
        </div>
      </div>
      <article className="p01-loop__card" key={m.title} aria-live="polite">
        <span className="p01-loop__n">
          {pad(active + 1)}
          <small>/ {pad(n)}</small>
        </span>
        <h3>{m.title}</h3>
        <p className="p01-loop__out">
          <small>By the end you can</small>
          {m.outcome.toLowerCase()}.
        </p>
        <span className="p01-loop__k">Inside this module</span>
        <ul>
          {m.topics.map((t, i) => (
            <li key={t} style={{ ["--i" as string]: i }}>
              <i aria-hidden>{String.fromCharCode(97 + i)}</i>
              {t}
            </li>
          ))}
        </ul>
        <div className="p01-loop__dots" aria-hidden>
          {p.modules.map((_, i) => (
            <i key={i} className={i === active ? "is-on" : undefined} />
          ))}
        </div>
      </article>
    </div>
  );
}

/* ───────── The kit: tools laid out on the bench + the learning mix as test tubes ───────── */
const TOOL_ICON = [NotebookPen, Cpu, Box, Sheet, Zap, Camera];
function Kit() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const tubeColor = ["#e8553a", "#f0c987", "#7fb7a4", "#b5452e"];
  return (
    <div ref={ref} className={`p01-kit${seen ? " is-in" : ""}`}>
      <div className="p01-tray">
        <span className="p01-k">In the kit</span>
        <ul>
          {p.tools.map((t, i) => {
            const I = TOOL_ICON[i % TOOL_ICON.length];
            return (
              <li key={t} style={{ ["--i" as string]: i }}>
                <span className="p01-tray__ic">
                  <I aria-hidden />
                </span>
                <b>{t}</b>
              </li>
            );
          })}
        </ul>
        <p className="p01-tray__foot">
          Everyday materials and free tools. Nothing expensive to buy.
        </p>
      </div>
      <div className="p01-tubes">
        <span className="p01-k">How the time is spent · approximate</span>
        <div
          className="p01-tubes__rack"
          role="img"
          aria-label={p.mix.map((m) => `${m.label} ${m.value}%`).join(", ")}
        >
          {p.mix.map((m, i) => (
            <div key={m.label} className="p01-tube" style={{ ["--i" as string]: i }}>
              <b>{m.value}%</b>
              <span className="p01-tube__glass">
                <i style={{ height: `${m.value * 1.6}%`, background: tubeColor[i] }}>
                  <em />
                  <em />
                </i>
              </span>
              <small>{m.label}</small>
            </div>
          ))}
          <span className="p01-tubes__stand" aria-hidden />
        </div>
      </div>
    </div>
  );
}

/* ───────── Signature experiences: three polaroids taped to the page ───────── */
function Experiences() {
  const p = programmeBySlug(SLUG)!;
  const imgs = ["experiment", "idea1", "sc1"];
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p01-pols${seen ? " is-in" : ""}`}>
      {p.signature.map((s, i) => {
        const src = slotImage(imgs[i]);
        return (
          <figure key={s.title} className="p01-pol" style={{ ["--i" as string]: i }}>
            <span className="p01-tape" aria-hidden />
            <div className="p01-pol__img">
              {src ? <img src={src} alt="" loading="lazy" /> : null}
            </div>
            <figcaption>
              <b>{s.title}</b>
              <span>{s.body}</span>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

/* ───────── Projects: a pinned lab log, page by page ───────── */
const LOG = [
  {
    q: "Which cup keeps a drink warm for longest?",
    try: "Same water, same room, three different cups. Take the temperature every ten minutes.",
    evidence: "A temperature-over-time graph and a conclusion you can defend.",
    doodle: "graph",
  },
  {
    q: "How loud is my classroom, really?",
    try: "Program a micro:bit to record sound levels through a school day.",
    evidence: "A chart of the day and a suggestion for the quietest time to study.",
    doodle: "wave",
  },
  {
    q: "Can I keep a plant watered while I am away?",
    try: "Sketch, build and test a simple self-watering prototype.",
    evidence: "A one-week test report: what worked, what failed, what you changed.",
    doodle: "plant",
  },
] as const;
function Doodle({ kind }: { kind: string }) {
  if (kind === "graph")
    return (
      <svg viewBox="0 0 200 120" className="p01-doodle" aria-hidden>
        <path d="M14 104 V14 M14 104 H190" />
        <path d="M20 30 C 60 40, 90 70, 186 92" className="d-a" pathLength={1} />
        <path d="M20 30 C 60 60, 110 86, 186 100" className="d-b" pathLength={1} />
      </svg>
    );
  if (kind === "wave")
    return (
      <svg viewBox="0 0 200 120" className="p01-doodle" aria-hidden>
        <path
          d="M10 60 L30 60 L38 30 L46 90 L54 44 L62 76 L70 60 L96 60 L104 20 L112 100 L120 50 L128 70 L136 60 L190 60"
          className="d-a"
          pathLength={1}
        />
      </svg>
    );
  return (
    <svg viewBox="0 0 200 120" className="p01-doodle" aria-hidden>
      <path d="M70 110 H130 L122 70 H78Z" />
      <path d="M100 70 V34" className="d-a" pathLength={1} />
      <path d="M100 50 C 80 44, 74 30, 78 22 C 92 24, 100 36, 100 50Z" className="d-leaf" />
      <path d="M100 42 C 118 36, 126 22, 122 14 C 108 18, 100 28, 100 42Z" className="d-leaf" />
      <path d="M150 30 V80 M146 74 L150 82 L154 74" className="d-b" pathLength={1} />
    </svg>
  );
}
function LabLog() {
  const p = programmeBySlug(SLUG)!;
  const wrap = useRef<HTMLElement>(null);
  const prog = usePinProgress(wrap);
  const n = LOG.length + 1;
  const at = Math.min(n - 1, Math.floor(prog * n));
  return (
    <section ref={wrap} className="p01-log" id="lab-log" style={{ ["--n" as string]: n }}>
      <div className="p01-log__stick">
        <div className="sc-container p01-log__head">
          <div>
            <span className="p01-k is-light">The lab log · example projects</span>
            <h2 className="p01-h2 is-light">
              Three investigations, <em>then an invention.</em>
            </h2>
          </div>
          <p>
            Every project is written up like a real scientist would: the question, what you tried
            and the evidence. Example briefs; they vary by cohort.
          </p>
        </div>
        <div className="p01-log__book">
          {LOG.map((e, i) => (
            <article
              key={e.q}
              className={`p01-leaf${i < at ? " is-turned" : ""}${i === at ? " is-on" : ""}`}
              style={{ ["--i" as string]: i, zIndex: n - i }}
            >
              <header>
                <span>Project {pad(i + 1)}</span>
                <b>{p.projects[i]}</b>
              </header>
              <div className="p01-leaf__body">
                <dl>
                  <div>
                    <dt>The question</dt>
                    <dd className="is-q">{e.q}</dd>
                  </div>
                  <div>
                    <dt>What you try</dt>
                    <dd>{e.try}</dd>
                  </div>
                  <div>
                    <dt>Your evidence</dt>
                    <dd>{e.evidence}</dd>
                  </div>
                </dl>
                <Doodle kind={e.doodle} />
              </div>
            </article>
          ))}
          <article
            className={`p01-leaf is-cap${at === n - 1 ? " is-on" : ""}`}
            style={{ zIndex: 0 }}
          >
            <header>
              <span>Capstone</span>
              <b>{p.capstone.title}</b>
            </header>
            <p className="p01-leaf__cap">{p.capstone.body}</p>
            <SLink href="#showcase" className="sc-btn sc-btn--primary sc-btn--sm">
              The showcase <ArrowRight aria-hidden />
            </SLink>
          </article>
        </div>
        <div className="sc-container p01-log__pager" aria-hidden>
          {Array.from({ length: n }, (_, i) => (
            <i key={i} className={i <= at ? "is-on" : undefined} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Capstone: the invention showcase on stage ───────── */
function Showcase() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const steps = [
    ["Spot", "a small, real problem around you"],
    ["Prototype", "a solution with everyday materials"],
    ["Test", "it with an experiment that proves it works"],
    ["Present", "it live to mentors, peers and families"],
  ];
  return (
    <section className="p01-show" id="showcase">
      <div ref={ref} className={`sc-container p01-show__grid${seen ? " is-in" : ""}`}>
        <div className="p01-stage" aria-hidden>
          <span className="p01-stage__curtain is-l" />
          <span className="p01-stage__curtain is-r" />
          <span className="p01-stage__beam" />
          <span className="p01-stage__inv">
            <Lightbulb />
          </span>
          <span className="p01-stage__floor" />
          {Array.from({ length: 7 }, (_, i) => (
            <i key={i} className="p01-stage__head" style={{ ["--i" as string]: i }} />
          ))}
        </div>
        <div className="p01-show__txt">
          <span className="p01-k is-light">Capstone · {d.structure[3].phase}</span>
          <h2 className="p01-h2 is-light">
            The invention <em>showcase.</em>
          </h2>
          <p className="p01-show__lead">{p.capstone.body}</p>
          <ol>
            {steps.map(([a, b], i) => (
              <li key={a} style={{ ["--i" as string]: i }}>
                <span>{pad(i + 1)}</span>
                <b>{a}</b> {b}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ───────── Outcomes as merit badges + assessment without exams ───────── */
const BADGE_ICON = [FlaskConical, LineChart, MessageCircle, Lightbulb];
function Badges() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p01-badges${seen ? " is-in" : ""}`}>
      <ul className="p01-badges__row">
        {p.outcomes.map((o, i) => {
          const I = BADGE_ICON[i % BADGE_ICON.length];
          return (
            <li key={o} style={{ ["--i" as string]: i }}>
              <span className="p01-badge">
                <svg viewBox="0 0 120 120" aria-hidden>
                  <circle cx="60" cy="60" r="54" className="bd-out" />
                  <circle cx="60" cy="60" r="44" className="bd-in" />
                </svg>
                <I aria-hidden />
              </span>
              <b>{o}</b>
            </li>
          );
        })}
      </ul>
      <div className="p01-report" id="assessment">
        <header>
          <span className="p01-k">How progress is recognised</span>
          <b>No high-stakes exams.</b>
        </header>
        <ol>
          {d.assessment.map((a, i) => (
            <li key={a.method} style={{ ["--i" as string]: i }}>
              <span className="p01-report__stamp">{a.method.split(" ")[0]}</span>
              <div>
                <b>{a.method}</b>
                <p>{a.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ───────── For parents & guardians + the 4-month term ───────── */
function Parents() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const f = formatsFor(p)[0];
  const [ref, seen] = useSeen<HTMLDivElement>();
  const weeks = f.months * 4;
  const per = Math.ceil(weeks / d.structure.length);
  const answers = d.faqs.filter((x) => /replacement|supervised/.test(x.q));
  return (
    <div ref={ref} className={`p01-par${seen ? " is-in" : ""}`}>
      <div className="p01-par__txt">
        <span className="p01-k">For parents & guardians</span>
        <h2 className="p01-h2">
          Safe, supervised, <em>and alongside school.</em>
        </h2>
        <dl>
          <div>
            <dt>Who can join</dt>
            <dd>{d.eligibility}</dd>
          </div>
          <div>
            <dt>How sessions run</dt>
            <dd>{d.delivery}</dd>
          </div>
          {answers.map((a) => (
            <div key={a.q}>
              <dt>{a.q}</dt>
              <dd>{a.a}</dd>
            </div>
          ))}
          <div>
            <dt>Feedback you will see</dt>
            <dd>{d.mentorship}</dd>
          </div>
        </dl>
      </div>
      <div className="p01-term" id="duration">
        <span className="p01-k">
          {f.name} · {f.duration} · week by week
        </span>
        <div className="p01-term__grid">
          {Array.from({ length: weeks }, (_, i) => {
            const ph = Math.min(d.structure.length - 1, Math.floor(i / per));
            return (
              <span key={i} className={`p01-wk ph${ph}`} style={{ ["--i" as string]: i }}>
                <small>W{i + 1}</small>
              </span>
            );
          })}
        </div>
        <ul className="p01-term__key">
          {d.structure.map((s, i) => (
            <li key={s.phase} className={`ph${i}`}>
              <i aria-hidden />
              <b>{s.phase}</b>
              <span>{s.body}</span>
            </li>
          ))}
        </ul>
        <p className="p01-term__note">How the 4-month term runs. {f.description}</p>
        <FormatFees formats={formatsFor(p)} className="is-light" />
      </div>
    </div>
  );
}

/* ───────── Where curiosity leads: a rocket arc through four pathways ───────── */
function Pathways() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p01-path${seen ? " is-in" : ""}`}>
      <svg className="p01-path__line" viewBox="0 0 1000 440" preserveAspectRatio="none" aria-hidden>
        <path d="M0 430 C 220 420, 330 380, 470 280 S 760 90, 1000 40" pathLength={1} />
      </svg>
      <span className="p01-rocket" aria-hidden>
        <Rocket />
      </span>
      {p.careers.map((c, i) => (
        <div key={c} className="p01-star" style={{ ["--i" as string]: i }}>
          <i aria-hidden>{pad(i + 1)}</i>
          <b>{c}</b>
        </div>
      ))}
    </div>
  );
}

/* ───────── What comes after FutureLab ───────── */
const NEXT = [
  "futurelab-computing-artificial-intelligence",
  "launchpad-artificial-intelligence-data-science",
  "launchpad-computer-science-software-development",
];
function NextSteps() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p01-next${seen ? " is-in" : ""}`}>
      {NEXT.map((s, i) => {
        const r = programmeBySlug(s)!;
        return (
          <SLink
            key={s}
            href={`/school/programmes/${s}`}
            className="p01-next__card"
            style={{ ["--i" as string]: i }}
          >
            <span className="p01-next__step">{i === 0 ? "Alongside" : "After FutureLab"}</span>
            <img src={photo(r)} alt="" loading="lazy" />
            <b>{r.title}</b>
            <em>{r.tagline}</em>
            <ArrowUpRight aria-hidden />
          </SLink>
        );
      })}
    </div>
  );
}

/* ═════════ Page ═════════ */
export function ScienceInnovationPage() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const faqs = [
    {
      q: "Is this a degree?",
      a: "No. It is a professional educational programme leading to an institution-issued programme certificate. It is not a university degree and does not imply degree equivalence.",
    },
    { q: "What do I need before I start?", a: p.prerequisites },
    { q: "What does it cost?", a: FEES.text },
    ...d.faqs.filter((x) => !/replacement|supervised/.test(x.q)),
  ];
  return (
    <div className="ab p01 sc-noar">
      <Hero />
      <Overview />

      <section className="p01-sec is-grid" id="method">
        <div className="sc-container">
          <div className="p01-head">
            <div>
              <span className="p01-k">Curriculum</span>
              <h2 className="p01-h2">
                Five modules, <em>one scientific method.</em>
              </h2>
            </div>
            <p>
              Each module is one step of the way scientists work, from asking a good question to
              inventing something that solves it. Pick a step to open it.
            </p>
          </div>
          <MethodLoop />
          <div className="p01-areas" aria-label="What you will explore">
            {p.areas.map((a, i) => (
              <span key={a} style={{ ["--i" as string]: i }}>
                {a}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="p01-sec is-ivory" id="kit">
        <div className="sc-container">
          <Kit />
        </div>
      </section>

      <section className="p01-sec is-grid" id="experiences">
        <div className="sc-container">
          <div className="p01-head">
            <div>
              <span className="p01-k">Signature experiences</span>
              <h2 className="p01-h2">
                Every session ends <em>with something made.</em>
              </h2>
            </div>
            <p>{d.appliedLearning}</p>
          </div>
          <Experiences />
        </div>
      </section>

      <LabLog />
      <Showcase />

      <section className="p01-sec is-grid" id="outcomes">
        <div className="sc-container">
          <div className="p01-head">
            <div>
              <span className="p01-k">Outcomes</span>
              <h2 className="p01-h2">
                Four badges <em>you earn by doing.</em>
              </h2>
            </div>
            <p>On completion, learners should be able to do each of these, and show it.</p>
          </div>
          <Badges />
        </div>
      </section>

      <section className="p01-sec is-ivory" id="parents">
        <div className="sc-container">
          <Parents />
        </div>
      </section>

      <section className="p01-sec is-dark" id="careers">
        <div className="sc-container">
          <div className="p01-head">
            <div>
              <span className="p01-k is-light">Where curiosity leads</span>
              <h2 className="p01-h2 is-light">
                Four pathways <em>it opens up.</em>
              </h2>
            </div>
            <p className="is-light">
              FutureLab is about curiosity, not early specialisation. These are directions it can
              point towards; it does not guarantee any outcome.
            </p>
          </div>
          <Pathways />
        </div>
      </section>

      <section className="p01-sec is-grid" id="faq">
        <div className="sc-container p01-faq">
          <div>
            <span className="p01-k">Questions</span>
            <h2 className="p01-h2">
              Before you <em>ask.</em>
            </h2>
            <p className="p01-disc">{DISCLOSURE.short}</p>
          </div>
          <FAQ items={faqs} />
        </div>
      </section>

      <section className="p01-sec is-dark" id="apply">
        <div className="sc-container p01-apply">
          <div>
            <span className="p01-k is-light">Apply · founding cohort</span>
            <h2 className="p01-h2 is-light">
              Save a seat <em>for the first term.</em>
            </h2>
            <p className="p01-apply__lead">
              Applications are open for the founding cohort. A parent or guardian can apply now: ₹4,999 for the 4-month term or ₹14,999 for the full year.
            </p>
            <SLink href="/school/admissions" className="sc-btn sc-btn--ghost">
              How admissions work <ArrowRight aria-hidden />
            </SLink>
          </div>
          <div className="p01-sheet">
            <span className="p01-tape" aria-hidden />
            <AdmissionsEnquiryForm programme={p.slug} />
          </div>
        </div>
      </section>

      <section className="p01-sec is-ivory" id="next">
        <div className="sc-container">
          <div className="p01-head">
            <div>
              <span className="p01-k">Keep going</span>
              <h2 className="p01-h2">
                What comes <em>after FutureLab.</em>
              </h2>
            </div>
          </div>
          <NextSteps />
          <div className="p01-fb">
            <PageFeedback id={`programme:${p.slug}`} />
          </div>
        </div>
      </section>
    </div>
  );
}
