import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Database,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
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
 * Programme 10 · Research & Discovery · Computational Biology & Biomedical Data Science.
 * For doctoral, postdoctoral and clinical researchers. Built around "validation first".
 * Prefix .p10-. Illustrative copy: CONTENT_REVIEW.md §28.10.
 */
const SLUG = "research-computational-biology-biomedical-data-science";
const pad = (n: number) => String(n).padStart(2, "0");

function useReady(ms = 80) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return ready;
}
/** Deterministic pseudo-random in [0,1) so SSR and client agree. */
const rnd = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/* ───────── Hero: a single-cell embedding resolving into clusters ───────── */
const CLUSTERS = [
  { x: 120, y: 110, k: "T cells", c: "c0" },
  { x: 300, y: 90, k: "B cells", c: "c1" },
  { x: 380, y: 230, k: "Monocytes", c: "c2" },
  { x: 200, y: 260, k: "NK cells", c: "c3" },
  { x: 90, y: 250, k: "Epithelial", c: "c4" },
];
const CELLS = Array.from({ length: 180 }, (_, i) => {
  const c = CLUSTERS[i % CLUSTERS.length];
  const a = rnd(i) * Math.PI * 2;
  const r = Math.sqrt(rnd(i + 999)) * 48;
  return {
    x: Math.round(c.x + Math.cos(a) * r),
    y: Math.round(c.y + Math.sin(a) * r * 0.8),
    sx: Math.round(40 + rnd(i + 7) * 400),
    sy: Math.round(30 + rnd(i + 13) * 280),
    c: c.c,
    i,
  };
});
function Umap() {
  return (
    <div className="p10-umap" aria-hidden>
      <header>
        <b>scRNA-seq · 180 cells shown</b>
        <span>UMAP · sample</span>
      </header>
      <svg viewBox="0 0 480 340">
        {CELLS.map((p) => (
          <circle
            key={p.i}
            r="4"
            className={`u-pt ${p.c}`}
            style={{
              ["--sx" as string]: `${p.sx}px`,
              ["--sy" as string]: `${p.sy}px`,
              ["--x" as string]: `${p.x}px`,
              ["--y" as string]: `${p.y}px`,
              ["--d" as string]: `${(p.i % 30) * 0.02}s`,
            }}
          />
        ))}
        {CLUSTERS.map((c, i) => (
          <g key={c.k} className="u-lab" style={{ ["--i" as string]: i }}>
            <rect x={c.x - 44} y={c.y - 70} width="88" height="22" rx="11" />
            <text x={c.x} y={c.y - 55}>
              {c.k}
            </text>
          </g>
        ))}
      </svg>
      <div className="p10-ecg">
        <svg viewBox="0 0 1200 56" preserveAspectRatio="none">
          <path d="M0 28 L0 28 L8 22 L14 28 L22 28 L26 6 L31 48 L36 28 L60 28 L100 28 L108 22 L114 28 L122 28 L126 6 L131 48 L136 28 L160 28 L200 28 L208 22 L214 28 L222 28 L226 6 L231 48 L236 28 L260 28 L300 28 L308 22 L314 28 L322 28 L326 6 L331 48 L336 28 L360 28 L400 28 L408 22 L414 28 L422 28 L426 6 L431 48 L436 28 L460 28 L500 28 L508 22 L514 28 L522 28 L526 6 L531 48 L536 28 L560 28 L600 28 L608 22 L614 28 L622 28 L626 6 L631 48 L636 28 L660 28 L700 28 L708 22 L714 28 L722 28 L726 6 L731 48 L736 28 L760 28 L800 28 L808 22 L814 28 L822 28 L826 6 L831 48 L836 28 L860 28 L900 28 L908 22 L914 28 L922 28 L926 6 L931 48 L936 28 L960 28 L1000 28 L1008 22 L1014 28 L1022 28 L1026 6 L1031 48 L1036 28 L1060 28 L1100 28 L1108 22 L1114 28 L1122 28 L1126 6 L1131 48 L1136 28 L1160 28 L1200 28" />
        </svg>
        <b>72 bpm</b>
      </div>
      <footer>
        <span>
          <i className="c0" /> 5 clusters
        </span>
        <span>resolution 0.8</span>
        <span>marker genes checked</span>
      </footer>
    </div>
  );
}
function Hero() {
  const ready = useReady();
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const f = formatsFor(p)[0];
  return (
    <section className={`p10-hero${ready ? " is-ready" : ""}`} aria-labelledby="p10-h">
      <div className="sc-container p10-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <SLink href="/school/academics/research-discovery">{d.shortName}</SLink>
            <span>/</span>
            <span aria-current="page">Programme {p.n}</span>
          </nav>
          <span className="p10-eyebrow">Research & Discovery · biology, pharmacy and medicine</span>
          <h1 id="p10-h" className="p10-hero__title">
            <span className="ln">
              <span>Computational Biology</span>
            </span>
            <span className="ln">
              <em>& Biomedical Data Science.</em>
            </span>
          </h1>
          <p className="p10-hero__tagline">{p.tagline}</p>
          <p className="p10-hero__lead">{p.short || p.overview[0]}</p>
          <div className="p10-hero__btns">
            <SLink href="#apply" className="sc-btn sc-btn--primary">
              Apply now <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#validate" className="sc-btn sc-btn--ghost">
              Validate a model <ArrowRight aria-hidden />
            </SLink>
          </div>
          <dl className="p10-hero__meta">
            <div>
              <dt>Format</dt>
              <dd>{f.name}</dd>
            </div>
            <div>
              <dt>Duration</dt>
              <dd>4 or 12 months</dd>
            </div>
            <div>
              <dt>Modules</dt>
              <dd>{pad(p.modules.length)}</dd>
            </div>
          </dl>
        </div>
        <div>
          <Umap />
          <span className="p10-umap__sticker s1">validated ✓</span>
          <span className="p10-umap__sticker s2">n = 180 cells</span>
        </div>
      </div>
    </section>
  );
}

/* ───────── Overview: from bench and bedside to evidence ───────── */
function Overview() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const chain = [
    { I: Database, k: "Your data", b: "Genomic, omics, imaging or clinical records" },
    {
      I: HeartPulse,
      k: "Rigorous computation",
      b: "Reproducible pipelines and correct statistics",
    },
    { I: ShieldCheck, k: "Validation", b: "Tested against external or held-out evidence" },
    { I: Stethoscope, k: "Clinical relevance", b: "Findings a clinician can read and question" },
  ];
  return (
    <section className="p10-sec is-white" id="overview">
      <div ref={ref} className={`sc-container p10-ov${seen ? " is-in" : ""}`}>
        <div>
          <span className="p10-k">Overview</span>
          <h2 className="p10-h2">
            Turning biomedical data <em>into evidence.</em>
          </h2>
          {p.overview.map((o) => (
            <p key={o} className="p10-ov__p">
              {o}
            </p>
          ))}
          <p className="p10-ov__why">{p.whyNow}</p>
        </div>
        <div className="p10-ov__side">
          <ol className="p10-chain">
            {chain.map(({ I, k, b }, i) => (
              <li key={k} style={{ ["--i" as string]: i }}>
                <span>
                  <I aria-hidden />
                </span>
                <div>
                  <b>{k}</b>
                  <p>{b}</p>
                </div>
              </li>
            ))}
          </ol>
          <dl className="p10-ov__who" id="who">
            <div>
              <dt>Who it is for</dt>
              <dd>{p.whoShouldApply}</dd>
            </div>
            <div>
              <dt>Assumed</dt>
              <dd>{p.prerequisites}</dd>
            </div>
            <div>
              <dt>Note</dt>
              <dd>{d.intro[1]}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ───────── Curriculum as a pipeline graph ───────── */
function Pipeline() {
  const p = programmeBySlug(SLUG)!;
  const [active, setActive] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const m = p.modules[active];
  const input = ["FASTQ reads", "Omics matrices", "EHR & imaging", "Labelled cohorts"];
  return (
    <div ref={ref} className={`p10-pipe${seen ? " is-in" : ""}`}>
      <div className="p10-pipe__dag" role="tablist" aria-label="Modules">
        {p.modules.map((x, i) => (
          <div key={x.title} className="p10-pipe__lane" style={{ ["--i" as string]: i }}>
            <span className="p10-pipe__in">{input[i]}</span>
            <i className="p10-pipe__edge" aria-hidden />
            <button
              type="button"
              role="tab"
              aria-selected={i === active}
              className={i === active ? "is-on" : undefined}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
            >
              <small>process {pad(i + 1)}</small>
              <b>{x.title}</b>
            </button>
            <i className="p10-pipe__edge is-out" aria-hidden />
          </div>
        ))}
        <div className="p10-pipe__sink" aria-hidden>
          <small>output</small>
          <b>Validated evidence</b>
        </div>
      </div>
      <article className="p10-pipe__card" key={m.title} role="tabpanel" aria-live="polite">
        <span className="p10-k is-light">Module {pad(active + 1)}</span>
        <h3>{m.title}</h3>
        <p className="p10-pipe__out">{m.outcome}.</p>
        <ul>
          {m.topics.map((t, i) => (
            <li key={t} style={{ ["--i" as string]: i }}>
              <Check aria-hidden /> {t}
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}

/* ───────── Multi-omics: layers that align into one picture ───────── */
function Omics() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const layers = [
    { k: "Genome", b: "variants" },
    { k: "Transcriptome", b: "expression" },
    { k: "Proteome", b: "abundance" },
    { k: "Clinical", b: "outcomes" },
  ];
  return (
    <div ref={ref} className={`p10-om${seen ? " is-in" : ""}`}>
      <div className="p10-om__stack" aria-hidden>
        {layers.map((l, i) => (
          <div key={l.k} className={`p10-om__layer l${i}`} style={{ ["--i" as string]: i }}>
            <b>{l.k}</b>
            <span>
              {Array.from({ length: 14 }, (_, k) => (
                <i
                  key={k}
                  style={{ opacity: Math.round((0.25 + rnd(i * 20 + k) * 0.75) * 100) / 100 }}
                />
              ))}
            </span>
            <small>{l.b}</small>
          </div>
        ))}
        <span className="p10-om__beam" />
      </div>
      <div className="p10-om__txt">
        <span className="p10-k">Module 02 · {p.modules[1].title}</span>
        <h2 className="p10-h2">
          Four layers, <em>one biological picture.</em>
        </h2>
        <p>
          {p.modules[1].outcome}. Each layer alone is noisy; together, a pathway either holds up
          across all of them or it does not.
        </p>
        <ul>
          {p.modules[1].topics.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ───────── Validation lab: internal vs external cohort ───────── */
type Pt = { s: number; y: 0 | 1 };
function cohort(seed: number, shift: number): Pt[] {
  return Array.from({ length: 200 }, (_, i) => {
    const y = (i % 2) as 0 | 1;
    const noise = rnd(seed + i) * 0.55 + rnd(seed + i * 3) * 0.25;
    const s = y
      ? 0.32 + noise - shift * rnd(seed + i * 7)
      : 0.02 + noise * 0.9 + shift * 0.4 * rnd(seed + i * 5);
    return { s: Math.min(1, Math.max(0, s)), y };
  });
}
const INTERNAL = cohort(11, 0);
const EXTERNAL = cohort(311, 0.35);
function rates(pts: Pt[], t: number) {
  const P = pts.filter((p) => p.y === 1).length;
  const N = pts.length - P;
  const tp = pts.filter((p) => p.y === 1 && p.s >= t).length;
  const fp = pts.filter((p) => p.y === 0 && p.s >= t).length;
  return { tpr: tp / P, fpr: fp / N };
}
function roc(pts: Pt[]) {
  const ts = Array.from({ length: 41 }, (_, k) => 1 - k / 40);
  const r = ts.map((t) => rates(pts, t));
  let auc = 0;
  for (let k = 1; k < r.length; k++)
    auc += (r[k].fpr - r[k - 1].fpr) * ((r[k].tpr + r[k - 1].tpr) / 2);
  return { r, auc };
}
const RI = roc(INTERNAL);
const RE = roc(EXTERNAL);
const path = (r: { tpr: number; fpr: number }[]) =>
  r
    .map(
      (p, k) => `${k ? "L" : "M"}${Math.round(30 + p.fpr * 240)} ${Math.round(270 - p.tpr * 240)}`,
    )
    .join(" ");
function Validation() {
  const [t, setT] = useState(0.5);
  const [ext, setExt] = useState(false);
  const pts = ext ? EXTERNAL : INTERNAL;
  const cur = useMemo(() => rates(pts, t), [pts, t]);
  const auc = ext ? RE.auc : RI.auc;
  return (
    <div className="p10-val">
      <div className="p10-val__plot">
        <div className="p10-val__tabs" role="tablist" aria-label="Cohort">
          <button
            type="button"
            role="tab"
            aria-selected={!ext}
            className={!ext ? "is-on" : undefined}
            onClick={() => setExt(false)}
          >
            Development cohort
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={ext}
            className={ext ? "is-on" : undefined}
            onClick={() => setExt(true)}
          >
            External hospital
          </button>
        </div>
        <svg viewBox="0 0 300 300" role="img" aria-label={`ROC curve, AUC ${auc.toFixed(2)}`}>
          <path d="M30 270 H270 M30 270 V30" className="r-axis" />
          <path d="M30 270 L270 30" className="r-diag" />
          <path d={path(RI.r)} className={`r-curve is-int${ext ? " is-dim" : ""}`} />
          {ext ? <path d={path(RE.r)} className="r-curve is-ext" /> : null}
          <circle
            cx={Math.round(30 + cur.fpr * 240)}
            cy={Math.round(270 - cur.tpr * 240)}
            r="8"
            className="r-pt"
          />
          <text x="150" y="295" className="r-lab">
            false positive rate
          </text>
          <text x="10" y="150" className="r-lab is-v" transform="rotate(-90 10 150)">
            true positive rate
          </text>
        </svg>
      </div>
      <div className="p10-val__ctl">
        <label htmlFor="p10-t">
          Decision threshold <b>{t.toFixed(2)}</b>
        </label>
        <input
          id="p10-t"
          type="range"
          min={0.05}
          max={0.95}
          step={0.01}
          value={t}
          onChange={(e) => setT(Number(e.target.value))}
        />
        <div className="p10-val__nums" aria-live="polite">
          <div>
            <small>AUC</small>
            <b className={ext ? "is-drop" : undefined}>{auc.toFixed(2)}</b>
          </div>
          <div>
            <small>Sensitivity</small>
            <b>{Math.round(cur.tpr * 100)}%</b>
          </div>
          <div>
            <small>Specificity</small>
            <b>{Math.round((1 - cur.fpr) * 100)}%</b>
          </div>
        </div>
        <p className="p10-val__verdict">
          {ext
            ? `On patients from a different hospital, discrimination falls from ${RI.auc.toFixed(2)} to ${RE.auc.toFixed(2)}. A model that looked ready was not.`
            : "On the data it was built with, the model looks excellent. Now switch to the external hospital."}
        </p>
        <p className="p10-fine">
          Simulated cohorts. From Module 04, “External validation”, and the “Validation first”
          signature experience.
        </p>
      </div>
    </div>
  );
}

/* ───────── Responsible data: what a clinical dataset demands ───────── */
function DataEthics() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLOListElement>();
  const m = p.modules[2];
  const rows = [
    { k: "Standards", b: `${m.topics[0]}: data in shared formats, so results can be compared.` },
    { k: "Images", b: `${m.topics[1]}: pixels are data too, with their own artefacts and biases.` },
    { k: "Consent", b: `${m.topics[2]}: approvals and de-identification come before analysis.` },
    {
      k: "Fairness",
      b: `${p.modules[3].topics[1]}: check performance across groups, not only on average.`,
    },
  ];
  return (
    <ol ref={ref} className={`p10-eth${seen ? " is-in" : ""}`}>
      {rows.map((r, i) => (
        <li key={r.k} style={{ ["--i" as string]: i }}>
          <span>{pad(i + 1)}</span>
          <b>{r.k}</b>
          <p>{r.b}</p>
        </li>
      ))}
    </ol>
  );
}

/* ───────── Signatures, tools, projects, capstone ───────── */
function Signatures() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p10-sig${seen ? " is-in" : ""}`}>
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
function Tools() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p10-tools${seen ? " is-in" : ""}`}>
      <ul>
        {p.tools.map((t, i) => (
          <li key={t} style={{ ["--i" as string]: i }}>
            <i>{pad(i + 1)}</i>
            {t}
          </li>
        ))}
      </ul>
      <div className="p10-tools__mix">
        {p.mix.map((m, i) => (
          <div key={m.label} style={{ ["--i" as string]: i }}>
            <b>{m.value}%</b>
            <span>
              <i style={{ height: `${m.value * 2.2}%` }} />
            </span>
            <small>{m.label}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
function Projects() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const tags = ["Integration", "Clinical prediction", "Manuscript"];
  return (
    <div ref={ref} className={`p10-proj${seen ? " is-in" : ""}`}>
      {p.projects.map((pr, i) => (
        <article key={pr} style={{ ["--i" as string]: i }}>
          <small>{tags[i]}</small>
          <b>{pr}</b>
          <span className="p10-proj__bar" aria-hidden>
            <i />
          </span>
        </article>
      ))}
      <p className="p10-fine">Example projects; briefs vary by cohort.</p>
    </div>
  );
}
function Capstone() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const list = [
    "Question stated precisely",
    "Data provenance and approvals documented",
    "Pipeline reproducible from raw data",
    "Statistics appropriate and corrected",
    "Externally or held-out validated",
    "Limitations written plainly",
  ];
  return (
    <div ref={ref} className={`p10-cap${seen ? " is-in" : ""}`}>
      <div>
        <span className="p10-k is-light">Capstone</span>
        <h2 className="p10-h2 is-light">
          {p.capstone.title}, <em>to manuscript standard.</em>
        </h2>
        <p>{p.capstone.body}</p>
        <p className="p10-fine is-light">{p.signature[2].body}</p>
      </div>
      <div className="p10-cap__check">
        <header>
          <b>Reviewer checklist</b>
          <span>sample</span>
        </header>
        <ul>
          {list.map((x, i) => (
            <li key={x} style={{ ["--i" as string]: i }}>
              <span>
                <Check aria-hidden />
              </span>
              {x}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ───────── Outcomes, format, careers ───────── */
function Outcomes() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p10-out${seen ? " is-in" : ""}`}>
      <ol>
        {p.outcomes.map((o, i) => (
          <li key={o} style={{ ["--i" as string]: i }}>
            <span>{pad(i + 1)}</span>
            <b>{o}</b>
          </li>
        ))}
      </ol>
      <div className="p10-out__assess" id="assessment">
        <span className="p10-k">Assessment</span>
        {d.assessment.map((a) => (
          <div key={a.method}>
            <b>{a.method}</b>
            <p>{a.body}</p>
          </div>
        ))}
        <p className="p10-fine">{d.mentorship}</p>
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
    <div ref={ref} className={`p10-fmt${seen ? " is-in" : ""}`}>
      {formatsFor(p).map((x) => (
        <div className="p10-fmt__card" key={x.id}>
          <small>{x.name}</small>
          <b>{x.duration}</b>
          <p>{x.description}</p>
          <Price fee={x.fee} founding={x.founding} />
        </div>
      ))}
      <ol className="p10-fmt__phases">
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
    <div ref={ref} className={`p10-car${seen ? " is-in" : ""}`}>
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
  "research-ai-for-scientific-research",
  "up-biotechnology-computational-life-sciences",
  "up-applied-artificial-intelligence",
];
function NextSteps() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p10-next${seen ? " is-in" : ""}`}>
      {NEXT.map((s, i) => {
        const r = programmeBySlug(s)!;
        return (
          <SLink
            key={s}
            href={`/school/programmes/${s}`}
            className="p10-nx"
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
export function CompBioBiomedPage() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const faqs = [
    ...d.faqs,
    { q: "What do I need before I start?", a: p.prerequisites },
    { q: "How is the programme delivered?", a: d.delivery },
    { q: "What does it cost?", a: FEES.text },
  ];
  return (
    <div className="ab p10 sc-noar">
      <Hero />
      <Overview />

      <section className="p10-sec is-night" id="pipeline">
        <div className="sc-container">
          <div className="p10-head">
            <div>
              <span className="p10-k is-light">Curriculum</span>
              <h2 className="p10-h2 is-light">
                Four processes, <em>one reproducible pipeline.</em>
              </h2>
            </div>
            <p className="is-light">
              Each module takes a kind of biomedical data in and produces something you can trust.
              Pick a process to open it.
            </p>
          </div>
          <Pipeline />
        </div>
      </section>

      <section className="p10-sec is-white" id="omics">
        <div className="sc-container">
          <Omics />
        </div>
      </section>

      <section className="p10-sec is-mist" id="validate">
        <div className="sc-container">
          <div className="p10-head">
            <div>
              <span className="p10-k">Validation first · try it</span>
              <h2 className="p10-h2">
                Good on your data <em>is not good enough.</em>
              </h2>
            </div>
            <p>
              {p.signature[1].body} Move the threshold, then test the same model on patients from
              another hospital.
            </p>
          </div>
          <Validation />
        </div>
      </section>

      <section className="p10-sec is-white" id="data">
        <div className="sc-container">
          <div className="p10-head">
            <div>
              <span className="p10-k">Module 03 · {p.modules[2].title}</span>
              <h2 className="p10-h2">
                {p.modules[2].outcome.split(" ").slice(0, 4).join(" ")}{" "}
                <em>{p.modules[2].outcome.split(" ").slice(4).join(" ")}.</em>
              </h2>
            </div>
            <p>
              Patient data comes with obligations. Learners remain responsible for their own
              data-protection and ethics approvals.
            </p>
          </div>
          <DataEthics />
        </div>
      </section>

      <section className="p10-sec is-night" id="experiences">
        <div className="sc-container">
          <div className="p10-head">
            <div>
              <span className="p10-k is-light">Signature experiences</span>
              <h2 className="p10-h2 is-light">
                Your data, <em>your question.</em>
              </h2>
            </div>
            <p className="is-light">{d.appliedLearning}</p>
          </div>
          <Signatures />
        </div>
      </section>

      <section className="p10-sec is-mist" id="tools">
        <div className="sc-container">
          <div className="p10-head">
            <div>
              <span className="p10-k">Tools & learning mix</span>
              <h2 className="p10-h2">
                Built to run <em>at scale.</em>
              </h2>
            </div>
          </div>
          <Tools />
        </div>
      </section>

      <section className="p10-sec is-white" id="projects">
        <div className="sc-container">
          <div className="p10-head">
            <div>
              <span className="p10-k">Project experience</span>
              <h2 className="p10-h2">
                Three studies, <em>each validated.</em>
              </h2>
            </div>
          </div>
          <Projects />
        </div>
      </section>

      <section className="p10-sec is-night" id="capstone">
        <div className="sc-container">
          <Capstone />
        </div>
      </section>

      <section className="p10-sec is-white" id="outcomes">
        <div className="sc-container">
          <div className="p10-head">
            <div>
              <span className="p10-k">Outcomes & assessment</span>
              <h2 className="p10-h2">
                What you leave <em>able to do.</em>
              </h2>
            </div>
            <p>On completion, researchers should be able to:</p>
          </div>
          <Outcomes />
        </div>
      </section>

      <section className="p10-sec is-mist" id="format">
        <div className="sc-container">
          <div className="p10-head">
            <div>
              <span className="p10-k">Format & eligibility</span>
              <h2 className="p10-h2">
                Part-time, <em>around your lab or clinic.</em>
              </h2>
            </div>
          </div>
          <Format />
        </div>
      </section>

      <section className="p10-sec is-night" id="careers">
        <div className="sc-container">
          <div className="p10-head">
            <div>
              <span className="p10-k is-light">Where it applies</span>
              <h2 className="p10-h2 is-light">
                From discovery <em>to translation.</em>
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

      <section className="p10-sec is-white" id="faq">
        <div className="sc-container p10-faq">
          <div>
            <span className="p10-k">Questions</span>
            <h2 className="p10-h2">
              Frequently <em>asked.</em>
            </h2>
            <p className="p10-disc">{DISCLOSURE.short}</p>
          </div>
          <FAQ items={faqs} />
        </div>
      </section>

      <section className="p10-sec is-night" id="apply">
        <div className="sc-container p10-apply">
          <div>
            <span className="p10-k is-light">Apply · founding cohort</span>
            <h2 className="p10-h2 is-light">
              Evidence that holds up <em>outside your lab.</em>
            </h2>
            <p className="p10-apply__lead">
              Applications are open for the founding cohort: ₹4,999 for 4 months or ₹14,999 for 12 months, with a live industry-partner project from the first month.
            </p>
            <SLink href="/school/admissions" className="sc-btn sc-btn--ghost">
              How admissions work <ArrowRight aria-hidden />
            </SLink>
          </div>
          <div className="p10-form">
            <AdmissionsEnquiryForm programme={p.slug} />
          </div>
        </div>
      </section>

      <section className="p10-sec is-mist" id="next">
        <div className="sc-container">
          <div className="p10-head">
            <div>
              <span className="p10-k">Keep exploring</span>
              <h2 className="p10-h2">
                Related <em>programmes.</em>
              </h2>
            </div>
          </div>
          <NextSteps />
          <div className="p10-fb">
            <PageFeedback id={`programme:${p.slug}`} />
          </div>
        </div>
      </section>
    </div>
  );
}
