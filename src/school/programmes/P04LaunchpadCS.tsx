import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleDot,
  GitBranch,
  GitMerge,
  GitPullRequest,
  Globe,
  MessageSquare,
  Rocket,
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
 * Programme 04 · Frontier Launchpad · Computer Science & Software Development.
 * For Class 11–12 / PU learners. Built as a code editor and a Git workflow.
 * Prefix .p04-. Illustrative copy is listed in CONTENT_REVIEW.md §28.4.
 */
const SLUG = "launchpad-computer-science-software-development";
const pad = (n: number) => String(n).padStart(2, "0");

function useReady(ms = 80) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return ready;
}

/* ───────── Hero: an editor beside a terminal that deploys to a live URL ───────── */
const CODE = [
  ["k", "export default function"],
  ["f", " App"],
  ["p", "() {"],
  ["n", ""],
  ["k", "  const"],
  ["v", " [todos, setTodos]"],
  ["p", " = useState([]);"],
  ["n", ""],
  ["k", "  return"],
  ["t", " <TodoList items={todos} />"],
  ["p", ";"],
  ["n", ""],
  ["p", "}"],
] as const;
const LOG = [
  { t: "$ git push origin main", c: "cmd" },
  { t: "✓ 14 tests passed", c: "ok" },
  { t: "✓ build completed in 9.2s", c: "ok" },
  { t: "→ deploying…", c: "info" },
  { t: "● live at you-first-app.example", c: "live" },
];
function Hero() {
  const ready = useReady();
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const f = formatsFor(p)[0];
  const lines: (typeof CODE)[number][][] = [[]];
  CODE.forEach((c) => (c[0] === "n" ? lines.push([]) : lines[lines.length - 1].push(c)));
  const stats = [
    { v: pad(p.modules.length), k: "modules" },
    { v: pad(p.tools.length), k: "tools in the stack" },
    { v: pad(p.projects.length + 1), k: "shipped projects" },
    { v: "4·12", k: "months, part-time" },
  ];
  return (
    <section className={`p04-hero${ready ? " is-ready" : ""}`} aria-labelledby="p04-h">
      <div className="sc-container p04-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <SLink href="/school/academics/frontier-launchpad">{d.shortName}</SLink>
            <span>/</span>
            <span aria-current="page">Programme {p.n}</span>
          </nav>
          <span className="p04-branch">
            <GitBranch aria-hidden /> main · Frontier Launchpad · Class 11–12 & PU
          </span>
          <h1 id="p04-h" className="p04-hero__title">
            <span className="ln">
              <span>Computer Science</span>
            </span>
            <span className="ln">
              <em>& Software Development.</em>
            </span>
          </h1>
          <p className="p04-hero__tagline">{p.tagline}</p>
          <p className="p04-hero__lead">{p.short}</p>
          <div className="p04-hero__btns">
            <SLink href="#apply" className="sc-btn sc-btn--primary">
              Apply now <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#history" className="sc-btn sc-btn--ghost">
              Read the commit history <ArrowRight aria-hidden />
            </SLink>
          </div>
          <dl className="p04-hero__stats">
            {stats.map((s) => (
              <div key={s.k}>
                <dd>{s.v}</dd>
                <dt>{s.k}</dt>
              </div>
            ))}
          </dl>
        </div>
        <div className="p04-ide" aria-hidden>
          <div className="p04-ide__tabs">
            <span className="is-on">App.jsx</span>
            <span>TodoList.jsx</span>
            <span>schema.sql</span>
          </div>
          <div className="p04-ide__body">
            <ol className="p04-code">
              {lines.map((ln, i) => (
                <li key={i} style={{ ["--i" as string]: i }}>
                  {ln.map(([k, t], j) => (
                    <span key={j} className={`t-${k}`}>
                      {t}
                    </span>
                  ))}
                </li>
              ))}
            </ol>
            <span className="p04-ide__cursor" />
          </div>
          <div className="p04-term">
            {LOG.map((l, i) => (
              <p key={l.t} className={`is-${l.c}`} style={{ ["--i" as string]: i }}>
                {l.t}
              </p>
            ))}
          </div>
          <div className="p04-browser">
            <span className="p04-browser__bar">
              <i />
              <i />
              <i />
              <b>
                <Globe /> you-first-app.example
              </b>
            </span>
            <div className="p04-browser__app">
              <b>My tasks</b>
              {["Finish the algorithm gym", "Open a pull request", "Ship on launch day"].map(
                (t, i) => (
                  <span key={t} style={{ ["--i" as string]: i }}>
                    <i className={i === 0 ? "is-done" : undefined} />
                    {t}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Overview as the project's CONTRIBUTING guide ───────── */
function Contributing() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <section className="p04-sec is-paper" id="overview">
      <div ref={ref} className={`sc-container p04-ov${seen ? " is-in" : ""}`}>
        <div>
          <span className="p04-k">Overview</span>
          <h2 className="p04-h2">
            Not just syntax. <em>The way engineers actually work.</em>
          </h2>
          {p.overview.map((o) => (
            <p key={o} className="p04-ov__p">
              {o}
            </p>
          ))}
          <blockquote className="p04-why">
            <span>Why now</span>
            {p.whyNow}
          </blockquote>
        </div>
        <aside className="p04-file">
          <header>
            <b>CONTRIBUTING.md</b>
            <span>who can join</span>
          </header>
          <ol>
            <li>
              <span className="p04-file__n">1.</span>
              <div>
                <b>You are</b>
                <p>{p.whoShouldApply}</p>
              </div>
            </li>
            <li>
              <span className="p04-file__n">2.</span>
              <div>
                <b>You need</b>
                <p>{p.prerequisites}</p>
              </div>
            </li>
            <li>
              <span className="p04-file__n">3.</span>
              <div>
                <b>Eligibility</b>
                <p>{d.eligibility}</p>
              </div>
            </li>
            <li>
              <span className="p04-file__n">4.</span>
              <div>
                <b>You will</b>
                <p>Work in Git from week one, open pull requests and review other people’s code.</p>
              </div>
            </li>
          </ol>
        </aside>
      </div>
    </section>
  );
}

/* ───────── Curriculum as a commit graph: each module a branch merged into main ───────── */
const BR = ["feat/foundations", "feat/dsa", "feat/web", "feat/database", "release/app"];
const HASH = ["a3f9c21", "7be04d8", "c19e6f2", "5d2a8b0", "e81f3c4"];
function CommitGraph() {
  const p = programmeBySlug(SLUG)!;
  const [active, setActive] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const m = p.modules[active];
  const n = p.modules.length;
  const H = 72;
  return (
    <div ref={ref} className={`p04-git${seen ? " is-in" : ""}`}>
      <div className="p04-git__log" role="tablist" aria-label="Modules">
        <svg
          className="p04-git__graph"
          viewBox={`0 0 80 ${n * H}`}
          preserveAspectRatio="none"
          aria-hidden
        >
          <path d={`M20 ${H / 2} V${n * H - H / 2}`} className="g-main" />
          {p.modules.map((_, i) => {
            const y = i * H + H / 2;
            return (
              <g key={i} className={i <= active ? "is-on" : undefined}>
                <path
                  d={`M20 ${y - 26} C 20 ${y - 14}, 56 ${y - 18}, 56 ${y - 6} V${y + 4} C 56 ${y + 16}, 20 ${y + 12}, 20 ${y + 26}`}
                  className="g-br"
                />
                <circle cx="56" cy={y} r="6" className="g-dot" />
                <circle cx="20" cy={y + 26} r="5" className="g-merge" />
              </g>
            );
          })}
        </svg>
        <ol>
          {p.modules.map((x, i) => (
            <li key={x.title} style={{ height: H }}>
              <button
                type="button"
                role="tab"
                aria-selected={i === active}
                className={i === active ? "is-on" : undefined}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
              >
                <code>{HASH[i]}</code>
                <span>
                  <b>{x.title}</b>
                  <small>
                    Merge {BR[i]} → main · module {pad(i + 1)}
                  </small>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <article className="p04-diff" key={m.title} role="tabpanel" aria-live="polite">
        <header>
          <GitMerge aria-hidden />
          <b>{BR[active]}</b>
          <span>
            +{m.topics.length * 40 + 12} −{active * 6 + 3}
          </span>
        </header>
        <h3>{m.title}</h3>
        <p className="p04-diff__msg">
          <small>commit message</small>
          {m.outcome}
        </p>
        <div className="p04-diff__lines">
          <span className="ctx">@@ module {pad(active + 1)} · topics @@</span>
          {m.topics.map((t, i) => (
            <span key={t} className="add" style={{ ["--i" as string]: i }}>
              <i>+</i> {t}
            </span>
          ))}
        </div>
        <footer>
          <span>
            <Check aria-hidden /> Reviewed by a mentor
          </span>
          <span>
            <Check aria-hidden /> Tests passing
          </span>
        </footer>
      </article>
    </div>
  );
}

/* ───────── Algorithm gym: race bubble sort against merge sort ───────── */
const START = [42, 17, 88, 5, 63, 29, 71, 12, 95, 36, 54, 8, 77, 23, 60, 47];
type Frame = { a: number[]; hi: number[] };
function bubbleFrames(src: number[]) {
  const a = [...src];
  const out: Frame[] = [{ a: [...a], hi: [] }];
  let cmp = 0;
  for (let i = 0; i < a.length; i++)
    for (let j = 0; j < a.length - i - 1; j++) {
      cmp++;
      if (a[j] > a[j + 1]) [a[j], a[j + 1]] = [a[j + 1], a[j]];
      out.push({ a: [...a], hi: [j, j + 1] });
    }
  return { frames: out, cmp };
}
function mergeFrames(src: number[]) {
  const a = [...src];
  const out: Frame[] = [{ a: [...a], hi: [] }];
  let cmp = 0;
  for (let w = 1; w < a.length; w *= 2)
    for (let lo = 0; lo < a.length - w; lo += 2 * w) {
      const mid = lo + w;
      const hi = Math.min(lo + 2 * w, a.length);
      const L = a.slice(lo, mid);
      const R = a.slice(mid, hi);
      let i = 0;
      let j = 0;
      let k = lo;
      while (i < L.length && j < R.length) {
        cmp++;
        a[k++] = L[i] <= R[j] ? L[i++] : R[j++];
        out.push({ a: [...a], hi: [k - 1] });
      }
      while (i < L.length) a[k++] = L[i++];
      while (j < R.length) a[k++] = R[j++];
      out.push({ a: [...a], hi: [] });
    }
  return { frames: out, cmp };
}
const BUB = bubbleFrames(START);
const MER = mergeFrames(START);
function AlgoGym() {
  const [t, setT] = useState(0);
  const [running, setRunning] = useState(false);
  const raf = useRef(0);
  const max = Math.max(BUB.frames.length, MER.frames.length) - 1;
  useEffect(() => {
    if (!running) return;
    let last = 0;
    const tick = (now: number) => {
      if (now - last > 28) {
        last = now;
        setT((x) => {
          if (x >= max) {
            setRunning(false);
            return x;
          }
          return x + 1;
        });
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [running, max]);
  const lane = (name: string, big: string, data: { frames: Frame[]; cmp: number }, cls: string) => {
    const k = Math.min(t, data.frames.length - 1);
    const f = data.frames[k];
    const done = k === data.frames.length - 1;
    return (
      <div className={`p04-lane ${cls}${done && t > 0 ? " is-done" : ""}`}>
        <header>
          <b>{name}</b>
          <code>{big}</code>
          <span>
            step {k}/{data.frames.length - 1}
          </span>
        </header>
        <div className="p04-bars" aria-hidden>
          {f.a.map((v, i) => (
            <i
              key={i}
              className={f.hi.includes(i) ? "is-hi" : undefined}
              style={{ height: `${v}%` }}
            />
          ))}
        </div>
        <footer>{done && t > 0 ? `Sorted in ${data.frames.length - 1} steps` : "sorting…"}</footer>
      </div>
    );
  };
  return (
    <div className="p04-gym">
      <div className="p04-gym__lanes">
        {lane("Bubble sort", "O(n²)", BUB, "is-bub")}
        {lane("Merge sort", "O(n log n)", MER, "is-mer")}
      </div>
      <div className="p04-gym__ctl">
        <button
          type="button"
          className="p04-run"
          onClick={() => {
            if (t >= max) setT(0);
            setRunning((r) => !r);
          }}
        >
          {running ? "Pause" : t >= max ? "Race again" : t > 0 ? "Resume" : "Start the race"}
        </button>
        <button
          type="button"
          className="p04-reset"
          onClick={() => {
            setRunning(false);
            setT(0);
          }}
        >
          Reset
        </button>
        <p>
          Same 16 numbers, two algorithms. Merge sort finishes in {MER.frames.length - 1} steps;
          bubble sort needs {BUB.frames.length - 1}. That gap grows fast as the list grows. This is
          the “complexity intuition” topic from Module 02.
        </p>
      </div>
    </div>
  );
}

/* ───────── The stack: tools as layers of a real application ───────── */
const LAYER = [
  { k: "Interface", tools: ["JavaScript", "React"] },
  { k: "Logic", tools: ["Python"] },
  { k: "Data", tools: ["SQL / PostgreSQL"] },
  { k: "Workflow", tools: ["Git & GitHub", "VS Code"] },
  { k: "Shipping", tools: ["Vercel"] },
];
function StackLayers() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const colors = ["#7aa2ff", "#7fd1b9", "#f0c987", "#e8553a"];
  return (
    <div ref={ref} className={`p04-stack${seen ? " is-in" : ""}`}>
      <div className="p04-layers">
        {LAYER.map((l, i) => (
          <div key={l.k} className="p04-layer" style={{ ["--i" as string]: i }}>
            <span>{l.k}</span>
            <div>
              {l.tools
                .filter((t) => p.tools.includes(t))
                .map((t) => (
                  <b key={t}>{t}</b>
                ))}
            </div>
          </div>
        ))}
      </div>
      <div className="p04-mix">
        <span className="p04-k is-light">Where the time goes · approximate</span>
        {p.mix.map((m, i) => (
          <div key={m.label} className="p04-mix__row" style={{ ["--i" as string]: i }}>
            <span>{m.label}</span>
            <i>
              <b style={{ width: `${m.value}%`, background: colors[i] }} />
            </i>
            <em>{m.value}%</em>
          </div>
        ))}
        <p>More than half of the programme is spent writing and shipping code.</p>
      </div>
    </div>
  );
}

/* ───────── Signature experiences ───────── */
function Signatures() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const icons = [GitPullRequest, CircleDot, Rocket];
  return (
    <div ref={ref} className={`p04-sig${seen ? " is-in" : ""}`}>
      {p.signature.map((s, i) => {
        const I = icons[i];
        return (
          <article key={s.title} style={{ ["--i" as string]: i }}>
            <span className="p04-sig__ic">
              <I aria-hidden />
            </span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <code>{["git checkout -b week-01", "gym --problem-set 07", "vercel --prod"][i]}</code>
          </article>
        );
      })}
    </div>
  );
}

/* ───────── Projects as pull requests with review comments ───────── */
const REVIEW = [
  {
    branch: "feat/algorithm-visualiser",
    note: "Nice. Can you show the number of comparisons as it runs?",
    reply: "Added a live counter and a speed slider.",
  },
  {
    branch: "feat/full-stack-app",
    note: "This query runs once per row. Could a JOIN do it in one?",
    reply: "Rewrote it as a single JOIN. Page load dropped noticeably.",
  },
  {
    branch: "team/shared-project",
    note: "Two of you changed the same file. Let’s resolve the conflict together.",
    reply: "Merged, with a test so it doesn’t break again.",
  },
];
function PullRequests() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p04-prs${seen ? " is-in" : ""}`}>
      {p.projects.map((pr, i) => (
        <article key={pr} className="p04-pr" style={{ ["--i" as string]: i }}>
          <header>
            <GitPullRequest aria-hidden />
            <b>{pr}</b>
            <span className="p04-pr__state">Merged</span>
          </header>
          <p className="p04-pr__meta">
            <code>{REVIEW[i].branch}</code> → <code>main</code> · project {pad(i + 1)}
          </p>
          <div className="p04-pr__thread">
            <div className="c-mentor">
              <MessageSquare aria-hidden />
              <span>
                <b>mentor</b> {REVIEW[i].note}
              </span>
            </div>
            <div className="c-you">
              <span>
                <b>you</b> {REVIEW[i].reply}
              </span>
            </div>
          </div>
          <footer>
            <span>
              <Check aria-hidden /> Approved
            </span>
            <span>
              <Check aria-hidden /> Checks passed
            </span>
          </footer>
        </article>
      ))}
      <p className="p04-fine">Example projects and review threads; briefs vary by cohort.</p>
    </div>
  );
}

/* ───────── Capstone: launch-day countdown ───────── */
function LaunchDay() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const checks = [
    "Database designed and migrated",
    "Every route tested",
    "Code reviewed and merged",
    "Docs and README written",
    "Deployed to a public URL",
    "Demoed live",
  ];
  return (
    <div ref={ref} className={`p04-launch${seen ? " is-in" : ""}`}>
      <div className="p04-launch__txt">
        <span className="p04-k is-light">Capstone · {p.signature[2].title}</span>
        <h2 className="p04-h2 is-light">
          {p.capstone.title.split(" ").slice(0, 3).join(" ")}{" "}
          <em>{p.capstone.title.split(" ").slice(3).join(" ")}.</em>
        </h2>
        <p>{p.capstone.body}</p>
      </div>
      <div className="p04-pad">
        <div className="p04-pad__count" aria-hidden>
          {["T−5", "T−4", "T−3", "T−2", "T−1", "LIVE"].map((t, i) => (
            <span key={t} style={{ ["--i" as string]: i }}>
              {t}
            </span>
          ))}
        </div>
        <ul>
          {checks.map((c, i) => (
            <li key={c} style={{ ["--i" as string]: i }}>
              <span className="p04-pad__box">
                <Check aria-hidden />
              </span>
              {c}
            </li>
          ))}
        </ul>
        <span className="p04-pad__live" aria-hidden>
          <i /> 200 OK · live
        </span>
      </div>
    </div>
  );
}

/* ───────── Outcomes as CI checks + assessment ───────── */
function Checks() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p04-ci${seen ? " is-in" : ""}`}>
      <div className="p04-ci__box">
        <header>
          <b>All checks have passed</b>
          <span>{p.outcomes.length} successful checks · on completion</span>
        </header>
        <ul>
          {p.outcomes.map((o, i) => (
            <li key={o} style={{ ["--i" as string]: i }}>
              <span className="p04-ci__dot">
                <Check aria-hidden />
              </span>
              <b>{o}</b>
              <small>outcome / {pad(i + 1)}</small>
            </li>
          ))}
        </ul>
      </div>
      <div className="p04-assess" id="assessment">
        <span className="p04-k">How work is reviewed</span>
        <ol>
          {d.assessment.map((a, i) => (
            <li key={a.method} style={{ ["--i" as string]: i }}>
              <code>{pad(i + 1)}</code>
              <div>
                <b>{a.method}</b>
                <p>{a.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="p04-fine">{d.mentorship}</p>
      </div>
    </div>
  );
}

/* ───────── The programme as a sprint board ───────── */
function SprintBoard() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const f = formatsFor(p)[0];
  const [ref, seen] = useSeen<HTMLDivElement>();
  const cards: string[][] = [
    p.modules.slice(0, 2).map((m) => m.title),
    p.modules.slice(2, 5).map((m) => m.title),
    p.projects.slice(),
    [p.capstone.title, "Portfolio entry"],
  ];
  return (
    <div ref={ref} className={`p04-board${seen ? " is-in" : ""}`}>
      <div className="p04-board__head">
        <span className="p04-k">
          {f.name} · {f.duration}
        </span>
        <p>{f.description}</p>
      </div>
      <div className="p04-cols">
        {d.structure.map((s, i) => (
          <section key={s.phase} className="p04-col" style={{ ["--c" as string]: i }}>
            <header>
              <b>{s.phase}</b>
              <span>{cards[i].length}</span>
            </header>
            <p>{s.body}</p>
            {cards[i].map((c, k) => (
              <div key={c} className="p04-ticket" style={{ ["--k" as string]: k }}>
                <small>
                  LP-{i + 1}
                  {k + 1}
                </small>
                {c}
              </div>
            ))}
          </section>
        ))}
      </div>
      <p className="p04-fine">{d.delivery}</p>
      <FormatFees formats={formatsFor(p)} className="is-dark" />
    </div>
  );
}

/* ───────── What to study next ───────── */
function Paths() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p04-paths${seen ? " is-in" : ""}`}>
      {p.careers.map((c, i) => (
        <div key={c} style={{ ["--i" as string]: i }}>
          <code>git checkout {["degree", "career", "product", "contest"][i]}</code>
          <b>{c}</b>
        </div>
      ))}
    </div>
  );
}

const NEXT = [
  "launchpad-artificial-intelligence-data-science",
  "up-applied-artificial-intelligence",
  "prof-ai-engineering-application-development",
];
function NextSteps() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p04-next${seen ? " is-in" : ""}`}>
      {NEXT.map((s, i) => {
        const r = programmeBySlug(s)!;
        return (
          <SLink
            key={s}
            href={`/school/programmes/${s}`}
            className="p04-nx"
            style={{ ["--i" as string]: i }}
          >
            <img src={photo(r)} alt="" loading="lazy" />
            <span>
              <small>{i === 0 ? "Alongside" : "Later on"}</small>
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
export function LaunchpadCSPage() {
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
    <div className="ab p04 sc-noar">
      <Hero />
      <Contributing />

      <section className="p04-sec is-code" id="history">
        <div className="sc-container">
          <div className="p04-head">
            <div>
              <span className="p04-k is-light">Curriculum · git log --graph</span>
              <h2 className="p04-h2 is-light">
                Five modules, <em>merged one by one.</em>
              </h2>
            </div>
            <p className="is-light">
              Each module is a branch of work that gets reviewed and merged into the main programme.
              Pick a commit to read its diff: the capability it adds and the topics inside.
            </p>
          </div>
          <CommitGraph />
        </div>
      </section>

      <section className="p04-sec is-paper" id="gym">
        <div className="sc-container">
          <div className="p04-head">
            <div>
              <span className="p04-k">Algorithm gym · try it</span>
              <h2 className="p04-h2">
                Reasoning, <em>not just syntax.</em>
              </h2>
            </div>
            <p>{p.signature[1].body} Race two sorting algorithms on the same list and see why.</p>
          </div>
          <AlgoGym />
        </div>
      </section>

      <section className="p04-sec is-code" id="stack">
        <div className="sc-container">
          <div className="p04-head">
            <div>
              <span className="p04-k is-light">The stack</span>
              <h2 className="p04-h2 is-light">
                Every layer <em>of a real application.</em>
              </h2>
            </div>
            <p className="is-light">
              {p.tools.length} tools, arranged the way they fit together in the app you ship.
            </p>
          </div>
          <StackLayers />
        </div>
      </section>

      <section className="p04-sec is-ivory" id="experiences">
        <div className="sc-container">
          <div className="p04-head">
            <div>
              <span className="p04-k">Signature experiences</span>
              <h2 className="p04-h2">
                Build in public, <em>from week one.</em>
              </h2>
            </div>
            <p>{d.appliedLearning}</p>
          </div>
          <Signatures />
        </div>
      </section>

      <section className="p04-sec is-paper" id="projects">
        <div className="sc-container">
          <div className="p04-head">
            <div>
              <span className="p04-k">Project experience</span>
              <h2 className="p04-h2">
                Three pull requests, <em>all reviewed.</em>
              </h2>
            </div>
            <p>
              Every project goes through review, the same way it would in a software team. You learn
              as much from the comments as from the code.
            </p>
          </div>
          <PullRequests />
        </div>
      </section>

      <section className="p04-sec is-code" id="capstone">
        <div className="sc-container">
          <LaunchDay />
        </div>
      </section>

      <section className="p04-sec is-paper" id="outcomes">
        <div className="sc-container">
          <div className="p04-head">
            <div>
              <span className="p04-k">Outcomes</span>
              <h2 className="p04-h2">
                What you can do <em>when it merges.</em>
              </h2>
            </div>
            <p>On completion, learners should be able to:</p>
          </div>
          <Checks />
        </div>
      </section>

      <section className="p04-sec is-ivory" id="duration">
        <div className="sc-container">
          <SprintBoard />
        </div>
      </section>

      <section className="p04-sec is-code" id="careers">
        <div className="sc-container">
          <div className="p04-head">
            <div>
              <span className="p04-k is-light">What to study next</span>
              <h2 className="p04-h2 is-light">
                Find out if software <em>suits you.</em>
              </h2>
            </div>
            <p className="is-light">{d.intro[1]} No admission or career outcome is guaranteed.</p>
          </div>
          <Paths />
        </div>
      </section>

      <section className="p04-sec is-paper" id="faq">
        <div className="sc-container p04-faq">
          <div>
            <span className="p04-k">Questions</span>
            <h2 className="p04-h2">
              Frequently <em>asked.</em>
            </h2>
            <p className="p04-disc">{DISCLOSURE.short}</p>
          </div>
          <FAQ items={faqs} />
        </div>
      </section>

      <section className="p04-sec is-code" id="apply">
        <div className="sc-container p04-apply">
          <div>
            <span className="p04-k is-light">Apply · founding cohort</span>
            <h2 className="p04-h2 is-light">
              Make your <em>first commit.</em>
            </h2>
            <p className="p04-apply__lead">
              Applications are open for the founding cohort: ₹4,999 for 4 months or ₹14,999 for 12 months, with a live industry-partner project from the first month.
            </p>
            <SLink href="/school/admissions" className="sc-btn sc-btn--ghost">
              How admissions work <ArrowRight aria-hidden />
            </SLink>
          </div>
          <div className="p04-sheet">
            <span className="p04-sheet__bar">
              <GitPullRequest aria-hidden /> New pull request · register-interest
            </span>
            <AdmissionsEnquiryForm programme={p.slug} />
          </div>
        </div>
      </section>

      <section className="p04-sec is-ivory" id="next">
        <div className="sc-container">
          <div className="p04-head">
            <div>
              <span className="p04-k">Keep going</span>
              <h2 className="p04-h2">
                Related <em>programmes.</em>
              </h2>
            </div>
          </div>
          <NextSteps />
          <div className="p04-fb">
            <PageFeedback id={`programme:${p.slug}`} />
          </div>
        </div>
      </section>
    </div>
  );
}
