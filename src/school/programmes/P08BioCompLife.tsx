import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  Dna,
  FlaskConical,
  Microscope,
  Sparkles,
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
 * Programme 08 · Undergraduate & Professional School · Biotechnology & Computational Life Sciences.
 * For BSc/BPharm biologists, no coding required. Built as a dry lab.
 * Prefix .p08-. Illustrative copy: CONTENT_REVIEW.md §28.8.
 */
const SLUG = "up-biotechnology-computational-life-sciences";
const pad = (n: number) => String(n).padStart(2, "0");
const BASE: Record<string, string> = { A: "a", T: "t", G: "g", C: "c" };

function useReady(ms = 80) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return ready;
}

/* ───────── Hero: a DNA helix beside a genome-browser track ───────── */
const HELIX = "ATGCGTACCTGAGCTTAGCA";
function Helix() {
  const n = HELIX.length;
  return (
    <div className="p08-helix" aria-hidden>
      {HELIX.split("").map((b, i) => (
        <span key={i} className="p08-rung" style={{ ["--i" as string]: i, ["--n" as string]: n }}>
          <i className={`b-${BASE[b]}`}>{b}</i>
          <em />
          <i className={`b-${BASE[{ A: "T", T: "A", G: "C", C: "G" }[b] as string]}`}>
            {{ A: "T", T: "A", G: "C", C: "G" }[b]}
          </i>
        </span>
      ))}
    </div>
  );
}
function Browser() {
  const genes = [
    { x: 4, w: 22, k: "TP53", s: "+" },
    { x: 34, w: 14, k: "MDM2", s: "−" },
    { x: 56, w: 26, k: "CDKN1A", s: "+" },
  ];
  const cov = [
    3, 5, 8, 12, 18, 24, 22, 19, 14, 9, 7, 11, 16, 23, 28, 26, 20, 13, 8, 6, 9, 14, 19, 17, 12, 8,
    5, 4,
  ];
  return (
    <div className="p08-gb" aria-hidden>
      <header>
        <b>chr17 : 7,668,402 – 7,687,550</b>
        <span>genome browser · sample</span>
      </header>
      <div className="p08-gb__ruler">
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <div className="p08-gb__cov">
        {cov.map((v, i) => (
          <i key={i} style={{ height: `${(v / 28) * 100}%`, ["--i" as string]: i }} />
        ))}
      </div>
      <div className="p08-gb__genes">
        {genes.map((g, i) => (
          <span key={g.k} style={{ left: `${g.x}%`, width: `${g.w}%`, ["--i" as string]: i }}>
            <b>{g.k}</b>
            <small>{g.s} strand</small>
          </span>
        ))}
      </div>
      <div className="p08-gb__seq">
        {"GCTTCGAGATGTTCCGAGAGCTGAATGAGGCC".split("").map((b, i) => (
          <i key={i} className={`b-${BASE[b]}`}>
            {b}
          </i>
        ))}
      </div>
    </div>
  );
}
function Hero() {
  const ready = useReady();
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  return (
    <section className={`p08-hero${ready ? " is-ready" : ""}`} aria-labelledby="p08-h">
      <div className="sc-container p08-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <SLink href="/school/academics/undergraduate-professional">{d.shortName}</SLink>
            <span>/</span>
            <span aria-current="page">Programme {p.n}</span>
          </nav>
          <span className="p08-eyebrow">For biologists · no prior coding required</span>
          <h1 id="p08-h" className="p08-hero__title">
            <span className="ln">
              <span>Biotechnology &</span>
            </span>
            <span className="ln">
              <em>Computational Life Sciences.</em>
            </span>
          </h1>
          <p className="p08-hero__tagline">{p.tagline}</p>
          <p className="p08-hero__lead">{p.short}</p>
          <div className="p08-hero__btns">
            <SLink href="#apply" className="sc-btn sc-btn--primary">
              Apply now <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#plasmid" className="sc-btn sc-btn--ghost">
              Map the curriculum <ArrowRight aria-hidden />
            </SLink>
          </div>
        </div>
        <div className="p08-hero__lab">
          <Helix />
          <Browser />
        </div>
      </div>
    </section>
  );
}

/* ───────── Wet lab → dry lab ───────── */
function BenchToCode() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const pairs = [
    ["Pipette and gel", "Python and a notebook"],
    ["Run a PCR", "Align a million reads"],
    ["Stain a slide", "Plot an expression matrix"],
    ["Crystallise a protein", "Predict its structure"],
    ["Read the literature", "Search it with an agent, then verify"],
  ];
  return (
    <section className="p08-sec is-paper" id="overview">
      <div ref={ref} className={`sc-container p08-btc${seen ? " is-in" : ""}`}>
        <div>
          <span className="p08-k">Overview</span>
          <h2 className="p08-h2">
            You already think like a biologist. <em>Now compute like one.</em>
          </h2>
          {p.overview.map((o) => (
            <p key={o} className="p08-btc__p">
              {o}
            </p>
          ))}
          <p className="p08-btc__why">{p.whyNow}</p>
        </div>
        <div className="p08-btc__table">
          <div className="p08-btc__head">
            <span>
              <FlaskConical aria-hidden /> Wet lab
            </span>
            <span>
              <Dna aria-hidden /> Dry lab
            </span>
          </div>
          {pairs.map(([a, b], i) => (
            <div key={a} className="p08-btc__row" style={{ ["--i" as string]: i }}>
              <span>{a}</span>
              <i aria-hidden>→</i>
              <b>{b}</b>
            </div>
          ))}
          <div className="p08-btc__who" id="who">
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

/* ───────── Curriculum: a plasmid map with five feature arcs ───────── */
const COL = ["#4fd1b5", "#e45b9b", "#f2c46b", "#7fa8ff", "#ff8a5c"];
const arc = (a0: number, a1: number, r: number) => {
  const p = (a: number) => [Math.round(200 + r * Math.cos(a)), Math.round(200 + r * Math.sin(a))];
  const [x0, y0] = p(a0);
  const [x1, y1] = p(a1);
  return `M${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1} ${y1}`;
};
function Plasmid() {
  const p = programmeBySlug(SLUG)!;
  const [active, setActive] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const n = p.modules.length;
  const seg = (Math.PI * 2) / n;
  const m = p.modules[active];
  return (
    <div ref={ref} className={`p08-pl${seen ? " is-in" : ""}`}>
      <div className="p08-pl__map">
        <svg viewBox="0 0 400 400" aria-hidden>
          <circle cx="200" cy="200" r="150" className="pl-ring" />
          <circle cx="200" cy="200" r="142" className="pl-ring2" />
          {Array.from({ length: 60 }, (_, k) => {
            const a = (k / 60) * Math.PI * 2;
            return (
              <path
                key={k}
                d={`M${Math.round(200 + 160 * Math.cos(a))} ${Math.round(200 + 160 * Math.sin(a))} L${Math.round(200 + (k % 5 ? 165 : 172) * Math.cos(a))} ${Math.round(200 + (k % 5 ? 165 : 172) * Math.sin(a))}`}
                className="pl-tick"
              />
            );
          })}
          {p.modules.map((_, i) => {
            const a0 = -Math.PI / 2 + i * seg + 0.05;
            const a1 = a0 + seg - 0.1;
            return (
              <path
                key={i}
                d={arc(a0, a1, 146)}
                className={`pl-arc${i === active ? " is-on" : ""}`}
                style={{ stroke: COL[i], ["--i" as string]: i }}
                pathLength={1}
              />
            );
          })}
        </svg>
        {p.modules.map((x, i) => {
          const a = -Math.PI / 2 + (i + 0.5) * seg;
          return (
            <button
              key={x.title}
              type="button"
              className={`p08-pl__lbl${i === active ? " is-on" : ""}`}
              style={{
                left: `${50 + 47 * Math.cos(a)}%`,
                top: `${50 + 47 * Math.sin(a)}%`,
                ["--c" as string]: COL[i],
              }}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
            >
              <i />
              {x.title}
            </button>
          );
        })}
        <div className="p08-pl__core">
          <small>pOIQ-08</small>
          <b>{p.modules.reduce((k, x) => k + x.topics.length, 0)} topics</b>
          <span>5 modules</span>
        </div>
      </div>
      <article
        className="p08-pl__card"
        key={m.title}
        aria-live="polite"
        style={{ ["--c" as string]: COL[active] }}
      >
        <span className="p08-k">Module {pad(active + 1)} · feature</span>
        <h3>{m.title}</h3>
        <p className="p08-pl__out">{m.outcome}.</p>
        <ul>
          {m.topics.map((t, i) => (
            <li key={t} style={{ ["--i" as string]: i }}>
              <i />
              {t}
            </li>
          ))}
        </ul>
        <div className="p08-pl__nav">
          <button
            type="button"
            onClick={() => setActive((a) => (a + n - 1) % n)}
            aria-label="Previous module"
          >
            <ArrowLeft aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => setActive((a) => (a + 1) % n)}
            aria-label="Next module"
          >
            <ArrowRight aria-hidden />
          </button>
        </div>
      </article>
    </div>
  );
}

/* ───────── Alignment lab: slide one sequence against another ───────── */
const REF = "GATTACAGGCTAACGTTAGC";
const QRY = "CAGGCTAACGTT";
function AlignLab() {
  const [off, setOff] = useState(0);
  const max = REF.length - QRY.length;
  const score = useMemo(
    () => QRY.split("").reduce((s, b, i) => s + (REF[off + i] === b ? 1 : 0), 0),
    [off],
  );
  const best = useMemo(() => {
    let bo = 0;
    let bs = -1;
    for (let o = 0; o <= max; o++) {
      const s = QRY.split("").reduce((k, b, i) => k + (REF[o + i] === b ? 1 : 0), 0);
      if (s > bs) {
        bs = s;
        bo = o;
      }
    }
    return { bo, bs };
  }, [max]);
  const pct = Math.round((score / QRY.length) * 100);
  const scores = useMemo(
    () =>
      Array.from({ length: max + 1 }, (_, o) =>
        QRY.split("").reduce((k, b, i) => k + (REF[o + i] === b ? 1 : 0), 0),
      ),
    [max],
  );
  return (
    <div className="p08-al">
      <div className="p08-al__board">
        <div className="p08-al__row">
          <small>reference</small>
          <div>
            {REF.split("").map((b, i) => (
              <i key={i} className={`b-${BASE[b]}`}>
                {b}
              </i>
            ))}
          </div>
        </div>
        <div className="p08-al__row">
          <small />
          <div className="p08-al__bars">
            {REF.split("").map((b, i) => {
              const q = i - off;
              const inQ = q >= 0 && q < QRY.length;
              return (
                <span key={i} className={inQ ? (QRY[q] === b ? "is-m" : "is-x") : undefined} />
              );
            })}
          </div>
        </div>
        <div className="p08-al__row">
          <small>your read</small>
          <div
            style={{ transform: `translateX(calc(${off} * var(--cell)))` }}
            className="p08-al__q"
          >
            {QRY.split("").map((b, i) => (
              <i key={i} className={`b-${BASE[b]}${REF[off + i] === b ? " is-m" : ""}`}>
                {b}
              </i>
            ))}
          </div>
        </div>
      </div>
      <div className="p08-al__ctl">
        <label htmlFor="p08-off">
          Slide the read <b>offset {off}</b>
        </label>
        <input
          id="p08-off"
          type="range"
          min={0}
          max={max}
          value={off}
          onChange={(e) => setOff(Number(e.target.value))}
        />
        <div className="p08-al__score" aria-live="polite">
          <b>
            {score}/{QRY.length}
          </b>
          <span>bases match · {pct}% identity</span>
          {score === best.bs ? <em>Best alignment found.</em> : <em>Keep sliding.</em>}
        </div>
        <div className="p08-al__prof" aria-hidden>
          {scores.map((s, o) => (
            <i
              key={o}
              className={o === off ? "is-on" : undefined}
              style={{ height: `${(s / QRY.length) * 100}%` }}
            />
          ))}
        </div>
        <p className="p08-fine">
          Score at every offset. Alignment tools such as BLAST do this across whole genomes, with
          gaps and smarter scoring. From Module 02, “Sequence alignment”.
        </p>
      </div>
    </div>
  );
}

/* ───────── Expression lab: a volcano plot ───────── */
const PTS = Array.from({ length: 90 }, (_, i) => {
  const a = ((i * 37) % 97) / 97;
  const b = ((i * 61) % 89) / 89;
  const fc = Math.round((a * 2 - 1) * 4 * 10) / 10;
  const sig =
    Math.round((Math.abs(fc) * 1.1 + b * 2.4 + (Math.abs(fc) > 2.4 ? b * 2 : 0)) * 10) / 10;
  return { fc, sig, k: i };
});
const GENES = ["IL6", "CXCL8", "SOX2", "MYC", "FOS", "EGR1", "KRT5", "COL1A1"];
function Volcano() {
  const [fcT, setFcT] = useState(1.5);
  const [pT, setPT] = useState(2);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const up = PTS.filter((p) => p.fc >= fcT && p.sig >= pT).length;
  const down = PTS.filter((p) => p.fc <= -fcT && p.sig >= pT).length;
  const X = (fc: number) => Math.round(200 + fc * 45);
  const Y = (s: number) => Math.round(260 - s * 34);
  return (
    <div ref={ref} className={`p08-vo${seen ? " is-in" : ""}`}>
      <div className="p08-vo__plot">
        <svg viewBox="0 0 400 280" role="img" aria-label={`Volcano plot: ${up} up, ${down} down`}>
          <path d="M20 260 H380 M200 260 V20" className="v-axis" />
          <path d={`M${X(fcT)} 20 V260 M${X(-fcT)} 20 V260 M20 ${Y(pT)} H380`} className="v-thr" />
          {PTS.map((p) => {
            const cls = p.sig >= pT ? (p.fc >= fcT ? "is-up" : p.fc <= -fcT ? "is-dn" : "") : "";
            return (
              <circle
                key={p.k}
                cx={X(p.fc)}
                cy={Y(Math.min(7, p.sig))}
                r={cls ? 5 : 3.5}
                className={`v-pt ${cls}`}
                style={{ ["--i" as string]: p.k }}
              />
            );
          })}
          <text x="200" y="276" className="v-lab">
            log₂ fold change
          </text>
          <text x="26" y="30" className="v-lab is-l">
            −log₁₀ p
          </text>
        </svg>
      </div>
      <div className="p08-vo__ctl">
        <label>
          <span>
            Fold-change threshold <b>±{fcT.toFixed(1)}</b>
          </span>
          <input
            type="range"
            min={0.5}
            max={3}
            step={0.1}
            value={fcT}
            onChange={(e) => setFcT(Number(e.target.value))}
          />
        </label>
        <label>
          <span>
            Significance threshold <b>{pT.toFixed(1)}</b>
          </span>
          <input
            type="range"
            min={1}
            max={4}
            step={0.1}
            value={pT}
            onChange={(e) => setPT(Number(e.target.value))}
          />
        </label>
        <div className="p08-vo__count" aria-live="polite">
          <div className="is-up">
            <b>{up}</b>
            <small>up-regulated</small>
          </div>
          <div className="is-dn">
            <b>{down}</b>
            <small>down-regulated</small>
          </div>
        </div>
        <p className="p08-vo__note">
          Move the thresholds and the list of “interesting” genes changes. Choosing them honestly,
          and correcting for many tests, is part of “Statistical testing” in Module 03.
        </p>
        <ul className="p08-vo__genes" aria-hidden>
          {GENES.slice(0, Math.min(GENES.length, up + down)).map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
        <p className="p08-fine">Simulated data; gene labels are examples.</p>
      </div>
    </div>
  );
}

/* ───────── Structure: a protein ribbon ───────── */
function Structure() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const m = p.modules[3];
  return (
    <div ref={ref} className={`p08-st${seen ? " is-in" : ""}`}>
      <div className="p08-st__viz" aria-hidden>
        <svg viewBox="0 0 420 360">
          <path
            className="r-main"
            pathLength={1}
            d="M40 300 C 80 240, 30 200, 90 170 S 170 210, 150 140 S 70 90, 130 60 S 230 80, 220 140 S 300 200, 280 120 S 330 40, 370 90 S 340 220, 300 260 S 200 320, 160 280"
          />
          <path
            className="r-helix"
            pathLength={1}
            d="M220 140 q 8 -10 16 0 t 16 0 t 16 0 t 16 0 t 16 0"
          />
          <path
            className="r-sheet"
            d="M70 300 L130 300 L130 292 L150 306 L130 320 L130 312 L70 312Z"
          />
          <path
            className="r-sheet is-2"
            d="M300 260 L330 230 L324 224 L346 218 L340 240 L334 234 L304 264Z"
          />
          <circle cx="186" cy="196" r="16" className="r-lig" />
          <circle cx="186" cy="196" r="30" className="r-site" />
          <text x="186" y="244" className="r-lab">
            binding site
          </text>
        </svg>
      </div>
      <div className="p08-st__txt">
        <span className="p08-k is-light">Module 04 · {m.title}</span>
        <h3>{m.outcome}.</h3>
        <ul>
          {m.topics.map((t, i) => (
            <li key={t} style={{ ["--i" as string]: i }}>
              <span>{pad(i + 1)}</span>
              {t}
            </li>
          ))}
        </ul>
        <p className="p08-fine is-light">
          Example ribbon. Learners work with structure files in tools such as PyMOL and AI
          structure prediction.
        </p>
      </div>
    </div>
  );
}

/* ───────── Signature: dry-lab, journal club, AI studio ───────── */
function Signatures() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const icons = [Microscope, BookOpenCheck, Sparkles];
  return (
    <div ref={ref} className={`p08-sig${seen ? " is-in" : ""}`}>
      {p.signature.map((s, i) => {
        const I = icons[i];
        return (
          <article key={s.title} style={{ ["--i" as string]: i }}>
            <span>
              <I aria-hidden />
            </span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </article>
        );
      })}
    </div>
  );
}
function JournalClub() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const rows = [
    ["Question", "Is it precise, and does the data answer it?"],
    ["Method", "Would another lab get the same result?"],
    ["Statistics", "Were multiple comparisons corrected?"],
    ["Claims", "Does the conclusion go further than the evidence?"],
  ];
  return (
    <div ref={ref} className={`p08-jc${seen ? " is-in" : ""}`}>
      <div className="p08-jc__paper" aria-hidden>
        <small>Preprint · computational biology</small>
        <b>A paper under discussion</b>
        {Array.from({ length: 7 }, (_, i) => (
          <i key={i} style={{ width: `${70 + ((i * 13) % 30)}%` }} />
        ))}
        <span className="p08-jc__hl" />
      </div>
      <ol>
        {rows.map(([k, v], i) => (
          <li key={k} style={{ ["--i" as string]: i }}>
            <b>{k}</b>
            <span>{v}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ───────── Projects + capstone ───────── */
const PROJ_K = ["Genome annotation", "Differential expression", "Structure-based study"];
function Projects() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p08-proj${seen ? " is-in" : ""}`}>
      {p.projects.map((pr, i) => (
        <article key={pr} style={{ ["--i" as string]: i, ["--c" as string]: COL[i] }}>
          <span className="p08-proj__tube" aria-hidden>
            <i />
          </span>
          <small>
            Sample {pad(i + 1)} · {PROJ_K[i]}
          </small>
          <b>{pr}</b>
        </article>
      ))}
      <p className="p08-fine">Example projects; briefs vary by cohort.</p>
    </div>
  );
}
function Capstone() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const sections = [
    "Abstract",
    "Introduction",
    "Methods",
    "Results",
    "Discussion",
    "Data & code availability",
  ];
  return (
    <div ref={ref} className={`p08-cap${seen ? " is-in" : ""}`}>
      <div>
        <span className="p08-k is-light">Capstone</span>
        <h2 className="p08-h2 is-light">
          A computational biology study, <em>written up and defended.</em>
        </h2>
        <p className="p08-cap__p">{p.capstone.body}</p>
      </div>
      <div className="p08-note" aria-hidden>
        <header>
          <small>Research note</small>
          <b>Your study title</b>
          <span>You · mentor reviewed</span>
        </header>
        <ol>
          {sections.map((s, i) => (
            <li key={s} style={{ ["--i" as string]: i }}>
              <b>{s}</b>
              <i />
              <i />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ───────── Tools, outcomes, formats, careers ───────── */
function Tools() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p08-tools${seen ? " is-in" : ""}`}>
      <ul>
        {p.tools.map((t, i) => (
          <li key={t} style={{ ["--i" as string]: i, ["--c" as string]: COL[i % COL.length] }}>
            {t}
          </li>
        ))}
      </ul>
      <div className="p08-tools__mix">
        {p.mix.map((m, i) => (
          <div key={m.label} style={{ ["--i" as string]: i, ["--c" as string]: COL[i] }}>
            <span>
              <i style={{ width: `${m.value * 2}%` }} />
            </span>
            <b>{m.value}%</b>
            <small>{m.label}</small>
          </div>
        ))}
        <p className="p08-fine">
          {p.mix.find((m) => /Research/.test(m.label))?.value}% research and inquiry: double most
          undergraduate programmes here.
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
    <div ref={ref} className={`p08-out${seen ? " is-in" : ""}`}>
      <div className="p08-out__plate" aria-hidden>
        {p.outcomes.map((_, i) => (
          <i key={i} style={{ ["--i" as string]: i, ["--c" as string]: COL[i] }} />
        ))}
      </div>
      <ol>
        {p.outcomes.map((o, i) => (
          <li key={o} style={{ ["--i" as string]: i, ["--c" as string]: COL[i] }}>
            <span>{pad(i + 1)}</span>
            <b>{o}</b>
          </li>
        ))}
      </ol>
      <div className="p08-out__assess" id="assessment">
        <span className="p08-k">Assessment</span>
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
  return (
    <div ref={ref} className={`p08-fmts${seen ? " is-in" : ""}`}>
      {formatsFor(p).map((f, i) => (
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
  return (
    <div ref={ref} className={`p08-car${seen ? " is-in" : ""}`}>
      {p.careers.map((c, i) => (
        <div key={c} style={{ ["--i" as string]: i, ["--c" as string]: COL[i] }}>
          <i />
          <b>{c}</b>
        </div>
      ))}
    </div>
  );
}

const NEXT = [
  "research-computational-biology-biomedical-data-science",
  "research-ai-for-scientific-research",
  "up-data-science-business-analytics",
];
function NextSteps() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p08-next${seen ? " is-in" : ""}`}>
      {NEXT.map((s, i) => {
        const r = programmeBySlug(s)!;
        return (
          <SLink
            key={s}
            href={`/school/programmes/${s}`}
            className="p08-nx"
            style={{ ["--i" as string]: i }}
          >
            <img src={photo(r)} alt="" loading="lazy" />
            <span>
              <small>{i < 2 ? "Research next" : "Alongside"}</small>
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
export function BioCompLifePage() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const faqs = [
    {
      q: "Do I need to know how to code?",
      a: `No prior coding is required. The first module, “${p.modules[0].title}”, starts from first steps.`,
    },
    { q: "What do I need before I start?", a: p.prerequisites },
    { q: "How is the programme delivered?", a: d.delivery },
    { q: "What does it cost?", a: FEES.text },
    ...d.faqs,
  ];
  return (
    <div className="ab p08 sc-noar">
      <Hero />
      <BenchToCode />

      <section className="p08-sec is-deep" id="plasmid">
        <div className="sc-container">
          <div className="p08-head">
            <div>
              <span className="p08-k is-light">Curriculum</span>
              <h2 className="p08-h2 is-light">
                Five modules, <em>one construct.</em>
              </h2>
            </div>
            <p className="is-light">
              From your first line of code to AI-assisted research. Each module is a feature on the
              map. Pick one to read what it does.
            </p>
          </div>
          <Plasmid />
        </div>
      </section>

      <section className="p08-sec is-paper" id="align">
        <div className="sc-container">
          <div className="p08-head">
            <div>
              <span className="p08-k">Dry lab · try it</span>
              <h2 className="p08-h2">
                Where does <em>this read belong?</em>
              </h2>
            </div>
            <p>
              Sequencers produce short reads. Bioinformatics finds where each one fits. Slide the
              read along the reference until the bases line up.
            </p>
          </div>
          <AlignLab />
        </div>
      </section>

      <section className="p08-sec is-mint" id="expression">
        <div className="sc-container">
          <div className="p08-head">
            <div>
              <span className="p08-k">Biological data science · try it</span>
              <h2 className="p08-h2">
                Which genes <em>actually changed?</em>
              </h2>
            </div>
            <p>
              A volcano plot of a differential-expression experiment. The thresholds you choose
              decide which genes you report.
            </p>
          </div>
          <Volcano />
        </div>
      </section>

      <section className="p08-sec is-deep" id="structure">
        <div className="sc-container">
          <Structure />
        </div>
      </section>

      <section className="p08-sec is-paper" id="experiences">
        <div className="sc-container">
          <div className="p08-head">
            <div>
              <span className="p08-k">Signature experiences</span>
              <h2 className="p08-h2">
                Compute, critique, <em>and verify.</em>
              </h2>
            </div>
            <p>{d.appliedLearning}</p>
          </div>
          <Signatures />
          <JournalClub />
        </div>
      </section>

      <section className="p08-sec is-mint" id="projects">
        <div className="sc-container">
          <div className="p08-head">
            <div>
              <span className="p08-k">Project experience</span>
              <h2 className="p08-h2">
                Three analyses <em>on real biological data.</em>
              </h2>
            </div>
          </div>
          <Projects />
        </div>
      </section>

      <section className="p08-sec is-deep" id="capstone">
        <div className="sc-container">
          <Capstone />
        </div>
      </section>

      <section className="p08-sec is-paper" id="tools">
        <div className="sc-container">
          <div className="p08-head">
            <div>
              <span className="p08-k">Tools & learning mix</span>
              <h2 className="p08-h2">
                The computational biologist’s <em>bench.</em>
              </h2>
            </div>
          </div>
          <Tools />
        </div>
      </section>

      <section className="p08-sec is-mint" id="outcomes">
        <div className="sc-container">
          <div className="p08-head">
            <div>
              <span className="p08-k">Outcomes & assessment</span>
              <h2 className="p08-h2">
                What you leave <em>able to do.</em>
              </h2>
            </div>
            <p>{d.mentorship}</p>
          </div>
          <Outcomes />
        </div>
      </section>

      <section className="p08-sec is-paper" id="formats">
        <div className="sc-container">
          <div className="p08-head">
            <div>
              <span className="p08-k">Formats & duration</span>
              <h2 className="p08-h2">
                Alongside your degree <em>or your lab job.</em>
              </h2>
            </div>
            <p>{d.eligibility}</p>
          </div>
          <Formats />
        </div>
      </section>

      <section className="p08-sec is-deep" id="careers">
        <div className="sc-container">
          <div className="p08-head">
            <div>
              <span className="p08-k is-light">Career relevance</span>
              <h2 className="p08-h2 is-light">
                Where biology <em>needs computation.</em>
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

      <section className="p08-sec is-paper" id="faq">
        <div className="sc-container p08-faq">
          <div>
            <span className="p08-k">Questions</span>
            <h2 className="p08-h2">
              Frequently <em>asked.</em>
            </h2>
            <p className="p08-disc">{DISCLOSURE.short}</p>
          </div>
          <FAQ items={faqs} />
        </div>
      </section>

      <section className="p08-sec is-deep" id="apply">
        <div className="sc-container p08-apply">
          <div>
            <span className="p08-k is-light">Apply · founding cohort</span>
            <h2 className="p08-h2 is-light">
              Biology, <em>now computable.</em>
            </h2>
            <p className="p08-apply__lead">
              Applications are open for the founding cohort: ₹4,999 for 4 months or ₹14,999 for 12 months, with a live industry-partner project from the first month.
            </p>
            <SLink href="/school/admissions" className="sc-btn sc-btn--ghost">
              How admissions work <ArrowRight aria-hidden />
            </SLink>
          </div>
          <div className="p08-form">
            <AdmissionsEnquiryForm programme={p.slug} />
          </div>
        </div>
      </section>

      <section className="p08-sec is-mint" id="next">
        <div className="sc-container">
          <div className="p08-head">
            <div>
              <span className="p08-k">Keep exploring</span>
              <h2 className="p08-h2">
                Related <em>programmes.</em>
              </h2>
            </div>
          </div>
          <NextSteps />
          <div className="p08-fb">
            <PageFeedback id={`programme:${p.slug}`} />
          </div>
        </div>
      </section>
    </div>
  );
}
