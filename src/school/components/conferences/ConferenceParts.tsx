import { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpenCheck,
  Compass,
  FileText,
  Mic,
  PenLine,
  Presentation,
  Search,
  Send,
  ShieldCheck,
} from "lucide-react";
import { CONFERENCE_PATHWAY, CONFERENCE_SUPPORT, CONFERENCE_WORDING } from "../../content/research";
import { Globe } from "../PageFx";
import { SLink } from "../primitives";
import { useSeen } from "../about/AboutParts";

/**
 * Conference opportunities (/school/conferences). Dedicated sections, prefix .cf-.
 * Styles: styles/conferences.css. Example abstract and routes: CONTENT_REVIEW.md §29.
 */
const pad = (n: number) => String(n).padStart(2, "0");
function useReady(ms = 80) {
  const [r, setR] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setR(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return r;
}

/* ═════════ 1 · Hero: the globe as the stage, routes leaving India ═════════ */
export function ConfHero() {
  const ready = useReady();
  const stats = [
    { v: pad(CONFERENCE_PATHWAY.length), k: "steps from project to podium" },
    { v: pad(CONFERENCE_SUPPORT.length), k: "kinds of mentor support" },
    { v: "2", k: "stages: national and international" },
  ];
  return (
    <section className={`cf-hero${ready ? " is-ready" : ""}`} aria-labelledby="cf-h">
      <div className="cf-hero__stars" aria-hidden />
      <div className="sc-container cf-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <SLink href="/school/research">Research</SLink>
            <span>/</span>
            <span aria-current="page">Conferences</span>
          </nav>
          <span className="cf-tag">National & international conferences</span>
          <h1 id="cf-h" className="cf-hero__title">
            <span className="ln">
              <span>Take your research</span>
            </span>
            <span className="ln">
              <em>beyond the classroom.</em>
            </span>
          </h1>
          <p className="cf-hero__lead">{CONFERENCE_WORDING.support}</p>
          <div className="cf-hero__btns">
            <SLink href="#pathway" className="sc-btn sc-btn--primary">
              Walk the pathway <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#abstract" className="sc-btn sc-btn--ghost">
              Build an abstract <ArrowRight aria-hidden />
            </SLink>
          </div>
          <dl className="cf-hero__stats">
            {stats.map((s) => (
              <div key={s.k}>
                <dd>{s.v}</dd>
                <dt>{s.k}</dt>
              </div>
            ))}
          </dl>
        </div>
        <div className="cf-stage" aria-hidden>
          <span className="cf-stage__beam b1" />
          <span className="cf-stage__beam b2" />
          <div className="cf-screen">
            <small>Session B · Hall 2</small>
            <b>Early detection of crop stress from low-cost soil sensors</b>
            <svg viewBox="0 0 200 70">
              {[18, 30, 26, 44, 40, 58].map((h, i) => (
                <rect key={i} x={10 + i * 30} y={66 - h} width="18" height={h} rx="3" />
              ))}
              <polyline points="19,46 49,34 79,38 109,20 139,24 169,6" />
            </svg>
            <span>AUC 0.86 · 7 days earlier</span>
          </div>
          <span className="cf-podium">
            <i />
          </span>
          <div className="cf-crowd">
            {Array.from({ length: 3 }, (_, r) => (
              <span key={r} className={`row r${r}`}>
                {Array.from({ length: 13 - r }, (_, k) => (
                  <i key={k} style={{ ["--k" as string]: k + r * 3 }} />
                ))}
              </span>
            ))}
          </div>
          <div className="cf-conf">
            <span className="cf-conf__orb" />
            <small>International · 2026</small>
            <b>
              Applied
              <br />
              Intelligence
              <br />
              <em>Conference</em>
            </b>
            <strong>2026</strong>
            <div>
              <span>Oral · Poster</span>
              <span>Workshop</span>
            </div>
          </div>
          <div className="cf-ticket">
            <small>Your talk</small>
            <b>12 minutes · Q&A after</b>
            <div>
              <span>Paper 0417</span>
              <span className="ok">Accepted ✓</span>
            </div>
          </div>
          <div className="cf-route">
            <span>BLR</span>
            <i />
            <span>Next conference</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═════════ 2 · Pathway: one piece of work transforms at every step ═════════ */
const ICONS = [Search, PenLine, FileText, ShieldCheck, Send, Mic];
const ARTEFACT = [
  { k: "Sticky note", t: "Does soil moisture predict crop stress a week early?" },
  { k: "Lab notebook", t: "Method fixed · baseline beaten · 3 sites, 14 weeks of data" },
  { k: "Manuscript v4", t: "Abstract · Methods · Results · Limitations · 18 references" },
  { k: "Reviewer notes", t: "“Clarify the baseline.” “Add a confidence interval to Fig. 2.”" },
  { k: "Submission portal", t: "Status: submitted · paper ID 0417 · under review" },
  { k: "Session programme", t: "Accepted · 12-minute talk · Session B · Hall 2" },
];
export function PathwayMorph() {
  const [i, setI] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (!seen || hold) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % CONFERENCE_PATHWAY.length), 3200);
    return () => window.clearInterval(t);
  }, [seen, hold]);
  const s = CONFERENCE_PATHWAY[i];
  const a = ARTEFACT[i];
  const Icon = ICONS[i];
  return (
    <div
      ref={ref}
      className={`cf-path${seen ? " is-in" : ""}`}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
    >
      <ol className="cf-path__steps" role="tablist" aria-label="Pathway steps">
        {CONFERENCE_PATHWAY.map((x, k) => {
          const I = ICONS[k];
          return (
            <li key={x.step}>
              <button
                type="button"
                role="tab"
                aria-selected={k === i}
                className={`${k === i ? "is-on" : ""}${k < i ? " is-done" : ""}`}
                onClick={() => setI(k)}
                style={{ ["--k" as string]: k }}
              >
                <span className="cf-path__ic">
                  <I aria-hidden />
                </span>
                <small>Step {k + 1}</small>
                <b>{x.step}</b>
              </button>
            </li>
          );
        })}
        <span
          className="cf-path__rail"
          aria-hidden
          style={{ ["--p" as string]: (i / (CONFERENCE_PATHWAY.length - 1)).toFixed(3) }}
        />
      </ol>
      <div className="cf-path__stage" key={i} role="tabpanel" aria-live="polite">
        <div className={`cf-art a${i}`}>
          <span className="cf-art__k">
            <Icon aria-hidden /> {a.k}
          </span>
          <p>{a.t}</p>
          {i === 3 ? <span className="cf-art__pen" aria-hidden /> : null}
          {i >= 4 ? (
            <span className="cf-art__stamp">{i === 4 ? "Submitted" : "Accepted"}</span>
          ) : null}
        </div>
        <div className="cf-path__txt">
          <small>
            Step {pad(i + 1)} / {pad(CONFERENCE_PATHWAY.length)}
          </small>
          <h3>{s.step}</h3>
          <p>{s.body}</p>
        </div>
      </div>
    </div>
  );
}

/* ═════════ 3 · Support: the mentor kit, as tilted cards ═════════ */
const KIT_ICONS = [
  Compass,
  PenLine,
  FileText,
  Presentation,
  Mic,
  ShieldCheck,
  Search,
  Send,
  BookOpenCheck,
];
export function SupportKit() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`cf-kit${seen ? " is-in" : ""}`}>
      {CONFERENCE_SUPPORT.map((c, i) => {
        const I = KIT_ICONS[i % KIT_ICONS.length];
        return (
          <article key={c.title} className={`c${i % 4}`} style={{ ["--i" as string]: i }}>
            <span className="cf-kit__ic">
              <I aria-hidden />
            </span>
            <small>{pad(i + 1)}</small>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </article>
        );
      })}
    </div>
  );
}

/* ═════════ 4 · From India to the world: globe + split-flap departures ═════════ */
const ROUTES = [
  { to: "New Delhi", c: "DEL", kind: "National", note: "Flagship national venues" },
  { to: "Mumbai", c: "BOM", kind: "National", note: "Industry & applied research" },
  { to: "Singapore", c: "SIN", kind: "International", note: "Asia-Pacific meetings" },
  { to: "London", c: "LHR", kind: "International", note: "European venues" },
  { to: "Paris", c: "CDG", kind: "International", note: "European venues" },
  { to: "New York", c: "JFK", kind: "International", note: "North American venues" },
  { to: "San Francisco", c: "SFO", kind: "International", note: "AI & computing venues" },
  { to: "Tokyo", c: "HND", kind: "International", note: "Asia-Pacific meetings" },
  { to: "Sydney", c: "SYD", kind: "International", note: "Asia-Pacific meetings" },
];
function Flap({ text, k }: { text: string; k: number }) {
  return (
    <span className="cf-flap" aria-label={text}>
      {text.split("").map((ch, i) => (
        <i key={`${k}-${i}`} style={{ ["--d" as string]: `${(i * 0.04 + k * 0.08).toFixed(2)}s` }}>
          {ch === " " ? "\u00a0" : ch}
        </i>
      ))}
    </span>
  );
}
export function WorldBoard() {
  const [f, setF] = useState<"all" | "National" | "International">("all");
  const [ref, seen] = useSeen<HTMLDivElement>();
  const list = ROUTES.filter((r) => f === "all" || r.kind === f);
  return (
    <div ref={ref} className={`cf-world${seen ? " is-in" : ""}`}>
      <div className="cf-world__globe">
        <span className="cf-orbit o1" aria-hidden />
        <span className="cf-orbit o3" aria-hidden />
        <Globe caption="Venues are chosen per project, to fit the work" />
      </div>
      <div className="cf-board">
        <header>
          <b>Departures · from India</b>
          <div role="group" aria-label="Filter">
            {(["all", "National", "International"] as const).map((x) => (
              <button
                key={x}
                type="button"
                aria-pressed={f === x}
                className={f === x ? "is-on" : undefined}
                onClick={() => setF(x)}
              >
                {x === "all" ? "All" : x}
              </button>
            ))}
          </div>
        </header>
        <ol key={f}>
          {list.map((r, k) => (
            <li key={r.c} className={r.kind === "National" ? "is-nat" : undefined}>
              <span className="cf-board__code">BLR → {r.c}</span>
              <Flap text={r.to.toUpperCase()} k={k} />
              <span className="cf-board__note">{r.note}</span>
              <span className="cf-board__st">{r.kind}</span>
            </li>
          ))}
        </ol>
        <p className="cf-fine">
          Example destinations. Each venue is chosen with your mentor to match the scope and
          standard of your work.
        </p>
      </div>
    </div>
  );
}

/* ═════════ 5 · Abstract builder: tick the parts, watch the abstract form ═════════ */
const PARTS = [
  {
    k: "Problem",
    s: "Crop stress is usually detected only after yields have already fallen.",
  },
  {
    k: "Method",
    s: "We trained a gradient-boosted model on soil-moisture and weather data from three farms over 14 weeks.",
  },
  {
    k: "Result",
    s: "The model flagged stress seven days earlier than visual inspection, with 0.86 AUC on held-out weeks.",
  },
  {
    k: "Contribution",
    s: "A low-cost early-warning signal that small farms can run from existing sensors.",
  },
  {
    k: "Limitations",
    s: "Results come from one season and one crop; wider validation is the next step.",
  },
];
export function AbstractBuilder() {
  const [on, setOn] = useState<string[]>(["Problem", "Method"]);
  const text = PARTS.filter((p) => on.includes(p.k));
  const words = text.reduce((n, p) => n + p.s.split(/\s+/).length, 0);
  const score = Math.round((on.length / PARTS.length) * 100);
  const verdict =
    on.length === PARTS.length
      ? "Ready for internal review."
      : on.includes("Result")
        ? "Close. Reviewers will ask what is missing."
        : "Not yet an abstract: there is no result.";
  return (
    <div className="cf-abs">
      <div className="cf-abs__ctl">
        <span className="cf-k">Tick what the abstract states</span>
        {PARTS.map((p, i) => {
          const v = on.includes(p.k);
          return (
            <button
              key={p.k}
              type="button"
              role="checkbox"
              aria-checked={v}
              className={v ? "is-on" : undefined}
              style={{ ["--i" as string]: i }}
              onClick={() => setOn((xs) => (v ? xs.filter((x) => x !== p.k) : [...xs, p.k]))}
            >
              <span aria-hidden>{v ? "✓" : pad(i + 1)}</span>
              {p.k}
            </button>
          );
        })}
        <div className="cf-abs__meter">
          <span>Completeness</span>
          <i>
            <em style={{ width: `${score}%` }} />
          </i>
          <b>{score}%</b>
        </div>
      </div>
      <article className="cf-paper" aria-live="polite">
        <small>Abstract · example</small>
        <h3>Early detection of crop stress from low-cost soil sensors</h3>
        <p className="cf-paper__by">A. Learner, B. Mentor · OrbitIQ School</p>
        <p className="cf-paper__body">
          {text.length ? (
            text.map((p) => (
              <span key={p.k} className="cf-paper__s">
                {p.s}{" "}
              </span>
            ))
          ) : (
            <em>Tick a part to start writing.</em>
          )}
        </p>
        <footer>
          <span>{words} words</span>
          <b key={verdict}>{verdict}</b>
        </footer>
      </article>
    </div>
  );
}
