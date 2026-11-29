import { useEffect, useRef, useState } from "react";
import { ArrowRight, Mic, Hand, Heart, Sparkles } from "lucide-react";
import { SLink } from "../primitives";
import { img, Label, usePassProgress, usePinProgress, useSeen } from "../about/AboutParts";

/**
 * Student life (/school/student-life) — dedicated sections. Prefix .sl-.
 * The page is wrapped in .sc-noar so only these motions run.
 */
const pad = (n: number) => String(n).padStart(2, "0");

/* ═════════ Hero: a live cohort grid whose tiles reshuffle like a call ═════════ */
const FACES = [
  "strip-community-3",
  "strip-community-2",
  "learn",
  "build",
  "apply",
  "strip-community-6",
  "story-home-1",
  "strip-community-5",
  "closing",
];
const TAGS = [
  "Biology",
  "Commerce",
  "Engineering",
  "Design",
  "Physics",
  "Psychology",
  "Geography",
  "Computing",
  "Pharmacy",
];
export function LifeHero() {
  const [ready, setReady] = useState(false);
  const [order, setOrder] = useState(FACES.map((_, i) => i));
  const [speaker, setSpeaker] = useState(4);
  const [pops, setPops] = useState<{ id: number; x: number; k: number }[]>([]);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 60);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => clearTimeout(t);
    let n = 0;
    const iv = window.setInterval(() => {
      n++;
      // swap two tiles, move the speaker, float a reaction
      setOrder((o) => {
        const a = (n * 5) % o.length;
        const b = (n * 2 + 3) % o.length;
        const c = o.slice();
        [c[a], c[b]] = [c[b], c[a]];
        return c;
      });
      setSpeaker((s) => (s + 4) % FACES.length);
      setPops((p) => [...p.slice(-5), { id: n, x: 10 + ((n * 37) % 80), k: n % 3 }]);
    }, 2200);
    return () => {
      clearTimeout(t);
      clearInterval(iv);
    };
  }, []);
  return (
    <section className={`sl-hero${ready ? " is-ready" : ""}`} aria-labelledby="sl-hero-h">
      <div className="sc-container sl-hero__grid">
        <div className="sl-hero__copy">
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <span aria-current="page">Student life</span>
          </nav>
          <Label light>Student life</Label>
          <h1 id="sl-hero-h" className="sl-hero__title">
            <span className="ln">
              <span>A campus made</span>
            </span>
            <span className="ln">
              <span>of people,</span>
            </span>
            <span className="ln">
              <em>not buildings.</em>
            </span>
          </h1>
          <p className="sl-hero__lead">
            An online-first community where learners build together, present to one another and find
            people who share their questions, whatever they studied and wherever they log in from.
          </p>
          <div className="sl-hero__btns">
            <SLink href="#week" className="sc-btn sc-btn--primary">
              See a week in the cohort <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#societies" className="sc-btn sc-btn--ghost">
              Meet the societies <ArrowRight aria-hidden />
            </SLink>
          </div>
        </div>
        <div className="sl-call" aria-hidden>
          <div className="sl-call__bar">
            <i />
            <i />
            <i />
            <span>
              <b /> Cohort call · {FACES.length} online
            </span>
          </div>
          <div className="sl-call__grid">
            {FACES.map((f, i) => {
              const slot = order.indexOf(i);
              return (
                <figure
                  key={f}
                  className={`sl-call__tile${i === speaker ? " is-speaking" : ""}`}
                  style={{
                    top: `${Math.floor(slot / 3) * 33.333}%`,
                    left: `${(slot % 3) * 33.333}%`,
                    ["--i" as string]: i,
                  }}
                >
                  <img src={img(f)} alt="" />
                  <figcaption>
                    <Mic /> {TAGS[i]}
                  </figcaption>
                  {i === (speaker + 3) % FACES.length ? (
                    <span className="sl-call__hand">
                      <Hand />
                    </span>
                  ) : null}
                </figure>
              );
            })}
          </div>
          <div className="sl-call__pops">
            {pops.map((p) => (
              <span key={p.id} style={{ left: `${p.x}%` }} className={`k${p.k}`}>
                {p.k === 0 ? <Heart /> : p.k === 1 ? <Sparkles /> : "✦"}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═════════ A week in the cohort: a playhead sweeps a live timetable ═════════ */
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
type Slot = { d: number; row: number; span?: number; k: string; title: string; body: string };
export function WeekBoard({ items }: { items: { time: string; title: string; body: string }[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const p = usePinProgress(wrap);
  const byTitle = (t: string) => items.find((x) => x.title === t) ?? items[0];
  const live = byTitle("Live session");
  const lab = byTitle("Applied laboratory");
  const study = byTitle("Study group");
  const soc = byTitle("Society meet-up");
  const show = byTitle("Showcase");
  const slots: Slot[] = [
    { d: 0, row: 0, k: live.time, title: live.title, body: live.body },
    { d: 2, row: 0, k: live.time, title: live.title, body: live.body },
    { d: 4, row: 0, k: live.time, title: live.title, body: live.body },
    { d: 1, row: 1, k: lab.time, title: lab.title, body: lab.body },
    { d: 3, row: 1, k: lab.time, title: lab.title, body: lab.body },
    { d: 0, row: 2, k: study.time, title: study.title, body: study.body },
    { d: 3, row: 2, k: study.time, title: study.title, body: study.body },
    { d: 2, row: 2, k: soc.time, title: soc.title, body: soc.body },
    { d: 5, row: 0, span: 2, k: show.time, title: show.title, body: show.body },
  ];
  const head = Math.min(6.999, p * 7);
  const day = Math.floor(head);
  const current = slots.filter((s) => s.d <= head && s.d + (s.span ?? 1) > head);
  const focus = current[0] ?? slots.filter((s) => s.d <= head).slice(-1)[0] ?? slots[0];
  return (
    <div ref={wrap} className="sl-week" style={{ height: "280vh" }} id="week">
      <div className="sl-week__sticky">
        <div className="sc-container sl-week__grid">
          <div className="sl-week__side">
            <Label>A week in the cohort</Label>
            <h2 className="ab-h2">
              Learning has <em>a rhythm.</em>
            </h2>
            <div className="sl-week__now" key={`${focus.title}-${day}`}>
              <span>
                {DAYS[day]} · {focus.k}
              </span>
              <b>{focus.title}</b>
              <p>{focus.body}</p>
            </div>
            <p className="sl-week__note">A typical week. Schedules vary by programme.</p>
          </div>
          <div className="sl-board">
            <div className="sl-board__days">
              {DAYS.map((d, i) => (
                <span key={d} className={i === day ? "is-on" : i < day ? "is-past" : undefined}>
                  {d}
                </span>
              ))}
            </div>
            <div className="sl-board__rows">
              {["Morning", "Afternoon", "Evening"].map((r, ri) => (
                <span key={r} className="sl-board__row" style={{ gridRow: ri + 1 }}>
                  {r}
                </span>
              ))}
              {slots.map((s, i) => {
                const lit = s.d <= head;
                const on = current.includes(s);
                return (
                  <div
                    key={i}
                    className={`sl-slot r${s.row}${lit ? " is-lit" : ""}${on ? " is-on" : ""}`}
                    style={{
                      gridColumn: `${s.d + 2} / span ${s.span ?? 1}`,
                      gridRow: s.span ? "1 / span 3" : s.row + 1,
                    }}
                  >
                    <b>{s.title}</b>
                    <small>{s.k}</small>
                  </div>
                );
              })}
              <span
                className="sl-board__head"
                style={{
                  left: `calc(var(--lab-w) + (100% - var(--lab-w)) * ${(head / 7).toFixed(4)})`,
                }}
                aria-hidden
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═════════ Societies: embroidered patches on a jacket of dark denim ═════════ */
const SOC_ICON: Record<string, string> = {
  "ai-data":
    "M12 3v3m0 12v3M3 12h3m12 0h3M6 6l2 2m8 8 2 2M6 18l2-2m8-8 2-2M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0",
  software: "M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16",
  robotics: "M7 8h10v9H7zM12 4v4M9 12h.01M15 12h.01M5 11v4M19 11v4M10 15h4",
  "life-sciences": "M8 3c0 6 8 6 8 12s-8 6-8 6M16 3c0 6-8 6-8 12M9 7h6M9 17h6",
  earth:
    "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3.5 9h17M3.5 15h17M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  "research-comms": "M4 5h16v11H8l-4 4zM8 9h8M8 12h5",
};
const SOC_IMG: Record<string, string> = {
  "ai-data": "society1",
  software: "society2",
  robotics: "society3",
  "life-sciences": "society4",
  earth: "society5",
  "research-comms": "society6",
};
export function SocietyPatches({
  items,
}: {
  items: { id: string; name: string; short: string; body: string; activities: string[] }[];
}) {
  const [active, setActive] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const s = items[active];
  return (
    <div ref={ref} className={`sl-soc${seen ? " is-in" : ""}`}>
      <div className="sl-soc__jacket">
        {items.map((x, i) => (
          <button
            key={x.id}
            type="button"
            className={`sl-patch p${i}${i === active ? " is-on" : ""}`}
            style={{ ["--i" as string]: i }}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            aria-pressed={i === active}
            aria-label={x.name}
          >
            <svg viewBox="0 0 200 200" aria-hidden>
              <defs>
                <path
                  id={`sl-arc-${x.id}`}
                  d="M100 100 m-72 0 a72 72 0 1 1 144 0 a72 72 0 1 1 -144 0"
                />
              </defs>
              <circle className="rim" cx="100" cy="100" r="96" />
              <circle className="stitch" cx="100" cy="100" r="88" />
              <circle className="face" cx="100" cy="100" r="80" />
              <text className="ring">
                <textPath
                  href={`#sl-arc-${x.id}`}
                  startOffset="0"
                  textLength={440}
                  lengthAdjust="spacingAndGlyphs"
                >
                  {`${x.short.toUpperCase()} · SOCIETY ${pad(i + 1)} · `}
                </textPath>
              </text>
              <g transform="translate(64 64) scale(3)">
                <path className="icon" d={SOC_ICON[x.id] ?? SOC_ICON.software} />
              </g>
            </svg>
          </button>
        ))}
      </div>
      <article className="sl-soc__card" key={s.id} aria-live="polite">
        <div className="sl-soc__img">
          <img src={img(SOC_IMG[s.id] ?? "learn")} alt="" />
          <span>{pad(active + 1)}</span>
        </div>
        <div className="sl-soc__body">
          <small>Technical society</small>
          <h3>{s.name}</h3>
          <p>{s.body}</p>
          <ul>
            {s.activities.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}

/* ═════════ Events: a drum of event formats that turns with the scroll ═════════ */
export function EventDrum({ items }: { items: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const p = usePassProgress(ref);
  const n = items.length;
  // float index of the item sitting in the lens
  const f = Math.min(n - 1, Math.max(0, ((p - 0.2) / 0.55) * (n - 1)));
  const front = Math.round(f);
  return (
    <div ref={ref} className="sl-drum" aria-label={items.join(", ")}>
      <div className="sl-drum__cyl" aria-hidden>
        {items.map((e, i) => {
          const d = i - f;
          return (
            <span
              key={e}
              className={i === front ? "is-on" : undefined}
              style={{
                transform: `translateY(${(d * 76).toFixed(1)}px) rotateX(${(-d * 24).toFixed(1)}deg) scale(${(1 - Math.min(Math.abs(d), 3) * 0.12).toFixed(3)})`,
                opacity: Math.max(0, 1 - Math.abs(d) * 0.32),
              }}
            >
              {i % 2 ? <em>{e}</em> : e}
            </span>
          );
        })}
      </div>
      <span className="sl-drum__lens" aria-hidden />
    </div>
  );
}

/* ═════════ Collaboration: disciplines fly together into one team ═════════ */
export function TeamForm({ items }: { items: { title: string; body: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const p = usePassProgress(ref);
  const t = Math.min(1, Math.max(0, (p - 0.15) / 0.35));
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (t < 1) return;
    const iv = window.setInterval(() => setActive((a) => (a + 1) % items.length), 3000);
    return () => window.clearInterval(iv);
  }, [t, items.length]);
  const people = [
    { k: "Biologist", im: "biologist", from: [-60, -40], to: [-22, -18] },
    { k: "Engineer", im: "engineer", from: [60, -45], to: [22, -18] },
    { k: "Designer", im: "designer", from: [-65, 45], to: [-22, 20] },
    { k: "Analyst", im: "analyst", from: [65, 40], to: [22, 20] },
  ];
  const lerp = (a: number, b: number) => a + (b - a) * t;
  return (
    <div ref={ref} className="sl-team">
      <div className="sl-team__stage" aria-hidden>
        <svg viewBox="-50 -50 100 100">
          {t > 0.9
            ? [
                [0, 1],
                [1, 3],
                [3, 2],
                [2, 0],
                [0, 3],
                [1, 2],
              ].map(([a, b], i) => (
                <line
                  key={i}
                  x1={people[a].to[0]}
                  y1={people[a].to[1]}
                  x2={people[b].to[0]}
                  y2={people[b].to[1]}
                  style={{ animationDelay: `${i * 80}ms` }}
                />
              ))
            : null}
        </svg>
        {people.map((m) => (
          <figure
            key={m.k}
            className="sl-team__p"
            style={{
              left: `${50 + lerp(m.from[0], m.to[0])}%`,
              top: `${50 + lerp(m.from[1], m.to[1])}%`,
              opacity: 0.3 + t * 0.7,
            }}
          >
            <img src={img(m.im)} alt="" />
            <figcaption>{m.k}</figcaption>
          </figure>
        ))}
        <span className="sl-team__core" style={{ transform: `translate(-50%, -50%) scale(${t})` }}>
          One team
        </span>
      </div>
      <ol className="sl-team__list">
        {items.map((c, i) => (
          <li key={c.title} className={i === active ? "is-on" : undefined}>
            <button type="button" onClick={() => setActive(i)} aria-pressed={i === active}>
              <span>{pad(i + 1)}</span>
              <b>{c.title}</b>
            </button>
            <p>{c.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ═════════ Publications & recognition: a noticeboard that pins itself up ═════════ */
export function Noticeboard({
  notes,
  ribbons,
}: {
  notes: { title: string; body: string }[];
  ribbons: { title: string; body: string }[];
}) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`sl-cork${seen ? " is-in" : ""}`}>
      <div className="sl-cork__col">
        <span className="sl-cork__head">Student publications</span>
        {notes.map((n, i) => (
          <article key={n.title} className="sl-note" style={{ ["--i" as string]: i }}>
            <i className="pin" aria-hidden />
            <h3>{n.title}</h3>
            <p>{n.body}</p>
          </article>
        ))}
        <SLink
          href="/school/publications/student-edition"
          className="sc-btn sc-btn--dark sc-btn--sm"
        >
          Student Edition <ArrowRight aria-hidden />
        </SLink>
      </div>
      <div className="sl-cork__col">
        <span className="sl-cork__head">Student recognition</span>
        <div className="sl-ribbons">
          {ribbons.map((r, i) => (
            <article key={r.title} className="sl-ribbon" style={{ ["--i" as string]: i + 3 }}>
              <span className="sl-ribbon__medal" aria-hidden>
                <b>{pad(i + 1)}</b>
                <i />
                <i />
              </span>
              <div>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═════════ Moments: three columns of photos drifting at different speeds ═════════ */
export function PhotoRiver({ photos }: { photos: string[] }) {
  const cols = [0, 1, 2].map((c) => photos.filter((_, i) => i % 3 === c));
  return (
    <div className="sl-river" aria-hidden>
      {cols.map((col, c) => (
        <div key={c} className={`sl-river__col c${c}`}>
          <div className="sl-river__track">
            {[...col, ...col].map((ph, i) => (
              <figure
                key={`${ph}-${i}`}
                style={{ ["--r" as string]: `${((i * 7 + c * 3) % 9) - 4}deg` }}
              >
                <img src={img(ph)} alt="" loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
