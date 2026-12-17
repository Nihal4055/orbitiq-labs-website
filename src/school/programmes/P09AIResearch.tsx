import { useEffect, useState } from "react";
import { AlertTriangle, ArrowRight, ArrowUpRight, Check, FileSearch, Quote, X } from "lucide-react";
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
 * Programme 09 · Research & Discovery · AI for Scientific Research.
 * For researchers, doctoral scholars and faculty. Built as a manuscript with an audit trail.
 * Prefix .p09-. Illustrative copy: CONTENT_REVIEW.md §28.9.
 */
const SLUG = "research-ai-for-scientific-research";
const pad = (n: number) => String(n).padStart(2, "0");

function useReady(ms = 80) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return ready;
}

/* ───────── Hero: the research loop, with AI marked where it helps ───────── */
const LOOP = [
  { k: "Question", ai: false },
  { k: "Literature", ai: true },
  { k: "Hypothesis", ai: true },
  { k: "Experiment", ai: false },
  { k: "Analysis", ai: true },
  { k: "Write-up", ai: true },
];
function Loop() {
  const n = LOOP.length;
  return (
    <div className="p09-loop" aria-hidden>
      <svg viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="150" className="l-ring" />
        <circle cx="200" cy="200" r="150" className="l-run" pathLength={1} />
        <circle cx="200" cy="200" r="96" className="l-in" />
      </svg>
      {LOOP.map((s, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        return (
          <span
            key={s.k}
            className={`p09-loop__n${s.ai ? " is-ai" : ""}`}
            style={{
              left: `${50 + 37.5 * Math.cos(a)}%`,
              top: `${50 + 37.5 * Math.sin(a)}%`,
              ["--i" as string]: i,
            }}
          >
            <b>{s.k}</b>
            {s.ai ? <small>AI-assisted · audited</small> : <small>researcher-led</small>}
          </span>
        );
      })}
      <span className="p09-cite c1">[1] doi: verified ✓</span>
      <span className="p09-cite c2">source traced</span>
      <span className="p09-cite c3">claim flagged ✕</span>
      <div className="p09-loop__core">
        <small>The researcher</small>
        <b>stays accountable</b>
      </div>
    </div>
  );
}
function Hero() {
  const ready = useReady();
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const f = formatsFor(p)[0];
  return (
    <section className={`p09-hero${ready ? " is-ready" : ""}`} aria-labelledby="p09-h">
      <div className="sc-container p09-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <SLink href="/school/academics/research-discovery">{d.shortName}</SLink>
            <span>/</span>
            <span aria-current="page">Programme {p.n}</span>
          </nav>
          <span className="p09-run">Research & Discovery · for researchers in any discipline</span>
          <h1 id="p09-h" className="p09-hero__title">
            <span className="ln">
              <span>AI for</span>
            </span>
            <span className="ln">
              <em>Scientific Research.</em>
            </span>
          </h1>
          <p className="p09-hero__tagline">{p.tagline}</p>
          <p className="p09-hero__lead">{p.short || p.overview[0]}</p>
          <div className="p09-hero__btns">
            <SLink href="#apply" className="sc-btn sc-btn--primary">
              Apply now <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#audit" className="sc-btn sc-btn--ghost">
              Audit an AI answer <ArrowRight aria-hidden />
            </SLink>
          </div>
          <dl className="p09-hero__meta">
            <div>
              <dt>Format</dt>
              <dd>{f.name}</dd>
            </div>
            <div>
              <dt>Duration</dt>
              <dd>4 or 12 months</dd>
            </div>
            <div>
              <dt>Research share</dt>
              <dd>{p.mix.find((m) => /Research/.test(m.label))?.value}% of time</dd>
            </div>
          </dl>
        </div>
        <Loop />
      </div>
    </section>
  );
}

/* ───────── Overview as an abstract ───────── */
function Abstract() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <section className="p09-sec is-parch" id="overview">
      <div ref={ref} className={`sc-container p09-abs${seen ? " is-in" : ""}`}>
        <article className="p09-abs__paper">
          <header>
            <span>OrbitIQ Research & Discovery · Programme {p.n}</span>
            <h2>
              Using artificial intelligence <em>with the rigour science demands.</em>
            </h2>
            <p>A research-enrichment programme for working researchers</p>
          </header>
          <section>
            <h3>Abstract</h3>
            {p.overview.map((o) => (
              <p key={o}>{o}</p>
            ))}
          </section>
          <section>
            <h3>Significance</h3>
            <p>{p.whyNow}</p>
          </section>
          <footer>
            <b>Keywords</b>
            {p.areas.map((a) => (
              <span key={a}>{a}</span>
            ))}
          </footer>
        </article>
        <aside className="p09-abs__side" id="who">
          <div>
            <small>Who it is for</small>
            <p>{p.whoShouldApply}</p>
          </div>
          <div>
            <small>Assumed</small>
            <p>{p.prerequisites}</p>
          </div>
          <div className="is-note">
            <small>Note</small>
            <p>{d.intro[1]}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}

/* ───────── Curriculum as a Methods section ───────── */
function Methods() {
  const p = programmeBySlug(SLUG)!;
  const [active, setActive] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const m = p.modules[active];
  return (
    <div ref={ref} className={`p09-meth${seen ? " is-in" : ""}`}>
      <nav className="p09-meth__toc" aria-label="Modules">
        <b>2. Methods</b>
        {p.modules.map((x, i) => (
          <button
            key={x.title}
            type="button"
            className={i === active ? "is-on" : undefined}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            style={{ ["--i" as string]: i }}
          >
            <span>2.{i + 1}</span>
            {x.title}
          </button>
        ))}
      </nav>
      <article className="p09-meth__body" key={m.title} aria-live="polite">
        <h3>
          <span>2.{active + 1}</span> {m.title}
        </h3>
        <p className="p09-meth__lead">
          On completing this module, the researcher can{" "}
          <em>{m.outcome.charAt(0).toLowerCase() + m.outcome.slice(1)}</em>.
        </p>
        <ol>
          {m.topics.map((t, i) => (
            <li key={t} style={{ ["--i" as string]: i }}>
              <span>
                2.{active + 1}.{i + 1}
              </span>
              {t}
            </li>
          ))}
        </ol>
        <figure className="p09-fig" aria-hidden>
          <div className="p09-fig__bars">
            {p.modules.map((x, i) => (
              <i
                key={x.title}
                className={i === active ? "is-on" : undefined}
                style={{ height: `${30 + x.topics.length * 18}%` }}
              />
            ))}
          </div>
          <figcaption>
            <b>Figure {active + 1}.</b> Position of module 2.{active + 1} in the programme sequence.
          </figcaption>
        </figure>
      </article>
    </div>
  );
}

/* ───────── Audit the AI: trace every claim ───────── */
type Claim = { t: string; src: string; verdict: "ok" | "mis" | "none"; note: string };
const CLAIMS: Claim[] = [
  {
    t: "Soil microbial diversity declines with repeated monoculture.",
    src: "Field study, 12 sites, 6-year follow-up",
    verdict: "ok",
    note: "Supported. The cited study reports this directly.",
  },
  {
    t: "The effect is reversed within one season of crop rotation.",
    src: "Same study, discussion section",
    verdict: "mis",
    note: "Overstated. The authors say partly recovered over three seasons.",
  },
  {
    t: "A 2023 meta-analysis found a 40% average loss of diversity.",
    src: "No matching record found",
    verdict: "none",
    note: "Unsupported. The citation does not exist. Remove the claim.",
  },
  {
    t: "Nitrogen-fixing taxa are the most affected group.",
    src: "Review article, table 3",
    verdict: "ok",
    note: "Supported, with the review’s caveat about small sample sizes.",
  },
  {
    t: "These findings generalise to tropical soils.",
    src: "All cited sites are temperate",
    verdict: "mis",
    note: "Not supported. The evidence does not cover tropical soils.",
  },
];
function Audit() {
  const [open, setOpen] = useState<number[]>([]);
  const traced = open.length;
  const ok = CLAIMS.filter((c, i) => open.includes(i) && c.verdict === "ok").length;
  const flagged = traced - ok;
  return (
    <div className="p09-aud">
      <div className="p09-aud__draft">
        <header>
          <FileSearch aria-hidden />
          <b>AI-drafted literature summary</b>
          <span>
            {traced}/{CLAIMS.length} claims traced
          </span>
        </header>
        <ol>
          {CLAIMS.map((c, i) => {
            const on = open.includes(i);
            return (
              <li key={c.t} className={on ? `is-${c.verdict}` : undefined}>
                <p>
                  <sup>{i + 1}</sup> {c.t}
                </p>
                {on ? (
                  <div className="p09-aud__res">
                    <span className="p09-aud__src">
                      <Quote aria-hidden /> {c.src}
                    </span>
                    <span className="p09-aud__v">
                      {c.verdict === "ok" ? (
                        <Check aria-hidden />
                      ) : c.verdict === "mis" ? (
                        <AlertTriangle aria-hidden />
                      ) : (
                        <X aria-hidden />
                      )}
                      {c.note}
                    </span>
                  </div>
                ) : (
                  <button type="button" onClick={() => setOpen((o) => [...o, i])}>
                    Trace to evidence
                  </button>
                )}
              </li>
            );
          })}
        </ol>
      </div>
      <div className="p09-aud__sum" aria-live="polite">
        <span className="p09-k">Audit trail</span>
        <div className="p09-aud__nums">
          <div>
            <b>{ok}</b>
            <small>supported</small>
          </div>
          <div className="is-bad">
            <b>{flagged}</b>
            <small>flagged</small>
          </div>
          <div>
            <b>{CLAIMS.length - traced}</b>
            <small>untraced</small>
          </div>
        </div>
        <p>
          {traced === CLAIMS.length
            ? `Of five fluent, confident claims, only ${ok} survive. One cites a paper that does not exist.`
            : "Every AI-generated claim is traced to evidence before it is used. Trace all five."}
        </p>
        <button
          type="button"
          className="p09-aud__all"
          onClick={() => setOpen(CLAIMS.map((_, i) => i))}
        >
          Trace them all
        </button>
        <p className="p09-fine">
          A sample summary. From the “Audit everything” signature experience.
        </p>
      </div>
    </div>
  );
}

/* ───────── Systematic review: a PRISMA flow ───────── */
function Prisma() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const steps = [
    { k: "Identified", n: 2140, side: "via database search and AI-assisted search agents" },
    { k: "Screened", n: 1388, side: "752 duplicates removed" },
    { k: "Full text assessed", n: 164, side: "1,224 excluded on title and abstract" },
    { k: "Included", n: 37, side: "127 excluded with recorded reasons" },
  ];
  return (
    <div ref={ref} className={`p09-pr${seen ? " is-in" : ""}`}>
      {steps.map((s, i) => (
        <div key={s.k} className="p09-pr__row" style={{ ["--i" as string]: i }}>
          <div className="p09-pr__box">
            <small>{s.k}</small>
            <b>{s.n.toLocaleString("en-US")}</b>
          </div>
          <span className="p09-pr__side">{s.side}</span>
          {i < steps.length - 1 ? <i className="p09-pr__arrow" aria-hidden /> : null}
        </div>
      ))}
      <p className="p09-fine">
        Sample counts. Every exclusion is logged, including the ones an AI tool suggested.
      </p>
    </div>
  );
}

/* ───────── Disclosure statement ───────── */
function Disclosure() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p09-dis${seen ? " is-in" : ""}`}>
      <div>
        <span className="p09-k is-light">Outcome · {p.outcomes[3]}</span>
        <h2 className="p09-h2 is-light">
          Say exactly <em>what the AI did.</em>
        </h2>
        <p>
          Learners leave able to write a disclosure that a reviewer, an ethics board or a reader can
          check. Example below.
        </p>
      </div>
      <blockquote className="p09-dis__stmt">
        <span>Statement on the use of AI tools</span>
        <p>
          <mark>A search agent</mark> was used to identify candidate studies; all inclusion
          decisions were made by the authors. <mark>A language model</mark> drafted summaries of
          included studies; every claim was checked against the source, and <mark>three</mark> were
          corrected or removed. No AI tool was used to generate data or to interpret results.
        </p>
        <footer>Example statement</footer>
      </blockquote>
    </div>
  );
}

/* ───────── Tools, signatures, projects, capstone ───────── */
function Tools() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p09-tools${seen ? " is-in" : ""}`}>
      <table>
        <caption>Table 1. Tools used in the programme</caption>
        <thead>
          <tr>
            <th>#</th>
            <th>Tool</th>
            <th>Used for</th>
          </tr>
        </thead>
        <tbody>
          {p.tools.map((t, i) => (
            <tr key={t} style={{ ["--i" as string]: i }}>
              <td>{i + 1}</td>
              <td>{t}</td>
              <td>
                {
                  [
                    "Analysis and automation",
                    "Search, synthesis, drafting",
                    "Reference management",
                    "Reproducible notebooks",
                    "Machine learning on your data",
                    "Evidence graphs",
                    "Manuscripts",
                  ][i]
                }
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="p09-tools__mix">
        <span className="p09-k">Table 2. Learning mix · approximate</span>
        {p.mix.map((m, i) => (
          <div key={m.label} style={{ ["--i" as string]: i }}>
            <span>{m.label}</span>
            <i>
              <b style={{ width: `${m.value * 2.5}%` }} />
            </i>
            <em>{m.value}%</em>
          </div>
        ))}
      </div>
    </div>
  );
}
function Signatures() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p09-sig${seen ? " is-in" : ""}`}>
      {p.signature.map((s, i) => (
        <article key={s.title} style={{ ["--i" as string]: i }}>
          <span>§{i + 1}</span>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
          {i === 2 ? (
            <SLink href="/school/publications/orbitiq-research-notes">
              About Research Notes <ArrowUpRight aria-hidden />
            </SLink>
          ) : null}
        </article>
      ))}
    </div>
  );
}
function Projects() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLOListElement>();
  return (
    <ol ref={ref} className={`p09-proj${seen ? " is-in" : ""}`}>
      {p.projects.map((pr, i) => (
        <li key={pr} style={{ ["--i" as string]: i }}>
          <span>[{i + 1}]</span>
          <b>{pr}.</b>
          <em>Programme project, cohort brief.</em>
        </li>
      ))}
    </ol>
  );
}
function Capstone() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p09-cap${seen ? " is-in" : ""}`}>
      <div>
        <span className="p09-k is-light">Capstone</span>
        <h2 className="p09-h2 is-light">
          Your question, <em>accelerated and audited.</em>
        </h2>
        <p>{p.capstone.body}</p>
      </div>
      <ol className="p09-cap__phases">
        {d.structure.map((s, i) => (
          <li key={s.phase} style={{ ["--i" as string]: i }}>
            <span>{pad(i + 1)}</span>
            <div>
              <b>{s.phase}</b>
              <p>{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ───────── Outcomes, format, careers ───────── */
function Outcomes() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p09-out${seen ? " is-in" : ""}`}>
      <ol>
        {p.outcomes.map((o, i) => (
          <li key={o} style={{ ["--i" as string]: i }}>
            <span>H{i + 1}</span>
            <b>{o}</b>
            <em>confirmed by assessment</em>
          </li>
        ))}
      </ol>
      <div className="p09-out__assess" id="assessment">
        <span className="p09-k">Assessment</span>
        {d.assessment.map((a) => (
          <div key={a.method}>
            <b>{a.method}</b>
            <p>{a.body}</p>
          </div>
        ))}
        <p className="p09-fine">{d.mentorship}</p>
      </div>
    </div>
  );
}
function Format() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const f = formatsFor(p)[0];
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p09-fmt${seen ? " is-in" : ""}`}>
      {formatsFor(p).map((x) => (
        <div className="p09-fmt__card" key={x.id}>
          <small>{x.name}</small>
          <b>{x.duration}</b>
          <p>{x.description}</p>
          <Price fee={x.fee} founding={x.founding} />
        </div>
      ))}
      <div className="p09-fmt__weeks" aria-hidden>
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} className={i < 4 ? "is-core" : "is-ext"} style={{ ["--i" as string]: i }} />
        ))}
        <span>4 months</span>
        <span>12 months</span>
      </div>
      <dl>
        <div>
          <dt>Eligibility</dt>
          <dd>{d.eligibility}</dd>
        </div>
        <div>
          <dt>Delivery</dt>
          <dd>{d.delivery}</dd>
        </div>
      </dl>
    </div>
  );
}
function Careers() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p09-car${seen ? " is-in" : ""}`}>
      {p.careers.map((c, i) => (
        <div key={c} style={{ ["--i" as string]: i }}>
          <span>{pad(i + 1)}</span>
          <b>{c}</b>
        </div>
      ))}
    </div>
  );
}

const NEXT = [
  "research-computational-biology-biomedical-data-science",
  "up-applied-artificial-intelligence",
  "up-biotechnology-computational-life-sciences",
];
function NextSteps() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p09-next${seen ? " is-in" : ""}`}>
      {NEXT.map((s, i) => {
        const r = programmeBySlug(s)!;
        return (
          <SLink
            key={s}
            href={`/school/programmes/${s}`}
            className="p09-nx"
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
export function AIResearchPage() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const faqs = [
    ...d.faqs,
    { q: "What do I need before I start?", a: p.prerequisites },
    { q: "How is the programme delivered?", a: d.delivery },
    { q: "What does it cost?", a: FEES.text },
  ];
  return (
    <div className="ab p09 sc-noar">
      <Hero />
      <Abstract />

      <section className="p09-sec is-ink" id="methods">
        <div className="sc-container">
          <div className="p09-head">
            <div>
              <span className="p09-k is-light">Curriculum</span>
              <h2 className="p09-h2 is-light">
                The methods, <em>section by section.</em>
              </h2>
            </div>
            <p className="is-light">
              Five modules, written the way you would write the methods of a paper: what is done,
              and what it lets you do.
            </p>
          </div>
          <Methods />
        </div>
      </section>

      <section className="p09-sec is-parch" id="audit">
        <div className="sc-container">
          <div className="p09-head">
            <div>
              <span className="p09-k">{p.signature[1].title} · try it</span>
              <h2 className="p09-h2">
                Fluent is not <em>the same as true.</em>
              </h2>
            </div>
            <p>
              {p.signature[1].body} Trace each claim in this AI-drafted summary back to its source.
            </p>
          </div>
          <Audit />
        </div>
      </section>

      <section className="p09-sec is-paper" id="review">
        <div className="sc-container p09-two">
          <div>
            <span className="p09-k">Module 02 · AI-assisted literature discovery</span>
            <h2 className="p09-h2">
              A systematic review, <em>with every step logged.</em>
            </h2>
            <p className="p09-two__p">
              {p.projects[0]}: search agents widen the net, and the audit trail shows exactly what
              was kept, what was dropped and why.
            </p>
          </div>
          <Prisma />
        </div>
      </section>

      <section className="p09-sec is-ink" id="disclosure">
        <div className="sc-container">
          <Disclosure />
        </div>
      </section>

      <section className="p09-sec is-parch" id="tools">
        <div className="sc-container">
          <Tools />
        </div>
      </section>

      <section className="p09-sec is-paper" id="experiences">
        <div className="sc-container">
          <div className="p09-head">
            <div>
              <span className="p09-k">Signature experiences</span>
              <h2 className="p09-h2">
                Your research, <em>under better methods.</em>
              </h2>
            </div>
            <p>{d.appliedLearning}</p>
          </div>
          <Signatures />
        </div>
      </section>

      <section className="p09-sec is-parch" id="projects">
        <div className="sc-container p09-two">
          <div>
            <span className="p09-k">Project experience</span>
            <h2 className="p09-h2">
              References <em>you will add to your CV.</em>
            </h2>
            <p className="p09-two__p">Example projects; briefs vary by cohort.</p>
          </div>
          <Projects />
        </div>
      </section>

      <section className="p09-sec is-ink" id="capstone">
        <div className="sc-container">
          <Capstone />
        </div>
      </section>

      <section className="p09-sec is-paper" id="outcomes">
        <div className="sc-container">
          <div className="p09-head">
            <div>
              <span className="p09-k">Outcomes & assessment</span>
              <h2 className="p09-h2">
                Four results, <em>tested.</em>
              </h2>
            </div>
            <p>On completion, researchers should be able to:</p>
          </div>
          <Outcomes />
        </div>
      </section>

      <section className="p09-sec is-parch" id="format">
        <div className="sc-container">
          <div className="p09-head">
            <div>
              <span className="p09-k">Format & eligibility</span>
              <h2 className="p09-h2">
                Part-time, <em>around your research.</em>
              </h2>
            </div>
          </div>
          <Format />
        </div>
      </section>

      <section className="p09-sec is-ink" id="careers">
        <div className="sc-container">
          <div className="p09-head">
            <div>
              <span className="p09-k is-light">Where it applies</span>
              <h2 className="p09-h2 is-light">
                Wherever research <em>is done.</em>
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

      <section className="p09-sec is-paper" id="faq">
        <div className="sc-container p09-faq">
          <div>
            <span className="p09-k">Questions</span>
            <h2 className="p09-h2">
              Frequently <em>asked.</em>
            </h2>
            <p className="p09-disc">{DISCLOSURE.short}</p>
          </div>
          <FAQ items={faqs} />
        </div>
      </section>

      <section className="p09-sec is-ink" id="apply">
        <div className="sc-container p09-apply">
          <div>
            <span className="p09-k is-light">Apply · founding cohort</span>
            <h2 className="p09-h2 is-light">
              Bring your question. <em>Leave with a method.</em>
            </h2>
            <p className="p09-apply__lead">
              Applications are open for the founding cohort: ₹4,999 for 4 months or ₹14,999 for 12 months, with a live industry-partner project from the first month.
            </p>
            <SLink href="/school/admissions" className="sc-btn sc-btn--ghost">
              How admissions work <ArrowRight aria-hidden />
            </SLink>
          </div>
          <div className="p09-form">
            <AdmissionsEnquiryForm programme={p.slug} />
          </div>
        </div>
      </section>

      <section className="p09-sec is-parch" id="next">
        <div className="sc-container">
          <div className="p09-head">
            <div>
              <span className="p09-k">Keep exploring</span>
              <h2 className="p09-h2">
                Related <em>programmes.</em>
              </h2>
            </div>
          </div>
          <NextSteps />
          <div className="p09-fb">
            <PageFeedback id={`programme:${p.slug}`} />
          </div>
        </div>
      </section>
    </div>
  );
}
