import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Code2,
  Gamepad2,
  GitBranch,
  Lock,
  NotebookTabs,
  Puzzle,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";
import { programmeBySlug, formatsFor } from "../content/programmes";
import { divisionBySlug } from "../content/divisions";
import { FEES } from "../content/admissions";
import { DISCLOSURE } from "../content/institution";
import { slotImage } from "../content/slots";
import { FormatFees, SLink } from "../components/primitives";
import { FAQ } from "../components/Interactive";
import { AdmissionsEnquiryForm } from "../components/Forms";
import { PageFeedback } from "../components/Engage";
import { useSeen } from "../components/about/AboutParts";
import { photo } from "../components/academics/AcadParts";

/**
 * Programme 02 · FutureLab · Computing & Artificial Intelligence.
 * A dedicated page built as a game: a console hero, a level map, a classifier
 * you can train. Prefix .p02-. Illustrative copy is listed in CONTENT_REVIEW.md §28.2.
 */
const SLUG = "futurelab-computing-artificial-intelligence";
const pad = (n: number) => String(n).padStart(2, "0");

function useReady(ms = 80) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return ready;
}

/* ───────── Hero: a handheld console running the learner's first program ───────── */
const BLOCKS = [
  { t: "when ▶ clicked", c: "is-event" },
  { t: "repeat 8", c: "is-ctrl" },
  { t: "move 10 steps", c: "is-motion", indent: true },
  { t: "if touching coin", c: "is-ctrl", indent: true },
  { t: "score + 1", c: "is-var", indent: 2 },
  { t: "say “I did it!”", c: "is-look" },
];
function Console() {
  return (
    <div className="p02-con">
      <div className="p02-con__screen">
        <div className="p02-game" aria-hidden>
          <span className="p02-game__sky" />
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="p02-coin" style={{ ["--i" as string]: i }} />
          ))}
          <span className="p02-bot">
            <i className="eye l" />
            <i className="eye r" />
            <i className="ant" />
          </span>
          <span className="p02-game__ground" />
          <span className="p02-game__score">
            SCORE <b>0004</b>
          </span>
        </div>
      </div>
      <div className="p02-con__pad" aria-hidden>
        <span className="p02-dpad">
          <i />
          <i />
        </span>
        <span className="p02-con__logo">FutureLab</span>
        <span className="p02-ab">
          <i>B</i>
          <i>A</i>
        </span>
      </div>
    </div>
  );
}
function Hero() {
  const ready = useReady();
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const f = formatsFor(p)[0];
  const hud = [
    { k: "LEVELS", v: pad(p.modules.length) },
    { k: "QUESTS", v: pad(p.projects.length + 1) },
    { k: "TOOLS", v: pad(p.tools.length) },
    { k: "MONTHS", v: "4·12" },
  ];
  return (
    <section className={`p02-hero${ready ? " is-ready" : ""}`} aria-labelledby="p02-h">
      <div className="sc-container p02-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <SLink href="/school/academics/futurelab">{d.shortName}</SLink>
            <span>/</span>
            <span aria-current="page">Programme {p.n}</span>
          </nav>
          <span className="p02-press">Press start · for school learners</span>
          <h1 id="p02-h" className="p02-hero__title">
            <span className="ln">
              <span>Write your</span>
            </span>
            <span className="ln">
              <span>first program.</span>
            </span>
            <span className="ln">
              <em>Train your first AI.</em>
            </span>
          </h1>
          <p className="p02-hero__name">{p.title}</p>
          <p className="p02-hero__lead">{p.short}</p>
          <div className="p02-hero__btns">
            <SLink href="#apply" className="sc-btn sc-btn--primary">
              Apply now <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#map" className="sc-btn sc-btn--ghost">
              See the level map <ArrowRight aria-hidden />
            </SLink>
          </div>
          <dl className="p02-hud">
            {hud.map((h, i) => (
              <div key={h.k} style={{ ["--i" as string]: i }}>
                <dt>{h.k}</dt>
                <dd>{h.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="p02-hero__play">
          <ol className="p02-blocks" aria-label="An example first program">
            {BLOCKS.map((b, i) => (
              <li
                key={b.t}
                className={b.c}
                style={{
                  ["--i" as string]: i,
                  ["--in" as string]: b.indent === 2 ? 2 : b.indent ? 1 : 0,
                }}
              >
                {b.t}
              </li>
            ))}
          </ol>
          <Console />
          <span className="p02-spark s1" aria-hidden>
            <Sparkles />
          </span>
          <span className="p02-spark s2" aria-hidden>
            {"</>"}
          </span>
        </div>
      </div>
    </section>
  );
}

/* ───────── Mission brief (overview) ───────── */
function Brief() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <section className="p02-sec is-paper" id="overview">
      <div ref={ref} className={`sc-container p02-brief${seen ? " is-in" : ""}`}>
        <div className="p02-brief__main">
          <span className="p02-k">Mission brief</span>
          <h2 className="p02-h2">
            Look inside the apps, games <em>and AI you use every day.</em>
          </h2>
          {p.overview.map((o) => (
            <p key={o}>{o}</p>
          ))}
        </div>
        <aside className="p02-card">
          <header>
            <Gamepad2 aria-hidden />
            <b>Player profile</b>
          </header>
          <dl>
            <div>
              <dt>Who it is for</dt>
              <dd>{p.whoShouldApply}</dd>
            </div>
            <div>
              <dt>Starting level</dt>
              <dd>{p.prerequisites}</dd>
            </div>
            <div>
              <dt>Why now</dt>
              <dd>{p.whyNow}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}

/* ───────── Level map: the five modules as worlds on a path ───────── */
const WORLD = [
  { name: "Puzzle Peaks", Icon: Puzzle },
  { name: "Code Caves", Icon: Code2 },
  { name: "Arcade Alley", Icon: Gamepad2 },
  { name: "Robot Lab", Icon: Bot },
  { name: "Maker Moon", Icon: ShieldCheck },
];
const NODE = [
  { x: 8, y: 72 },
  { x: 28, y: 34 },
  { x: 50, y: 66 },
  { x: 72, y: 30 },
  { x: 92, y: 62 },
];
function LevelMap() {
  const p = programmeBySlug(SLUG)!;
  const [active, setActive] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const m = p.modules[active];
  return (
    <div ref={ref} className={`p02-map${seen ? " is-in" : ""}`}>
      <div className="p02-map__world">
        <svg viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden>
          <path
            d="M80 288 C 180 288, 200 136, 280 136 S 420 264, 500 264 S 640 120, 720 120 S 860 248, 920 248"
            className="m-path"
          />
          <path
            d="M80 288 C 180 288, 200 136, 280 136 S 420 264, 500 264 S 640 120, 720 120 S 860 248, 920 248"
            className="m-done"
            pathLength={1}
            style={{ strokeDashoffset: (1 - active / (NODE.length - 1)).toFixed(3) }}
          />
        </svg>
        {NODE.map((n, i) => {
          const W = WORLD[i];
          return (
            <button
              key={W.name}
              type="button"
              className={`p02-lvl${i === active ? " is-on" : ""}${i < active ? " is-done" : ""}`}
              style={{ left: `${n.x}%`, top: `${n.y}%`, ["--i" as string]: i }}
              aria-pressed={i === active}
              aria-label={`Level ${i + 1}: ${p.modules[i].title}`}
              onClick={() => setActive(i)}
            >
              <span className="p02-lvl__ic">
                <W.Icon aria-hidden />
              </span>
              <b>LV {i + 1}</b>
              <small>{W.name}</small>
              {i === active ? <span className="p02-lvl__you">You</span> : null}
            </button>
          );
        })}
        <span className="p02-map__flag" aria-hidden>
          <Trophy />
        </span>
      </div>
      <article className="p02-level" key={m.title} aria-live="polite">
        <header>
          <span className="p02-level__n">Level {pad(active + 1)}</span>
          <span className="p02-level__w">{WORLD[active].name}</span>
        </header>
        <h3>{m.title}</h3>
        <div className="p02-level__unlock">
          <small>Unlocks</small>
          <b>{m.outcome}</b>
        </div>
        <span className="p02-k is-sm">Power-ups in this level</span>
        <ul>
          {m.topics.map((t, i) => (
            <li key={t} style={{ ["--i" as string]: i }}>
              <i aria-hidden>+{(i + 1) * 100} XP</i>
              {t}
            </li>
          ))}
        </ul>
        <div className="p02-level__nav">
          <button
            type="button"
            onClick={() => setActive((a) => Math.max(0, a - 1))}
            disabled={active === 0}
          >
            ◀ Back
          </button>
          <button
            type="button"
            onClick={() => setActive((a) => Math.min(p.modules.length - 1, a + 1))}
            disabled={active === p.modules.length - 1}
          >
            Next level ▶
          </button>
        </div>
      </article>
    </div>
  );
}

/* ───────── Teach the machine: a classifier you train and then try to fool ───────── */
type Ex = { h: number; label: "warm" | "cool" };
const TRAIN_WARM = [8, 22, 36, 14, 350, 28];
const TRAIN_COOL = [200, 220, 180, 240, 190, 210];
const TESTS = [12, 205, 30, 230, 300, 120];
const isWarm = (h: number) => h < 60 || h > 330;
function TeachMachine() {
  const [ex, setEx] = useState<Ex[]>([]);
  const [t, setT] = useState(-1);
  const warm = ex.filter((e) => e.label === "warm").length;
  const cool = ex.length - warm;
  const trained = warm >= 2 && cool >= 2;
  /** The model: compares a colour to the average warm and cool examples it has seen. */
  const model = useMemo(() => {
    const avg = (xs: number[]) => {
      const s = xs.reduce((a, h) => a + Math.sin((h * Math.PI) / 180), 0);
      const c = xs.reduce((a, h) => a + Math.cos((h * Math.PI) / 180), 0);
      return Math.atan2(s, c);
    };
    const w = avg(ex.filter((e) => e.label === "warm").map((e) => e.h));
    const c = avg(ex.filter((e) => e.label === "cool").map((e) => e.h));
    return (h: number) => {
      const r = (h * Math.PI) / 180;
      const dw = Math.abs(Math.atan2(Math.sin(r - w), Math.cos(r - w)));
      const dc = Math.abs(Math.atan2(Math.sin(r - c), Math.cos(r - c)));
      const label = dw < dc ? "warm" : "cool";
      const conf = Math.round(50 + (Math.abs(dw - dc) / Math.PI) * 50);
      return { label, conf } as const;
    };
  }, [ex]);
  const add = (label: "warm" | "cool") => {
    const pool = label === "warm" ? TRAIN_WARM : TRAIN_COOL;
    const n = ex.filter((e) => e.label === label).length;
    if (n >= pool.length) return;
    setEx((xs) => [...xs, { h: pool[n], label }]);
  };
  const test = TESTS[t];
  const guess = t >= 0 && trained ? model(test) : null;
  const truth = t >= 0 ? (isWarm(test) ? "warm" : "cool") : null;
  const tricky = test === 300 || test === 120;
  return (
    <div className="p02-tm">
      <div className="p02-tm__steps">
        <div className={`p02-step${ex.length ? " is-done" : ""}`}>
          <span>1</span>
          <div>
            <b>Collect examples</b>
            <p>Give the machine warm colours and cool colours to learn from.</p>
            <div className="p02-tm__btns">
              <button type="button" className="is-warm" onClick={() => add("warm")}>
                + Warm example
              </button>
              <button type="button" className="is-cool" onClick={() => add("cool")}>
                + Cool example
              </button>
            </div>
          </div>
        </div>
        <div className={`p02-step${trained ? " is-done" : ""}`}>
          <span>2</span>
          <div>
            <b>Train</b>
            <p>
              {trained
                ? `Trained on ${ex.length} examples. It has learned what “warm” and “cool” look like.`
                : "Needs at least two of each before it can learn anything."}
            </p>
          </div>
        </div>
        <div className={`p02-step${t >= 0 ? " is-done" : ""}`}>
          <span>3</span>
          <div>
            <b>Test it, and try to fool it</b>
            <p>Show it colours it has never seen. Some are on purpose hard.</p>
            <div className="p02-tm__btns">
              <button
                type="button"
                className="is-test"
                disabled={!trained}
                onClick={() => setT((x) => (x + 1) % TESTS.length)}
              >
                Show a new colour ▶
              </button>
              <button
                type="button"
                className="is-reset"
                onClick={() => {
                  setEx([]);
                  setT(-1);
                }}
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="p02-tm__board" aria-live="polite">
        <div className="p02-tm__bins">
          {(["warm", "cool"] as const).map((lab) => (
            <div key={lab} className={`p02-bin is-${lab}`}>
              <b>{lab === "warm" ? "Warm" : "Cool"}</b>
              <div>
                {ex
                  .filter((e) => e.label === lab)
                  .map((e, i) => (
                    <i
                      key={`${e.h}-${i}`}
                      style={{ background: `hsl(${e.h} 80% 58%)`, ["--i" as string]: i }}
                    />
                  ))}
              </div>
              <small>{lab === "warm" ? warm : cool} examples</small>
            </div>
          ))}
        </div>
        <div className="p02-tm__test">
          {t < 0 || !guess ? (
            <p className="p02-tm__wait">
              {trained ? "Press “Show a new colour” to test." : "Waiting for training data…"}
            </p>
          ) : (
            <div className="p02-tm__result" key={t}>
              <span className="p02-tm__swatch" style={{ background: `hsl(${test} 80% 58%)` }} />
              <div>
                <small>The machine says</small>
                <b className={guess.label === truth ? "is-ok" : "is-bad"}>
                  {guess.label === "warm" ? "Warm" : "Cool"} · {guess.conf}% sure
                </b>
                <span className="p02-tm__bar">
                  <i style={{ width: `${guess.conf}%` }} />
                </span>
                <p>
                  {guess.label !== truth
                    ? "Wrong. It only knows the examples it was given, so it can be confidently mistaken."
                    : tricky
                      ? "Right, but this one is in between. Look how unsure it is."
                      : "Right. This colour is close to the examples it learned from."}
                </p>
              </div>
            </div>
          )}
        </div>
        <p className="p02-tm__foot">
          This is how the “Inside an AI” level works: learn from examples, then find where it gets
          things wrong.
        </p>
      </div>
    </div>
  );
}

/* ───────── Inventory (tools) + stats (learning mix) ───────── */
const INV_ICON = [Puzzle, Code2, Bot, Sparkles, NotebookTabs, GitBranch];
function Inventory() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p02-inv${seen ? " is-in" : ""}`}>
      <div className="p02-inv__grid">
        <span className="p02-k is-light">Inventory · tools you will use</span>
        <ul>
          {p.tools.map((t, i) => {
            const I = INV_ICON[i % INV_ICON.length];
            return (
              <li key={t} style={{ ["--i" as string]: i }}>
                <I aria-hidden />
                <b>{t}</b>
                <small>slot {pad(i + 1)}</small>
              </li>
            );
          })}
          {Array.from({ length: 2 }, (_, i) => (
            <li key={`e${i}`} className="is-empty" aria-hidden>
              <Lock />
              <small>unlock later</small>
            </li>
          ))}
        </ul>
      </div>
      <div className="p02-stats">
        <span className="p02-k is-light">Your time · approximate</span>
        {p.mix.map((m, i) => (
          <div key={m.label} className="p02-stat" style={{ ["--i" as string]: i }}>
            <span>{m.label}</span>
            <span className="p02-stat__bar">
              {Array.from({ length: 20 }, (_, k) => (
                <i key={k} className={k < Math.round(m.value / 2.5) ? "is-on" : undefined} />
              ))}
            </span>
            <b>{m.value}%</b>
          </div>
        ))}
        <p>Half the time is spent building. Every session ends with something that runs.</p>
      </div>
    </div>
  );
}

/* ───────── Signature experiences as achievement cards ───────── */
function Achievements() {
  const p = programmeBySlug(SLUG)!;
  const imgs = ["sc2", "theme-ai-engineering", "story-home-3"];
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p02-ach${seen ? " is-in" : ""}`}>
      {p.signature.map((s, i) => {
        const src = slotImage(imgs[i]);
        return (
          <article key={s.title} className="p02-ach__card" style={{ ["--i" as string]: i }}>
            <div className="p02-ach__img">
              {src ? <img src={src} alt="" loading="lazy" /> : null}
            </div>
            <span className="p02-ach__unlock">
              <Trophy aria-hidden /> Experience unlocked
            </span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </article>
        );
      })}
    </div>
  );
}

/* ───────── Quests (projects) + the boss level (capstone) ───────── */
const QUEST_GOAL = [
  "Make something people can play, with a story or a score.",
  "Collect your own pictures or sounds and teach a model to tell them apart.",
  "Break an AI on purpose, and write down what you found.",
];
function Quests() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p02-q${seen ? " is-in" : ""}`}>
      <ol className="p02-q__list">
        {p.projects.map((pr, i) => (
          <li key={pr} style={{ ["--i" as string]: i }}>
            <span className="p02-q__n">Quest {i + 1}</span>
            <b>{pr}</b>
            <p>{QUEST_GOAL[i]}</p>
            <span className="p02-q__xp">Reward: a portfolio entry</span>
          </li>
        ))}
      </ol>
      <article className="p02-boss" id="capstone">
        <span className="p02-boss__k">Final level · capstone</span>
        <h3>{p.capstone.title}</h3>
        <p>{p.capstone.body}</p>
        <div className="p02-boss__hp" aria-hidden>
          <span>
            Build <i />
          </span>
          <span>
            Train <i />
          </span>
          <span>
            Test <i />
          </span>
          <span>
            Demo <i />
          </span>
        </div>
        <span className="p02-boss__note">Shown live on demo day.</span>
      </article>
    </div>
  );
}

/* ───────── Rules of the game: responsible AI, from the modules themselves ───────── */
function Rules() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLOListElement>();
  const rules = [
    { t: p.modules[3].topics[2], b: "Every learner investigates where a model fails, on purpose." },
    { t: p.modules[4].topics[1], b: "An AI answer is a draft to check, not a fact to copy." },
    { t: p.modules[4].topics[0], b: "Ask clearly, then judge what comes back." },
    { t: p.modules[4].topics[2], b: "What not to share, and how to stay safe online." },
  ];
  return (
    <ol ref={ref} className={`p02-rules${seen ? " is-in" : ""}`}>
      {rules.map((r, i) => (
        <li key={r.t} style={{ ["--i" as string]: i }}>
          <span>Rule {i + 1}</span>
          <b>{r.t}</b>
          <p>{r.b}</p>
        </li>
      ))}
    </ol>
  );
}

/* ───────── Achievements unlocked (outcomes) + how progress is recognised ───────── */
function Unlocked() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p02-unl${seen ? " is-in" : ""}`}>
      <ul className="p02-unl__list">
        {p.outcomes.map((o, i) => (
          <li key={o} style={{ ["--i" as string]: i }}>
            <span className="p02-unl__ic">
              <Trophy aria-hidden />
            </span>
            <div>
              <small>Achievement {pad(i + 1)}</small>
              <b>{o}</b>
            </div>
            <span className="p02-unl__tick">Unlocked</span>
          </li>
        ))}
      </ul>
      <div className="p02-score" id="assessment">
        <span className="p02-k">How progress is recognised</span>
        <b className="p02-score__big">No high-stakes exams.</b>
        <ol>
          {d.assessment.map((a, i) => (
            <li key={a.method} style={{ ["--i" as string]: i }}>
              <i>{pad(i + 1)}</i>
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

/* ───────── For parents: the term as a progress bar ───────── */
function Parents() {
  const p = programmeBySlug(SLUG)!;
  const d = divisionBySlug(p.division)!;
  const f = formatsFor(p)[0];
  const weeks = f.months * 4;
  const [ref, seen] = useSeen<HTMLDivElement>();
  const per = weeks / d.structure.length;
  return (
    <div ref={ref} className={`p02-par${seen ? " is-in" : ""}`}>
      <div className="p02-par__txt">
        <span className="p02-k">For parents & guardians</span>
        <h2 className="p02-h2">
          Screen time <em>that makes something.</em>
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
          {d.faqs
            .filter((x) => /supervised|replacement/.test(x.q))
            .map((x) => (
              <div key={x.q}>
                <dt>{x.q}</dt>
                <dd>{x.a}</dd>
              </div>
            ))}
        </dl>
      </div>
      <div className="p02-run" id="duration">
        <span className="p02-k">
          {f.name} · {f.duration}
        </span>
        <div className="p02-run__track">
          {d.structure.map((s, i) => (
            <span key={s.phase} className={`p02-run__seg s${i}`} style={{ ["--i" as string]: i }}>
              <b>{s.phase}</b>
              <small>
                weeks {Math.round(i * per) + 1}–{Math.round((i + 1) * per)}
              </small>
            </span>
          ))}
          <span className="p02-run__runner" aria-hidden>
            <i className="eye l" />
            <i className="eye r" />
          </span>
        </div>
        <ul>
          {d.structure.map((s, i) => (
            <li key={s.phase}>
              <i className={`s${i}`} aria-hidden />
              <b>{s.phase}</b>
              <span>{s.body}</span>
            </li>
          ))}
        </ul>
        <p className="p02-run__note">How the 4-month term runs. {f.description}</p>
        <FormatFees formats={formatsFor(p)} className="is-dark" />
      </div>
    </div>
  );
}

/* ───────── Next worlds: where it can lead ───────── */
function NextWorlds() {
  const p = programmeBySlug(SLUG)!;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p02-worlds${seen ? " is-in" : ""}`}>
      {p.careers.map((c, i) => (
        <div key={c} className="p02-planet" style={{ ["--i" as string]: i }}>
          <span className="p02-planet__ball" aria-hidden>
            <i />
          </span>
          <small>World {i + 1}</small>
          <b>{c}</b>
        </div>
      ))}
    </div>
  );
}

const NEXT = [
  "futurelab-science-technology-innovation",
  "launchpad-computer-science-software-development",
  "launchpad-artificial-intelligence-data-science",
];
function NextSteps() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`p02-next${seen ? " is-in" : ""}`}>
      {NEXT.map((s, i) => {
        const r = programmeBySlug(s)!;
        return (
          <SLink
            key={s}
            href={`/school/programmes/${s}`}
            className="p02-cart"
            style={{ ["--i" as string]: i }}
          >
            <span className="p02-cart__label">
              <img src={photo(r)} alt="" loading="lazy" />
            </span>
            <span className="p02-cart__step">{i === 0 ? "Alongside" : "After FutureLab"}</span>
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
export function ComputingAIPage() {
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
    <div className="ab p02 sc-noar">
      <Hero />
      <Brief />

      <section className="p02-sec is-night" id="map">
        <div className="sc-container">
          <div className="p02-head">
            <div>
              <span className="p02-k is-light">Curriculum</span>
              <h2 className="p02-h2 is-light">
                Five levels, <em>from puzzles to real AI.</em>
              </h2>
            </div>
            <p className="is-light">
              Each module is a level with a skill to unlock. Start with thinking in steps, finish by
              building with AI responsibly. Pick a level to open it.
            </p>
          </div>
          <LevelMap />
        </div>
      </section>

      <section className="p02-sec is-paper" id="teach">
        <div className="sc-container">
          <div className="p02-head">
            <div>
              <span className="p02-k">Try it now · Teach the machine</span>
              <h2 className="p02-h2">
                Train a tiny AI, <em>then catch it out.</em>
              </h2>
            </div>
            <p>
              A small version of what learners do in the programme. Give it examples, let it learn,
              then test it on colours it has never seen.
            </p>
          </div>
          <TeachMachine />
        </div>
      </section>

      <section className="p02-sec is-night" id="tools">
        <div className="sc-container">
          <Inventory />
        </div>
      </section>

      <section className="p02-sec is-mint" id="experiences">
        <div className="sc-container">
          <div className="p02-head">
            <div>
              <span className="p02-k">Signature experiences</span>
              <h2 className="p02-h2">
                Build together, <em>ship for real.</em>
              </h2>
            </div>
            <p>{d.appliedLearning}</p>
          </div>
          <Achievements />
        </div>
      </section>

      <section className="p02-sec is-paper" id="projects">
        <div className="sc-container">
          <div className="p02-head">
            <div>
              <span className="p02-k">Quests · example projects</span>
              <h2 className="p02-h2">
                Three quests, <em>one final level.</em>
              </h2>
            </div>
            <p>Example projects. Briefs vary by cohort.</p>
          </div>
          <Quests />
        </div>
      </section>

      <section className="p02-sec is-night" id="rules">
        <div className="sc-container">
          <div className="p02-head">
            <div>
              <span className="p02-k is-light">Responsible AI</span>
              <h2 className="p02-h2 is-light">
                The rules <em>of the game.</em>
              </h2>
            </div>
            <p className="is-light">
              Responsible use of AI runs through every module: learners test where systems fail and
              discuss fairness, privacy and safety.
            </p>
          </div>
          <Rules />
        </div>
      </section>

      <section className="p02-sec is-paper" id="outcomes">
        <div className="sc-container">
          <div className="p02-head">
            <div>
              <span className="p02-k">Outcomes</span>
              <h2 className="p02-h2">
                Achievements <em>you leave with.</em>
              </h2>
            </div>
            <p>On completion, learners should be able to:</p>
          </div>
          <Unlocked />
        </div>
      </section>

      <section className="p02-sec is-mint" id="parents">
        <div className="sc-container">
          <Parents />
        </div>
      </section>

      <section className="p02-sec is-night" id="careers">
        <div className="sc-container">
          <div className="p02-head">
            <div>
              <span className="p02-k is-light">Where it can lead</span>
              <h2 className="p02-h2 is-light">
                Four worlds <em>to explore next.</em>
              </h2>
            </div>
            <p className="is-light">
              FutureLab builds curiosity and confidence, not early specialisation. These are
              directions it can point towards; no outcome is guaranteed.
            </p>
          </div>
          <NextWorlds />
        </div>
      </section>

      <section className="p02-sec is-paper" id="faq">
        <div className="sc-container p02-faq">
          <div>
            <span className="p02-k">Questions</span>
            <h2 className="p02-h2">
              Before you <em>press start.</em>
            </h2>
            <p className="p02-disc">{DISCLOSURE.short}</p>
          </div>
          <FAQ items={faqs} />
        </div>
      </section>

      <section className="p02-sec is-night" id="apply">
        <div className="sc-container p02-apply">
          <div>
            <span className="p02-k is-light">Apply · founding cohort</span>
            <h2 className="p02-h2 is-light">
              Player one, <em>get ready.</em>
            </h2>
            <p className="p02-apply__lead">
              Applications are open for the founding cohort. A parent or guardian can apply now: ₹4,999 for the 4-month term or ₹14,999 for the full year.
            </p>
            <SLink href="/school/admissions" className="sc-btn sc-btn--ghost">
              How admissions work <ArrowRight aria-hidden />
            </SLink>
          </div>
          <div className="p02-sheet">
            <span className="p02-sheet__bar" aria-hidden>
              <i />
              <i />
              <i />
              <b>register.exe</b>
            </span>
            <AdmissionsEnquiryForm programme={p.slug} />
          </div>
        </div>
      </section>

      <section className="p02-sec is-mint" id="next">
        <div className="sc-container">
          <div className="p02-head">
            <div>
              <span className="p02-k">Keep playing</span>
              <h2 className="p02-h2">
                Your next <em>cartridge.</em>
              </h2>
            </div>
          </div>
          <NextSteps />
          <div className="p02-fb">
            <PageFeedback id={`programme:${p.slug}`} />
          </div>
        </div>
      </section>
    </div>
  );
}
