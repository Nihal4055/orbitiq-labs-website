import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileSpreadsheet,
  GitFork,
  Play,
  Star,
} from "lucide-react";
import { programmeBySlug, formatsFor } from "../content/programmes";
import { divisionBySlug } from "../content/divisions";
import { FEES } from "../content/admissions";
import { DISCLOSURE } from "../content/institution";
import { FormatFees, SLink } from "../components/primitives";
import { FAQ } from "../components/Interactive";
import { AdmissionsEnquiryForm } from "../components/Forms";
import { PageFeedback } from "../components/Engage";
import { useSeen } from "../components/about/AboutParts";
import { photo } from "../components/academics/AcadParts";

/**
 * Programme 03 · Frontier Launchpad · Artificial Intelligence & Data Science.
 * For Class 11–12 / PU learners. Built as a live data-science notebook.
 * Prefix .p03-. Illustrative copy is listed in CONTENT_REVIEW.md §28.3.
 */
const SLUG = "launchpad-artificial-intelligence-data-science";
const pad = (n: number) => String(n).padStart(2, "0");
const r1 = (n: number) => Math.round(n * 10) / 10;

function useReady(ms = 80) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return ready;
}

/* ───────── Data used by the hero plot and the overfitting lab (fixed, so SSR matches) ───────── */
const TRAIN = [
  [-0.95, -0.62],
  [-0.8, -0.3],
  [-0.62, -0.42],
  [-0.45, -0.05],
  [-0.3, 0.12],
  [-0.12, -0.02],
  [0.05, 0.22],
  [0.2, 0.38],
  [0.38, 0.2],
  [0.55, 0.5],
  [0.72, 0.42],
  [0.9, 0.72],
] as const;
const TEST = [
  [-0.7, -0.22],
  [-0.2, 0.18],
  [0.3, 0.16],
  [0.62, 0.62],
  [0.82, 0.48],
] as const;

/** Least-squares polynomial fit of the given degree (normal equations, Gaussian elimination). */
function fit(deg: number) {
  const n = deg + 1;
  const A = Array.from({ length: n }, () => Array(n + 1).fill(0) as number[]);
  for (const [x, y] of TRAIN)
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) A[i][j] += Math.pow(x, i + j);
      A[i][n] += y * Math.pow(x, i);
    }
  for (let i = 0; i < n; i++) A[i][i] += 1e-9;
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const f = A[r][c] / A[c][c];
      for (let k = c; k <= n; k++) A[r][k] -= f * A[c][k];
    }
  }
  const w = A.map((row, i) => row[n] / row[i]);
  const f = (x: number) => w.reduce((s, wi, i) => s + wi * Math.pow(x, i), 0);
  const mse = (pts: readonly (readonly [number, number])[]) =>
    pts.reduce((s, [x, y]) => s + (f(x) - y) ** 2, 0) / pts.length;
  return { f, train: mse(TRAIN), test: mse(TEST) };
}
const sx = (x: number) => Math.round(40 + ((x + 1) / 2) * 420);
const sy = (y: number) => Math.round(260 - ((y + 1) / 2) * 220);

/* ───────── Hero: a notebook that runs itself ───────── */
function HeroNotebook({ ready }: { ready: boolean }) {
  const line = fit(1);
  const d = `M${sx(-1)} ${sy(line.f(-1))} L${sx(1)} ${sy(line.f(1))}`;
  return (
    <div className="p03-nb" aria-hidden>
      <div className="p03-nb__bar">
        <i />
        <i />
        <i />
        <b>first_model.ipynb</b>
        <span className={ready ? "is-busy" : undefined}>Python 3 ●</span>
      </div>
      <div className="p03-cell c1">
        <span className="p03-cell__in">In [1]:</span>
        <code>
          <b>import</b> pandas <b>as</b> pd
          <br />
          df = pd.read_csv(<em>"city_air_quality.csv"</em>)
        </code>
      </div>
      <div className="p03-cell c2">
        <span className="p03-cell__in">In [2]:</span>
        <code>
          model = LinearRegression().fit(X_train, y_train)
          <br />
          model.score(X_test, y_test)
        </code>
      </div>
      <div className="p03-out c3">
        <span className="p03-cell__in is-out">Out[2]:</span>
        <b className="p03-out__score">0.84</b>
      </div>
      <div className="p03-out c4">
        <svg viewBox="0 0 500 280" className="p03-hplot">
          <path d="M40 260 H470 M40 260 V30" className="h-axis" />
          {TRAIN.map(([x, y], i) => (
            <circle
              key={i}
              cx={sx(x)}
              cy={sy(y)}
              r="7"
              className="h-pt"
              style={{ ["--i" as string]: i }}
            />
          ))}
          <path d={d} className="h-line" pathLength={1} />
          <text x="255" y="278" className="h-lab">
            PM2.5 →
          </text>
        </svg>
      </div>
    </div>
  );
}
function Hero() {
  const ready = useReady();
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const f = formatsFor(p)[0];
  const topics = p.modules.reduce((n, m) => n + m.topics.length, 0);
  const stats = [
    { v: pad(p.modules.length), k: "modules" },
    { v: String(topics), k: "topics" },
    { v: pad(p.projects.length + 1), k: "portfolio projects" },
    { v: "4·12", k: "months, part-time" },
  ];
  return (
    <section className={`p03-hero${ready ? " is-ready" : ""}`} aria-labelledby="p03-h">
      <div className="sc-container p03-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <SLink href="/school/academics/frontier-launchpad">{d.shortName}</SLink>
            <span>/</span>
            <span aria-current="page">Programme {p.n}</span>
          </nav>
          <span className="p03-tag">
            <b>&gt;_</b> Frontier Launchpad · Class 11–12 & PU
          </span>
          <h1 id="p03-h" className="p03-hero__title">
            <span className="ln">
              <span>Artificial Intelligence</span>
            </span>
            <span className="ln">
              <em>& Data Science.</em>
            </span>
          </h1>
          <p className="p03-hero__tagline">{p.tagline}</p>
          <p className="p03-hero__lead">{p.short}</p>
          <div className="p03-hero__btns">
            <SLink href="#apply" className="sc-btn sc-btn--primary">
              Apply now <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#notebook" className="sc-btn sc-btn--ghost">
              Run the curriculum <ArrowRight aria-hidden />
            </SLink>
          </div>
          <dl className="p03-hero__stats">
            {stats.map((s) => (
              <div key={s.k}>
                <dd>{s.v}</dd>
                <dt>{s.k}</dt>
              </div>
            ))}
          </dl>
        </div>
        <HeroNotebook ready={ready} />
      </div>
    </section>
  );
}

/* ───────── README: the overview as a rendered markdown file ───────── */
function Readme() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const streams = ["Science", "Commerce", "Humanities"];
  return (
    <section className="p03-sec is-paper" id="overview">
      <div ref={ref} className={`sc-container p03-readme${seen ? " is-in" : ""}`}>
        <article className="p03-md">
          <header>
            <FileSpreadsheet aria-hidden />
            <b>README.md</b>
          </header>
          <div className="p03-md__body">
            <h2>
              <span># </span>What this programme is
            </h2>
            {p.overview.map((o) => (
              <p key={o}>{o}</p>
            ))}
            <h3>
              <span>## </span>Who it is for
            </h3>
            <p>{p.whoShouldApply}</p>
            <h3>
              <span>## </span>Before you start
            </h3>
            <ul>
              <li>
                <Check aria-hidden /> {p.prerequisites}
              </li>
              <li>
                <Check aria-hidden /> {d.eligibility}
              </li>
            </ul>
          </div>
        </article>
        <aside className="p03-why">
          <span className="p03-k">Why now</span>
          <p className="p03-why__q">{p.whyNow}</p>
          <div className="p03-streams">
            <span className="p03-k is-sm">Open to every stream</span>
            <ul>
              {streams.map((s, i) => (
                <li key={s} style={{ ["--i" as string]: i }}>
                  {s}
                </li>
              ))}
            </ul>
            <p>Several Launchpad programmes welcome learners from any stream.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}

/* ───────── Curriculum as notebook cells you can run ───────── */
const CALL = [
  "learn.python(data=True)",
  "learn.statistics(that_matter=True)",
  "learn.machine_learning()",
  "learn.generative_ai()",
  "build.applied_project()",
];
function NotebookCurriculum() {
  const p = programmeBySlug(SLUG)!;
  const [ran, setRan] = useState<number[]>([]);
  const [busy, setBusy] = useState<number | null>(null);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const run = (i: number) => {
    if (busy !== null) return;
    setBusy(i);
    window.setTimeout(() => {
      setRan((r) => (r.includes(i) ? r : [...r, i]));
      setBusy(null);
    }, 650);
  };
  const runAll = () => {
    p.modules.forEach((_, i) =>
      window.setTimeout(() => setRan((r) => (r.includes(i) ? r : [...r, i])), i * 260),
    );
  };
  useEffect(() => {
    if (seen && ran.length === 0) run(0);
    // run the first cell once when the notebook scrolls into view
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen]);
  const count = ran.length;
  return (
    <div ref={ref} className="p03-cur">
      <div className="p03-cur__bar">
        <span>curriculum.ipynb</span>
        <button type="button" onClick={runAll}>
          <Play aria-hidden /> Run all
        </button>
        <span className="p03-cur__prog">
          {count}/{p.modules.length} cells run
          <i style={{ width: `${(count / p.modules.length) * 100}%` }} />
        </span>
      </div>
      {p.modules.map((m, i) => {
        const done = ran.includes(i);
        return (
          <div key={m.title} className={`p03-mc${done ? " is-done" : ""}`}>
            <button
              type="button"
              className="p03-mc__in"
              onClick={() => run(i)}
              aria-expanded={done}
              aria-label={`Run module ${i + 1}: ${m.title}`}
            >
              <span className="p03-mc__n">
                In [{busy === i ? "*" : done ? ran.indexOf(i) + 1 : " "}]:
              </span>
              <code>
                <i>
                  # Module {pad(i + 1)} · {m.title}
                </i>
                <br />
                {CALL[i]}
              </code>
              <span className="p03-mc__run">
                <Play aria-hidden />
              </span>
            </button>
            {done ? (
              <div className="p03-mc__out">
                <span className="p03-mc__n is-out">Out[{ran.indexOf(i) + 1}]:</span>
                <div>
                  <p className="p03-mc__cap">
                    <small>capability</small>
                    {m.outcome}
                  </p>
                  <table>
                    <thead>
                      <tr>
                        <th />
                        <th>topic</th>
                        <th>status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {m.topics.map((t, k) => (
                        <tr key={t} style={{ ["--k" as string]: k }}>
                          <td>{k}</td>
                          <td>{t}</td>
                          <td>
                            <span>in syllabus</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

/* ───────── Overfitting lab: drag the model complexity, watch test error ───────── */
function OverfitLab() {
  const [deg, setDeg] = useState(1);
  const res = useMemo(() => fit(deg), [deg]);
  const curve = useMemo(() => {
    const pts: string[] = [];
    for (let k = 0; k <= 80; k++) {
      const x = -1 + (k / 80) * 2;
      const y = Math.max(-1.6, Math.min(1.6, res.f(x)));
      pts.push(`${k ? "L" : "M"}${sx(x)} ${sy(y)}`);
    }
    return pts.join(" ");
  }, [res]);
  const maxE = 0.12;
  const verdict =
    deg <= 1
      ? "Too simple? A straight line already captures the trend."
      : deg <= 3
        ? "A good fit: low error on data it has never seen."
        : deg <= 6
          ? "It is starting to memorise the training points."
          : "Overfitting: perfect on training data, worse on new data.";
  return (
    <div className="p03-lab">
      <div className="p03-lab__plot">
        <svg
          viewBox="0 0 500 280"
          role="img"
          aria-label={`Polynomial of degree ${deg} fitted to data`}
        >
          {[0, 1, 2, 3, 4].map((k) => (
            <path key={k} d={`M40 ${40 + k * 55} H470`} className="l-grid" />
          ))}
          <path d="M40 260 H470 M40 260 V30" className="l-axis" />
          <path d={curve} className="l-curve" />
          {TRAIN.map(([x, y], i) => (
            <circle key={`t${i}`} cx={sx(x)} cy={sy(y)} r="7" className="l-train" />
          ))}
          {TEST.map(([x, y], i) => (
            <rect
              key={`s${i}`}
              x={sx(x) - 7}
              y={sy(y) - 7}
              width="14"
              height="14"
              className="l-test"
            />
          ))}
        </svg>
        <ul className="p03-lab__key">
          <li>
            <i className="is-train" /> training data (the model sees these)
          </li>
          <li>
            <i className="is-test" /> test data (held back)
          </li>
        </ul>
      </div>
      <div className="p03-lab__ctl">
        <label htmlFor="p03-deg">
          Model complexity <b>degree {deg}</b>
        </label>
        <input
          id="p03-deg"
          type="range"
          min={1}
          max={9}
          value={deg}
          onChange={(e) => setDeg(Number(e.target.value))}
        />
        <div className="p03-lab__scale" aria-hidden>
          <span>simple</span>
          <span>complex</span>
        </div>
        <div className="p03-err">
          <div>
            <span>Training error</span>
            <i>
              <b style={{ width: `${Math.min(100, (res.train / maxE) * 100)}%` }} />
            </i>
            <em>{r1(res.train * 100)}</em>
          </div>
          <div className="is-test">
            <span>Test error</span>
            <i>
              <b style={{ width: `${Math.min(100, (res.test / maxE) * 100)}%` }} />
            </i>
            <em>{r1(res.test * 100)}</em>
          </div>
        </div>
        <p className="p03-lab__verdict" aria-live="polite">
          {verdict}
        </p>
        <p className="p03-lab__foot">
          From Module 03, “Overfitting”. Errors are mean squared error × 100 on this small example.
        </p>
      </div>
    </div>
  );
}

/* ───────── Datasets: the public-data theme of the programme ───────── */
const SETS = [
  { name: "health", file: "district_health.csv", cols: ["district", "year", "clinics", "visits"] },
  {
    name: "climate",
    file: "monsoon_rainfall.csv",
    cols: ["station", "month", "rain_mm", "temp_c"],
  },
  { name: "cricket", file: "ball_by_ball.csv", cols: ["match", "over", "runs", "wicket"] },
  { name: "cities", file: "city_air_quality.csv", cols: ["city", "date", "pm25", "no2"] },
];
function Datasets() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const sig = p.signature[0];
  return (
    <div ref={ref} className={`p03-sets${seen ? " is-in" : ""}`}>
      {SETS.map((s, i) => (
        <article key={s.name} className="p03-set" style={{ ["--i" as string]: i }}>
          <header>
            <FileSpreadsheet aria-hidden />
            <b>{s.file}</b>
          </header>
          <table aria-hidden>
            <thead>
              <tr>
                {s.cols.map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[0, 1, 2].map((r) => (
                <tr key={r}>
                  {s.cols.map((c, k) => (
                    <td key={c}>
                      <i style={{ width: `${40 + ((r * 3 + k * 7 + i * 5) % 6) * 10}%` }} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <span className="p03-set__k">Theme: {s.name}</span>
        </article>
      ))}
      <p className="p03-sets__note">
        <b>{sig.title}.</b> {sig.body} File names and columns above are examples.
      </p>
    </div>
  );
}

/* ───────── Imports (tools) + where the time goes (mix) ───────── */
function Stack() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const colors = ["#e8553a", "#f0c987", "#5fb3a1", "#8b8ff0"];
  return (
    <div ref={ref} className={`p03-stack${seen ? " is-in" : ""}`}>
      <div className="p03-imp">
        <span className="p03-k is-light">requirements.txt · tools you will use</span>
        <pre>
          {p.tools.map((t, i) => (
            <span key={t} style={{ ["--i" as string]: i }}>
              <i>{pad(i + 1)}</i> {t}
              {"\n"}
            </span>
          ))}
        </pre>
      </div>
      <div className="p03-mix">
        <span className="p03-k is-light">Where the time goes · approximate</span>
        <div
          className="p03-mix__bar"
          role="img"
          aria-label={p.mix.map((m) => `${m.label} ${m.value}%`).join(", ")}
        >
          {p.mix.map((m, i) => (
            <span
              key={m.label}
              style={{ flexGrow: m.value, background: colors[i], ["--i" as string]: i }}
            >
              <b>{m.value}%</b>
            </span>
          ))}
        </div>
        <ul>
          {p.mix.map((m, i) => (
            <li key={m.label}>
              <i style={{ background: colors[i] }} />
              {m.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ───────── Signature: GenAI sprint + portfolio from day one ───────── */
function Sprint() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLOListElement>();
  const steps = [
    "Pick a use case",
    "Prompt & retrieve",
    "Build the tool",
    "Evaluate the outputs",
    "Demo it",
  ];
  const [, gen, port] = p.signature;
  return (
    <div className="p03-sprint">
      <div>
        <span className="p03-k">{gen.title}</span>
        <h3 className="p03-h3">{gen.body}</h3>
        <ol ref={ref} className={`p03-sprint__line${seen ? " is-in" : ""}`}>
          {steps.map((s, i) => (
            <li key={s} style={{ ["--i" as string]: i }}>
              <span>{pad(i + 1)}</span>
              {s}
            </li>
          ))}
        </ol>
        <p className="p03-fine">The sprint steps follow the Generative AI module topics.</p>
      </div>
      <div className="p03-port">
        <span className="p03-k">{port.title}</span>
        <h3 className="p03-h3">{port.body}</h3>
        <div className="p03-contrib" aria-hidden>
          {Array.from({ length: 26 * 5 }, (_, i) => (
            <i
              key={i}
              className={`l${Math.min(4, ((i * 13) % 7) % 5 > 2 ? Math.floor(i / 26) : ((i * 13) % 7) % 5)}`}
              style={{ ["--i" as string]: i }}
            />
          ))}
        </div>
        <p className="p03-fine">A year of notebooks and models, week by week, in the 12-month format.</p>
      </div>
    </div>
  );
}

/* ───────── Projects as portfolio repositories ───────── */
const REPO_META = [
  { name: "public-data-analysis", lang: "Jupyter Notebook", color: "#e8553a" },
  { name: "honest-prediction-model", lang: "Python", color: "#f0c987" },
  { name: "llm-study-assistant", lang: "Python", color: "#5fb3a1" },
];
function Repos() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p03-repos${seen ? " is-in" : ""}`}>
      {p.projects.map((pr, i) => (
        <article key={pr} className="p03-repo" style={{ ["--i" as string]: i }}>
          <header>
            <GitFork aria-hidden />
            <b>
              you / <span>{REPO_META[i].name}</span>
            </b>
            <em>Public</em>
          </header>
          <p>{pr}</p>
          <footer>
            <span>
              <i style={{ background: REPO_META[i].color }} />
              {REPO_META[i].lang}
            </span>
            <span>
              <Star aria-hidden /> portfolio
            </span>
          </footer>
        </article>
      ))}
    </div>
  );
}

/* ───────── Capstone: data-to-decision pipeline + honest evaluation ───────── */
function Capstone() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const stages = p.modules[4].topics.concat(["Evaluating honestly"]);
  const order = [stages[0], "Getting the data", stages[1], stages[3], stages[2]];
  return (
    <div ref={ref} className={`p03-cap${seen ? " is-in" : ""}`}>
      <div className="p03-cap__txt">
        <span className="p03-k is-light">Capstone</span>
        <h2 className="p03-h2 is-light">
          {p.capstone.title.split("-")[0]}-to-<em>decision.</em>
        </h2>
        <p>{p.capstone.body}</p>
        <ol className="p03-pipe">
          {order.map((s, i) => (
            <li key={s} style={{ ["--i" as string]: i }}>
              <span>{pad(i + 1)}</span>
              <b>{s}</b>
            </li>
          ))}
        </ol>
      </div>
      <div className="p03-cm">
        <span className="p03-k is-light">An honest evaluation looks like this</span>
        <div className="p03-cm__grid" aria-hidden>
          <span className="h">predicted yes</span>
          <span className="h">predicted no</span>
          <b className="tp" style={{ ["--i" as string]: 0 }}>
            41<small>right</small>
          </b>
          <b className="fn" style={{ ["--i" as string]: 1 }}>
            9<small>missed</small>
          </b>
          <b className="fp" style={{ ["--i" as string]: 2 }}>
            7<small>false alarm</small>
          </b>
          <b className="tn" style={{ ["--i" as string]: 3 }}>
            43<small>right</small>
          </b>
        </div>
        <p>
          Not just “84% accurate”, but where the model is wrong and why that matters. Example
          figures.
        </p>
      </div>
    </div>
  );
}

/* ───────── Outcomes as a passing test suite + assessment ───────── */
function TestSuite() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const slug = (s: string) =>
    "test_" +
    s
      .toLowerCase()
      .replace(/[^a-z ]/g, "")
      .split(" ")
      .slice(0, 4)
      .join("_");
  return (
    <div ref={ref} className={`p03-tests${seen ? " is-in" : ""}`}>
      <div className="p03-term">
        <div className="p03-term__bar">
          <b>$ pytest outcomes/</b>
        </div>
        <ul>
          {p.outcomes.map((o, i) => (
            <li key={o} style={{ ["--i" as string]: i }}>
              <span className="ok">PASSED</span>
              <code>{slug(o)}</code>
              <em>{o}</em>
            </li>
          ))}
        </ul>
        <p className="p03-term__sum">
          ===== {p.outcomes.length} passed · what learners should be able to do on completion =====
        </p>
      </div>
      <div className="p03-assess" id="assessment">
        <span className="p03-k">How work is assessed</span>
        <ol>
          {d.assessment.map((a, i) => (
            <li key={a.method} style={{ ["--i" as string]: i }}>
              <span>{pad(i + 1)}</span>
              <div>
                <b>{a.method}</b>
                <p>{a.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="p03-fine">{d.mentorship}</p>
      </div>
    </div>
  );
}

/* ───────── Four months, planned around school ───────── */
function SixMonths() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const f = formatsFor(p)[0];
  const [ref, seen] = useSeen<HTMLDivElement>();
  const months = ["M1", "M2", "M3", "M4"];
  const span = [
    [0, 1],
    [1, 2.5],
    [2.5, 3.6],
    [3.6, 4],
  ];
  return (
    <div ref={ref} className={`p03-six${seen ? " is-in" : ""}`}>
      <div className="p03-six__head">
        <span className="p03-k">
          {f.name} · {f.duration}
        </span>
        <p>{f.description}</p>
      </div>
      <div className="p03-gantt">
        <div className="p03-gantt__months" aria-hidden>
          {months.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
        {d.structure.map((s, i) => (
          <div key={s.phase} className="p03-gantt__row">
            <b>{s.phase}</b>
            <span className="p03-gantt__track">
              <i
                style={{
                  left: `${(span[i][0] / 4) * 100}%`,
                  width: `${((span[i][1] - span[i][0]) / 4) * 100}%`,
                  ["--i" as string]: i,
                }}
              />
            </span>
            <small>{s.body}</small>
          </div>
        ))}
        <span className="p03-gantt__exam" aria-hidden>
          <b>Board-exam weeks</b> scheduled around
        </span>
      </div>
      <p className="p03-fine">{d.delivery}</p>
      <FormatFees formats={formatsFor(p)} className="is-light" />
    </div>
  );
}

/* ───────── What to study next: a decision tree ───────── */
function DegreeTree() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p03-tree${seen ? " is-in" : ""}`}>
      <div className="p03-tree__root">
        <small>After Launchpad</small>
        <b>An evidence-based choice of what to study</b>
      </div>
      <svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden>
        {[125, 375, 625, 875].map((x, i) => (
          <path
            key={x}
            d={`M500 0 C 500 60, ${x} 60, ${x} 120`}
            pathLength={1}
            style={{ ["--i" as string]: i }}
          />
        ))}
      </svg>
      <div className="p03-tree__leaves">
        {p.careers.map((c, i) => (
          <div key={c} style={{ ["--i" as string]: i }}>
            <span>{pad(i + 1)}</span>
            <b>{c}</b>
          </div>
        ))}
      </div>
      <p className="p03-fine is-light">
        Launchpad is not examination coaching, and no admission or career outcome is guaranteed.
      </p>
    </div>
  );
}

const NEXT = [
  "launchpad-computer-science-software-development",
  "up-applied-artificial-intelligence",
  "up-data-science-business-analytics",
];
function NextSteps() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p03-next${seen ? " is-in" : ""}`}>
      {NEXT.map((s, i) => {
        const r = programmeBySlug(s)!;
        return (
          <SLink
            key={s}
            href={`/school/programmes/${s}`}
            className="p03-nx"
            style={{ ["--i" as string]: i }}
          >
            <img src={photo(r)} alt="" loading="lazy" />
            <span className="p03-nx__body">
              <small>{i === 0 ? "Alongside" : "After your degree begins"}</small>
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
export function LaunchpadAIDSPage() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const faqs = [
    {
      q: "Is this a degree?",
      a: "No. It is a professional educational programme leading to an institution-issued programme certificate. It is not a university degree and does not imply degree equivalence.",
    },
    { q: "What do I need before I start?", a: p.prerequisites },
    { q: "How is the programme delivered?", a: d.delivery },
    { q: "What does it cost?", a: FEES.text },
    ...d.faqs,
  ];
  return (
    <div className="ab p03 sc-noar">
      <Hero />
      <Readme />

      <section className="p03-sec is-ink" id="notebook">
        <div className="sc-container">
          <div className="p03-head">
            <div>
              <span className="p03-k is-light">Curriculum</span>
              <h2 className="p03-h2 is-light">
                Five modules. <em>Run each cell.</em>
              </h2>
            </div>
            <p className="is-light">
              From Python and statistics to machine learning and generative AI, ending in your own
              applied project. Run a cell to see the capability it builds and the topics inside.
            </p>
          </div>
          <NotebookCurriculum />
        </div>
      </section>

      <section className="p03-sec is-paper" id="lab">
        <div className="sc-container">
          <div className="p03-head">
            <div>
              <span className="p03-k">Try it · Module 03</span>
              <h2 className="p03-h2">
                When a model <em>learns too well.</em>
              </h2>
            </div>
            <p>
              Drag the slider to make the model more complex. Training error keeps falling, but
              watch what happens to the data it has never seen. This is overfitting.
            </p>
          </div>
          <OverfitLab />
        </div>
      </section>

      <section className="p03-sec is-ivory" id="data">
        <div className="sc-container">
          <div className="p03-head">
            <div>
              <span className="p03-k">Signature experience</span>
              <h2 className="p03-h2">
                Real data, <em>from real India.</em>
              </h2>
            </div>
            <p>{d.appliedLearning}</p>
          </div>
          <Datasets />
        </div>
      </section>

      <section className="p03-sec is-ink" id="tools">
        <div className="sc-container">
          <Stack />
        </div>
      </section>

      <section className="p03-sec is-paper" id="sprint">
        <div className="sc-container">
          <Sprint />
        </div>
      </section>

      <section className="p03-sec is-ivory" id="projects">
        <div className="sc-container">
          <div className="p03-head">
            <div>
              <span className="p03-k">Project experience · examples</span>
              <h2 className="p03-h2">
                Three repositories <em>with your name on them.</em>
              </h2>
            </div>
            <p>Example projects; briefs vary by cohort. Repository names are examples.</p>
          </div>
          <Repos />
        </div>
      </section>

      <section className="p03-sec is-ink" id="capstone">
        <div className="sc-container">
          <Capstone />
        </div>
      </section>

      <section className="p03-sec is-paper" id="outcomes">
        <div className="sc-container">
          <div className="p03-head">
            <div>
              <span className="p03-k">Outcomes</span>
              <h2 className="p03-h2">
                Four capabilities, <em>tested by building.</em>
              </h2>
            </div>
            <p>On completion, learners should be able to do each of these, and show the code.</p>
          </div>
          <TestSuite />
        </div>
      </section>

      <section className="p03-sec is-ivory" id="duration">
        <div className="sc-container">
          <SixMonths />
        </div>
      </section>

      <section className="p03-sec is-ink" id="careers">
        <div className="sc-container">
          <div className="p03-head">
            <div>
              <span className="p03-k is-light">What to study next</span>
              <h2 className="p03-h2 is-light">
                Choose your degree <em>with evidence.</em>
              </h2>
            </div>
            <p className="is-light">{d.intro[1]}</p>
          </div>
          <DegreeTree />
        </div>
      </section>

      <section className="p03-sec is-paper" id="faq">
        <div className="sc-container p03-faq">
          <div>
            <span className="p03-k">Questions</span>
            <h2 className="p03-h2">
              Frequently <em>asked.</em>
            </h2>
            <p className="p03-disc">{DISCLOSURE.short}</p>
          </div>
          <FAQ items={faqs} />
        </div>
      </section>

      <section className="p03-sec is-ink" id="apply">
        <div className="sc-container p03-apply">
          <div>
            <span className="p03-k is-light">Apply · founding cohort</span>
            <h2 className="p03-h2 is-light">
              Start before <em>your degree does.</em>
            </h2>
            <p className="p03-apply__lead">
              Applications are open for the founding cohort: ₹4,999 for 4 months or ₹14,999 for 12 months, with a live industry-partner project from the first month.
            </p>
            <SLink href="/school/admissions" className="sc-btn sc-btn--ghost">
              How admissions work <ArrowRight aria-hidden />
            </SLink>
          </div>
          <div className="p03-sheet">
            <span className="p03-sheet__bar">
              <b>In [∞]:</b> register_interest()
            </span>
            <AdmissionsEnquiryForm programme={p.slug} />
          </div>
        </div>
      </section>

      <section className="p03-sec is-ivory" id="next">
        <div className="sc-container">
          <div className="p03-head">
            <div>
              <span className="p03-k">Keep going</span>
              <h2 className="p03-h2">
                Related <em>programmes.</em>
              </h2>
            </div>
          </div>
          <NextSteps />
          <div className="p03-fb">
            <PageFeedback id={`programme:${p.slug}`} />
          </div>
        </div>
      </section>
    </div>
  );
}
