import { ArrowRight, Atom, Cpu, Database, FlaskConical, Gauge, Workflow } from "lucide-react";
import { DIVISIONS } from "../content/divisions";
import { programmesByDivision } from "../content/programmes";
import { FOUNDER } from "../content/leadership";
import { PARENT_SYSTEMS, PRINCIPLES } from "../content/institution";
import { ArrowLink, Btn, Eyebrow, Pic, Reveal, SLink, Slot, StatusTag } from "./primitives";
import { divisionSlot } from "../content/visual";
import type { RoadmapStage } from "../content/research";
import { RibbonRoadmap } from "./RibbonRoadmap";

/**
 * Divisions as a ribbon journey: one ribbon snakes from school learners to the
 * executive suite, each stop a glass card with the full (uncropped) poster.
 */
export function DivisionList() {
  const stages: RoadmapStage[] = DIVISIONS.map((d) => {
    const progs = programmesByDivision(d.slug);
    return {
      label: `Division ${d.n}`,
      goal: d.shortName,
      className: "sc-divcard",
      content: (
        <>
          <SLink
            href={`/school/academics/${d.slug}`}
            className="sc-divcard__poster"
            aria-label={d.name}
          >
            <Slot def={divisionSlot(d)} alt={`${d.name} — ${d.audience}`} />
          </SLink>
          <header>
            <span className="sc-rr__label">{d.n}</span>
            <span className="sc-rr__pill">{d.audience}</span>
          </header>
          <h3 className="sc-divcard__name">{d.name}</h3>
          <p className="sc-divcard__purpose">{d.purpose}</p>
          <ul className="sc-divcard__progs">
            {progs.map((p) => (
              <li key={p.slug}>
                <SLink href={`/school/programmes/${p.slug}`}>
                  {p.title.replace(
                    /^(Graduate|Executive|Professional) Programme in |^Programme in /,
                    "",
                  )}
                </SLink>
              </li>
            ))}
          </ul>
          <SLink href={`/school/academics/${d.slug}`} className="sc-btn sc-btn--dark sc-btn--sm">
            Explore {progs.length} programmes <ArrowRight aria-hidden />
          </SLink>
        </>
      ),
    };
  });
  return <RibbonRoadmap stages={stages} palette={["#b8893f", "#e8553a", "#4b3fb8"]} />;
}

/** Founder feature: large cinematic image + draft message. */
export function FounderFeature({ showFullLink = true }: { showFullLink?: boolean }) {
  const m = FOUNDER.message;
  return (
    <section className="sc-founder sc-midnight" aria-labelledby="sc-founder-h">
      <div className="sc-founder__media">
        <Pic k={FOUNDER.image} />
      </div>
      <div className="sc-founder__text">
        <Reveal>
          <Eyebrow amber>{m.eyebrow}</Eyebrow>
          <h2 id="sc-founder-h" className="sc-h2">
            Building a Different Future for <em>Applied Education.</em>
          </h2>
          <blockquote className="sc-founder__quote">{m.lead}</blockquote>
          <p className="sc-small" style={{ marginTop: "1rem" }}>
            <StatusTag status={m.status} label="A message from the founder" />
          </p>
          <div className="sc-founder__sig">
            <Pic k={FOUNDER.portrait} alt="" />
            <div>
              <b>{FOUNDER.name}</b>
              <span>{FOUNDER.title}</span>
            </div>
          </div>
          {showFullLink ? (
            <div style={{ marginTop: "2.5rem" }}>
              <Btn href="/school/founder" variant="light">
                Read the full message
              </Btn>
            </div>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}

export function PrinciplesGrid({ twoCol }: { twoCol?: boolean }) {
  return (
    <div className={`sc-principles ${twoCol ? "sc-principles--2" : ""}`}>
      {PRINCIPLES.map((p, i) => (
        <Reveal key={p.n} delay={(i % 3) * 80} className="sc-principle">
          <span className="sc-num">{p.n}</span>
          <h3 className="sc-h3">{p.title}</h3>
          <p className="sc-body">{p.body}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function ParentSystems() {
  const cls = (s: string) => (s === "Live" ? "live" : s === "In Beta" ? "beta" : "dev");
  return (
    <div className="sc-systems">
      {PARENT_SYSTEMS.map((s, i) => (
        <Reveal key={s.name} delay={i * 70} className="sc-system">
          <span className={`sc-pill-status sc-pill-status--${cls(s.status)}`}>{s.status}</span>
          <b>{s.name}</b>
          <p>{s.line}</p>
          <ArrowLink href={s.href}>On orbitiqlabs.space</ArrowLink>
        </Reveal>
      ))}
    </div>
  );
}

/** Animated orbit diagram linking Learn / Build / Discover / Apply. */
export function OrbitDiagram() {
  const nodes = [
    { label: "Learn", x: 260, y: 40 },
    { label: "Build", x: 480, y: 260 },
    { label: "Discover", x: 260, y: 480 },
    { label: "Apply", x: 40, y: 260 },
  ];
  return (
    <div className="sc-diagram" aria-hidden>
      <svg viewBox="0 0 520 520">
        <circle className="orbit" cx="260" cy="260" r="220" />
        <circle className="orbit" cx="260" cy="260" r="150" strokeDasharray="2 6" />
        <circle className="orbit" cx="260" cy="260" r="80" />
        <g className="spin">
          <circle cx="260" cy="40" r="4" fill="var(--sc-amber)" />
          <circle cx="410" cy="260" r="3" fill="var(--sc-teal)" />
        </g>
        <circle cx="260" cy="260" r="28" fill="none" stroke="var(--sc-amber)" />
        <text
          x="260"
          y="265"
          textAnchor="middle"
          fontSize="11"
          fill="currentColor"
          letterSpacing="2"
        >
          ORBITIQ
        </text>
        {nodes.map((n) => (
          <g key={n.label}>
            <circle cx={n.x} cy={n.y} r="6" fill="var(--sc-ink)" stroke="currentColor" />
            <text
              x={n.x + (n.x > 300 ? -16 : n.x < 200 ? 16 : 0)}
              y={n.y + (n.y < 100 ? 32 : n.y > 400 ? -20 : 5)}
              textAnchor={n.x > 300 ? "end" : n.x < 200 ? "start" : "middle"}
              fontFamily="Instrument Serif, serif"
              fontStyle="italic"
              fontSize="30"
              fill="currentColor"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ───────────────────────── DeepTech: the work, not the products ───────────────────────── */
const WORKFLOW = [
  {
    t: "Frame the question",
    b: "Turn a scientific or industrial problem into something testable.",
  },
  {
    t: "Structure the evidence",
    b: "Ingest papers, datasets and protocols into traceable knowledge.",
  },
  {
    t: "Build models & agents",
    b: "Engineer the ML models and agentic systems that reason over it.",
  },
  {
    t: "Evaluate & verify",
    b: "Prove what the system does, with benchmarks, audits and failure analysis.",
  },
  { t: "Ship & document", b: "Deploy, monitor and write it up so others can trust and reuse it." },
];
const WORKSTREAMS = [
  {
    icon: Workflow,
    t: "Research workflow engineering",
    b: "Automating the steps between a question and a result.",
  },
  {
    icon: FlaskConical,
    t: "Scientific AI experiments",
    b: "Testing how AI can propose, design and analyse experiments.",
  },
  {
    icon: Gauge,
    t: "Model evaluation",
    b: "Benchmarks, red-teaming and honest measurement of AI systems.",
  },
  {
    icon: Database,
    t: "Scientific data pipelines",
    b: "Structuring literature, omics and market data at scale.",
  },
  {
    icon: Atom,
    t: "Computational modelling",
    b: "Simulation and scientific ML for physical and biological systems.",
  },
  {
    icon: Cpu,
    t: "Applied system development",
    b: "Turning research prototypes into reliable software.",
  },
];

export function DeepTechWork() {
  return (
    <div className="sc-dtw">
      <ol className="sc-dtw__flow" aria-label="How DeepTech work flows">
        <span className="sc-dtw__wire" aria-hidden>
          <i />
        </span>
        {WORKFLOW.map((w, i) => (
          <Reveal
            as="li"
            key={w.t}
            delay={i * 110}
            className="sc-dtw__step"
            style={{ ["--i" as string]: i }}
          >
            <span className="sc-dtw__node" aria-hidden>
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <b>{w.t}</b>
              <p>{w.b}</p>
            </div>
          </Reveal>
        ))}
      </ol>
      <div className="sc-dtw__grid">
        {WORKSTREAMS.map((w, i) => {
          const Icon = w.icon;
          return (
            <Reveal key={w.t} delay={(i % 3) * 80} className="sc-dtw__tile">
              <span className="sc-dtw__icon" aria-hidden>
                <Icon />
              </span>
              <b>{w.t}</b>
              <p>{w.b}</p>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
