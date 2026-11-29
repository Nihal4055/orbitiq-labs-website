import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Cpu,
  Factory,
  FlaskConical,
  GraduationCap,
  HeartPulse,
  Landmark,
  Sprout,
  Truck,
  Zap,
} from "lucide-react";
import { ENTERPRISE_OFFERINGS, INDUSTRIES_SERVED } from "../../content/partnerships";
import { DIVISIONS } from "../../content/divisions";
import { programmesByDivision } from "../../content/programmes";
import { Price, SLink } from "../primitives";
import { Label, usePassProgress, useSeen } from "../about/AboutParts";
import { photo } from "../academics/AcadParts";

/**
 * Executive & Enterprise Academy (/school/enterprise) — dedicated sections. Prefix .en-.
 * Counts are computed from content; the layer mapping below is editorial (CONTENT_REVIEW §23).
 */
const pad = (n: number) => String(n).padStart(2, "0");
const DIV = DIVISIONS.find((d) => d.slug === "executive-enterprise")!;
const PROGS = programmesByDivision("executive-enterprise");

/** Which part of an organisation each offering is aimed at. */
const LAYERS = [
  { id: "lead", label: "Leadership", offers: ["ai-leadership", "responsible-ai"] },
  {
    id: "mgr",
    label: "Managers & functions",
    offers: ["ai-business", "data-intelligence", "enterprise-learning"],
  },
  { id: "tech", label: "Technical teams", offers: ["technical-teams", "workshops"] },
  { id: "rd", label: "Research & development", offers: ["scientific-ai"] },
  { id: "org", label: "The whole organisation", offers: ["custom", "institutional"] },
] as const;
const layerOf = (id: string) => LAYERS.find((l) => (l.offers as readonly string[]).includes(id));

function useReady(ms = 80) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return ready;
}

/* ═════════ 1 · Hero: an organisation chart that lights up layer by layer ═════════ */
export function EnterpriseHero() {
  const ready = useReady();
  const stats = [
    { v: ENTERPRISE_OFFERINGS.length, k: "Ways we work with organisations" },
    { v: PROGS.length, k: "Open-enrolment programmes" },
    { v: DIV.formats.length, k: "Formats" },
    { v: INDUSTRIES_SERVED.length, k: "Industries we design for" },
  ];
  const nodes = [
    { x: 300, y: 50, l: "Leadership", c: "lead" },
    { x: 140, y: 170, l: "Managers", c: "mgr" },
    { x: 460, y: 170, l: "Functions", c: "mgr" },
    { x: 60, y: 300, l: "Engineering", c: "tech" },
    { x: 220, y: 300, l: "Data", c: "tech" },
    { x: 380, y: 300, l: "R&D", c: "rd" },
    { x: 540, y: 300, l: "Operations", c: "mgr" },
  ];
  const links = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 5],
    [2, 6],
  ];
  return (
    <section className={`en-hero${ready ? " is-ready" : ""}`} aria-labelledby="en-hero-h">
      <div className="sc-container en-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <span aria-current="page">For organisations</span>
          </nav>
          <Label light>OrbitIQ Executive & Enterprise Academy</Label>
          <h1 id="en-hero-h" className="en-hero__title">
            <span className="ln">
              <span>Capability for</span>
            </span>
            <span className="ln">
              <span>organisations</span>
            </span>
            <span className="ln">
              <em>adopting AI.</em>
            </span>
          </h1>
          <p className="en-hero__lead">
            Programmes for leaders, managers and technical teams, grounded in an organisation that
            builds AI systems for science.
          </p>
          <div className="en-hero__btns">
            <SLink href="#enquire" className="sc-btn sc-btn--primary">
              Enterprise enquiry <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#custom" className="sc-btn sc-btn--ghost">
              Customised programmes <ArrowRight aria-hidden />
            </SLink>
          </div>
        </div>
        <div className="en-org" aria-hidden>
          <svg viewBox="0 0 600 360">
            {links.map(([a, b], i) => {
              const A = nodes[a];
              const B = nodes[b];
              const my = (A.y + B.y) / 2;
              const d = `M${A.x} ${A.y + 26} V${my} H${B.x} V${B.y - 26}`;
              return (
                <g key={i} style={{ ["--i" as string]: i }}>
                  <path className="en-org__wire" d={d} pathLength={1} />
                  <path className="en-org__pulse" d={d} pathLength={1} />
                </g>
              );
            })}
          </svg>
          {nodes.map((n, i) => (
            <span
              key={n.l}
              className={`en-org__node is-${n.c}`}
              style={{
                left: `${(n.x / 600) * 100}%`,
                top: `${(n.y / 360) * 100}%`,
                ["--i" as string]: i,
              }}
            >
              <b>{n.l}</b>
              <i>
                <i />
              </i>
            </span>
          ))}
          <span className="en-org__cap">Capability, layer by layer</span>
        </div>
        <dl className="en-hero__stats">
          {stats.map((s) => (
            <div key={s.k}>
              <dd>{pad(s.v)}</dd>
              <dt>{s.k}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ═════════ 2 · Offerings: a key deck, press a key to read it on the display ═════════ */
export function OfferingDeck() {
  const [active, setActive] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const o = ENTERPRISE_OFFERINGS[active];
  const layer = layerOf(o.id);
  return (
    <div ref={ref} className={`en-deck${seen ? " is-in" : ""}`}>
      <div className="en-screen" aria-live="polite">
        <div className="en-screen__glass" key={o.id}>
          <span className="en-screen__n">
            {pad(active + 1)} <small>/ {pad(ENTERPRISE_OFFERINGS.length)}</small>
          </span>
          <h3>{o.title}</h3>
          <p>{o.body}</p>
          {layer ? (
            <span className="en-screen__for">
              For <b>{layer.label.toLowerCase()}</b>
            </span>
          ) : null}
        </div>
        <ol className="en-screen__layers" aria-label="Where it sits in an organisation">
          {LAYERS.map((l) => (
            <li key={l.id} className={l.id === layer?.id ? "is-on" : undefined}>
              {l.label}
            </li>
          ))}
        </ol>
      </div>
      <div className="en-keys" role="group" aria-label="Choose an offering">
        {ENTERPRISE_OFFERINGS.map((x, i) => (
          <button
            key={x.id}
            id={`offer-${x.id}`}
            type="button"
            className={`en-key${i === active ? " is-on" : ""}`}
            style={{ ["--i" as string]: i }}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <small>{pad(i + 1)}</small>
            <b>{x.title}</b>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ═════════ 3 · Open-enrolment programmes: tall panels that open on hover ═════════ */
export function ProgrammePanels() {
  const [active, setActive] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`en-panels${seen ? " is-in" : ""}`}>
      {PROGS.map((p, i) => (
        <SLink
          key={p.slug}
          href={`/school/programmes/${p.slug}`}
          className={`en-panel${i === active ? " is-on" : ""}`}
          style={{ ["--i" as string]: i }}
          onMouseEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
        >
          <img src={photo(p)} alt="" loading="lazy" />
          <span className="en-panel__veil" aria-hidden />
          <span className="en-panel__n">{pad(i + 1)}</span>
          <span className="en-panel__body">
            <small>
              {p.modules.length} modules · {p.title.split(" ")[0]} programme
            </small>
            <b>{p.title}</b>
            <em>{p.short}</em>
            <span className="en-panel__areas">
              {p.areas.slice(0, 4).map((a) => (
                <i key={a}>{a}</i>
              ))}
            </span>
            <span className="en-panel__go">
              View programme <ArrowUpRight aria-hidden />
            </span>
          </span>
        </SLink>
      ))}
    </div>
  );
}

/* ═════════ 4 · Customised: a blueprint that draws itself as you scroll ═════════ */
export function Blueprint({ steps }: { steps: { t: string; b: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const p = usePassProgress(ref);
  // the line runs between 25% and 70% of the pass
  const k = Math.min(1, Math.max(0, (p - 0.22) / 0.45));
  const n = steps.length;
  return (
    <div ref={ref} className="en-bp">
      <svg className="en-bp__line" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden>
        <path className="base" d="M20 60 H980" />
        <path className="ink" d="M20 60 H980" pathLength={1} style={{ strokeDashoffset: 1 - k }} />
      </svg>
      <ol className="en-bp__steps" style={{ ["--n" as string]: n }}>
        {steps.map((s, i) => {
          const on = k >= i / (n - 1) - 0.001;
          return (
            <li key={s.t} className={on ? "is-on" : undefined} style={{ ["--i" as string]: i }}>
              <span className="en-bp__node" aria-hidden>
                {pad(i + 1)}
              </span>
              <div className="en-bp__card">
                <h3>{s.t}</h3>
                <p>{s.b}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** The two formats side by side, as a spec sheet. */
export function FormatSpec() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`en-spec${seen ? " is-in" : ""}`}>
      {DIV.formats.map((f, i) => (
        <article key={f.id} className="en-spec__col" style={{ ["--i" as string]: i }}>
          <span className="en-spec__tab">Format {pad(i + 1)}</span>
          <h3>{f.name}</h3>
          <b className="en-spec__dur">{f.duration}</b>
          <p>{f.description}</p>
          <Price fee={f.fee} founding={f.founding} />
        </article>
      ))}
      <dl className="en-spec__rows">
        <div>
          <dt>Who it is for</dt>
          <dd>{DIV.eligibility}</dd>
        </div>
        <div>
          <dt>Delivery</dt>
          <dd>{DIV.delivery}</dd>
        </div>
        <div>
          <dt>Applied learning</dt>
          <dd>{DIV.appliedLearning}</dd>
        </div>
        <div>
          <dt>Mentorship</dt>
          <dd>{DIV.mentorship}</dd>
        </div>
        {DIV.assessment.map((a) => (
          <div key={a.method}>
            <dt>Assessed by</dt>
            <dd>
              <b>{a.method}.</b> {a.body}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ═════════ 5 · Industries: icon tiles with a sweeping light ═════════ */
const ICONS = [
  Landmark,
  HeartPulse,
  Factory,
  Zap,
  Sprout,
  GraduationCap,
  Truck,
  Building2,
  FlaskConical,
  Cpu,
];
export function IndustryGrid() {
  const [ref, seen] = useSeen<HTMLUListElement>();
  return (
    <ul ref={ref} className={`en-ind${seen ? " is-in" : ""}`}>
      {INDUSTRIES_SERVED.map((t, i) => {
        const Icon = ICONS[i % ICONS.length];
        return (
          <li key={t} style={{ ["--i" as string]: i }}>
            <span className="en-ind__ic">
              <Icon aria-hidden />
            </span>
            <b>{t}</b>
          </li>
        );
      })}
    </ul>
  );
}
