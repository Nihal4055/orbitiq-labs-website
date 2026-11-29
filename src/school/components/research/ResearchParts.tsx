import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import {
  BOOKS,
  BOOK_AUTHOR,
  FEATURED_PAPERS,
  PAPERS,
  SYSTEM_SPECS,
  THEMES,
  type PaperTheme,
} from "../../content/researchRecord";
import { SystemArt } from "../SystemArt";
import { SLink } from "../primitives";
import { Label, useSeen } from "../about/AboutParts";

/**
 * Research & innovation (/school/research) — dedicated sections. Prefix .rs-.
 * Every count shown is computed from content/researchRecord.ts.
 */
const pad = (n: number) => String(n).padStart(2, "0");
const YEARS = Array.from(new Set(PAPERS.map((p) => p.year))).sort();
const Y0 = YEARS[0];
const Y1 = YEARS[YEARS.length - 1];

/** Counts up to `to` once `run` is true. */
function useCount(to: number, run: boolean, ms = 1400) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(to);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      setV(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, run, ms]);
  return v;
}
function Count({
  to,
  run,
  decimals = 0,
  prefix = "",
  suffix = "",
}: {
  to: number;
  run: boolean;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}) {
  const v = useCount(to, run);
  return (
    <>
      {prefix}
      {v.toFixed(decimals)}
      {suffix}
    </>
  );
}

/* ═════════ Hero: the book covers fanned beside live counters ═════════ */
export function ResearchHero() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 80);
    return () => window.clearTimeout(t);
  }, []);
  const stats = [
    { v: PAPERS.length + BOOKS.length, k: "Publications in the record" },
    { v: PAPERS.length, k: "Research papers" },
    { v: BOOKS.length, k: "Books" },
    { v: SYSTEM_SPECS.length, k: "Research systems" },
  ];
  return (
    <section className={`rs-hero${ready ? " is-ready" : ""}`} aria-labelledby="rs-hero-h">
      <div className="sc-container rs-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <span aria-current="page">Research & innovation</span>
          </nav>
          <Label light>Research & innovation</Label>
          <h1 id="rs-hero-h" className="rs-hero__title">
            <span className="ln">
              <span>Where learning</span>
            </span>
            <span className="ln">
              <span>meets the practice</span>
            </span>
            <span className="ln">
              <em>of discovery.</em>
            </span>
          </h1>
          <p className="rs-hero__lead">
            The school is connected to an organisation building infrastructure for autonomous
            science, and to a research record of books, papers and systems spanning {Y0}–{Y1}.
            Research literacy, method and evidence run through everything we teach.
          </p>
          <div className="rs-hero__btns">
            <SLink href="#books" className="sc-btn sc-btn--primary">
              The books <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#record" className="sc-btn sc-btn--ghost">
              Explore the record <ArrowRight aria-hidden />
            </SLink>
          </div>
        </div>
        <div className="rs-hero__side">
          <div className="rs-hero__covers" aria-hidden>
            {BOOKS.map((b, i) => (
              <img key={b.title} src={b.cover} alt="" style={{ ["--i" as string]: i }} />
            ))}
          </div>
          <dl className="rs-hero__stats">
            {stats.map((s) => (
              <div key={s.k}>
                <dt>{s.k}</dt>
                <dd>
                  <Count to={s.v} run={ready} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ═════════ Books: pull a book off the shelf and its cover swings open ═════════ */
export function BookShelf() {
  const [active, setActive] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const b = BOOKS[active];
  return (
    <div ref={ref} className={`rs-shelf${seen ? " is-in" : ""}`}>
      <div className="rs-shelf__stage">
        <div className="rs-open" key={b.title}>
          <div className="rs-open__page">
            <span className="rs-open__n">{b.n}</span>
            <small>{BOOK_AUTHOR}</small>
            <h3>{b.title}</h3>
            <p className="rs-open__sub">{b.subtitle}</p>
            <p>{b.desc}</p>
            <ul>
              {b.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <a
              href={b.href}
              target="_blank"
              rel="noreferrer"
              className="sc-btn sc-btn--dark sc-btn--sm"
            >
              Read on Amazon <ArrowUpRight aria-hidden />
            </a>
          </div>
          <div className="rs-open__cover">
            <img src={b.cover} alt={`${b.title} cover`} />
            <span className="rs-open__spine" aria-hidden />
          </div>
        </div>
      </div>
      <div className="rs-shelf__row" role="group" aria-label="Choose a book">
        {BOOKS.map((x, i) => (
          <button
            key={x.title}
            type="button"
            className={`rs-spine${i === active ? " is-on" : ""}`}
            style={{ ["--tone" as string]: x.tone, ["--i" as string]: i }}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            aria-pressed={i === active}
          >
            <img src={x.cover} alt="" />
            <span>
              <b>{x.n}</b> {x.title}
            </span>
          </button>
        ))}
        <span className="rs-shelf__plank" aria-hidden />
      </div>
    </div>
  );
}

/* ═════════ Record: year bars stacked by theme + a theme donut ═════════ */
export function RecordCharts() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const themes = Object.keys(THEMES) as PaperTheme[];
  const byYear = YEARS.map((y) => ({
    y,
    parts: themes.map((t) => PAPERS.filter((p) => p.year === y && p.theme === t).length),
  }));
  const maxY = Math.max(...byYear.map((r) => r.parts.reduce((a, b) => a + b, 0)));
  const totals = themes.map((t) => PAPERS.filter((p) => p.theme === t).length);
  const sum = totals.reduce((a, b) => a + b, 0);
  const [hot, setHot] = useState<PaperTheme | null>(null);
  let acc = 0;
  const R = 70;
  const C = 2 * Math.PI * R;
  return (
    <div ref={ref} className={`rs-charts${seen ? " is-in" : ""}`}>
      <figure className="rs-bars">
        <figcaption>
          <b>Papers per year</b>
          <span>
            {Y0}–{Y1} · stacked by theme
          </span>
        </figcaption>
        <div className="rs-bars__plot">
          {byYear.map((r, i) => {
            const tot = r.parts.reduce((a, b) => a + b, 0);
            return (
              <div key={r.y} className="rs-bars__col" style={{ ["--i" as string]: i }}>
                <span className="rs-bars__n">{tot}</span>
                <div
                  className="rs-bars__stack"
                  style={{ height: `calc(var(--plot-h) * ${(tot / maxY).toFixed(3)})` }}
                >
                  {r.parts.map((n, k) =>
                    n ? (
                      <i
                        key={k}
                        title={`${THEMES[themes[k]].label}: ${n}`}
                        className={hot && hot !== themes[k] ? "is-dim" : undefined}
                        style={{ flexGrow: n, background: THEMES[themes[k]].color }}
                      />
                    ) : null,
                  )}
                </div>
                <span className="rs-bars__y">{r.y}</span>
              </div>
            );
          })}
        </div>
      </figure>
      <figure className="rs-donut">
        <figcaption>
          <b>By theme</b>
          <span>{sum} papers</span>
        </figcaption>
        <div className="rs-donut__wrap">
          <svg viewBox="0 0 200 200" aria-hidden>
            <circle cx="100" cy="100" r={R} className="track" />
            {totals.map((n, k) => {
              const len = (n / sum) * C;
              const el = (
                <circle
                  key={k}
                  cx="100"
                  cy="100"
                  r={R}
                  className={`seg${hot === themes[k] ? " is-hot" : ""}`}
                  stroke={THEMES[themes[k]].color}
                  strokeDasharray={`${seen ? Math.max(0, len - 2) : 0} ${C}`}
                  strokeDashoffset={-acc}
                  style={{ transitionDelay: `${k * 120}ms` }}
                  onMouseEnter={() => setHot(themes[k])}
                  onMouseLeave={() => setHot(null)}
                />
              );
              acc += len;
              return el;
            })}
          </svg>
          <div className="rs-donut__mid">
            <b>{hot ? totals[themes.indexOf(hot)] : sum}</b>
            <small>{hot ? THEMES[hot].label : "papers"}</small>
          </div>
        </div>
        <ul className="rs-legend">
          {themes.map((t, k) => (
            <li
              key={t}
              onMouseEnter={() => setHot(t)}
              onMouseLeave={() => setHot(null)}
              className={hot === t ? "is-hot" : undefined}
            >
              <i style={{ background: THEMES[t].color }} />
              <span>{THEMES[t].label}</span>
              <b>{totals[k]}</b>
            </li>
          ))}
        </ul>
      </figure>
    </div>
  );
}

/* ═════════ Record: searchable, filterable explorer ═════════ */
export function PaperExplorer() {
  const [q, setQ] = useState("");
  const [theme, setTheme] = useState<PaperTheme | "all">("all");
  const [year, setYear] = useState<number | "all">("all");
  const [all, setAll] = useState(false);
  const list = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    return PAPERS.filter(
      (p) =>
        (theme === "all" || p.theme === theme) &&
        (year === "all" || p.year === year) &&
        terms.every((t) => `${p.title} ${p.venue}`.toLowerCase().includes(t)),
    ).sort((a, b) => b.year - a.year);
  }, [q, theme, year]);
  const shown = all ? list : list.slice(0, 8);
  return (
    <div className="rs-explore">
      <div className="rs-explore__bar">
        <label className="rs-search">
          <Search aria-hidden />
          <input
            type="search"
            placeholder="Search titles and venues: “graph”, “health”, “WSN”…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search the publication record"
          />
          {q ? (
            <button type="button" onClick={() => setQ("")} aria-label="Clear search">
              <X />
            </button>
          ) : null}
        </label>
        <div className="rs-filter" role="group" aria-label="Filter by theme">
          <button type="button" aria-pressed={theme === "all"} onClick={() => setTheme("all")}>
            All themes
          </button>
          {(Object.keys(THEMES) as PaperTheme[]).map((t) => (
            <button key={t} type="button" aria-pressed={theme === t} onClick={() => setTheme(t)}>
              <i style={{ background: THEMES[t].color }} />
              {THEMES[t].label}
            </button>
          ))}
        </div>
        <div className="rs-years" role="group" aria-label="Filter by year">
          <button type="button" aria-pressed={year === "all"} onClick={() => setYear("all")}>
            All
          </button>
          {YEARS.map((y) => (
            <button key={y} type="button" aria-pressed={year === y} onClick={() => setYear(y)}>
              {y}
            </button>
          ))}
        </div>
      </div>
      <p className="rs-explore__count" aria-live="polite">
        <b>{list.length}</b> of {PAPERS.length} papers
      </p>
      <ol className="rs-rows">
        {shown.map((p, i) => (
          <li key={p.title} style={{ ["--i" as string]: i }}>
            <a href={p.href} target="_blank" rel="noreferrer">
              <span className="rs-rows__y">{p.year}</span>
              <span className="rs-rows__t">
                <b>{p.title}</b>
                <small>
                  <i style={{ background: THEMES[p.theme].color }} />
                  {THEMES[p.theme].label} · {p.venue} · {p.authors}
                </small>
              </span>
              <ArrowUpRight aria-hidden />
            </a>
          </li>
        ))}
      </ol>
      {list.length > 8 ? (
        <button
          type="button"
          className="sc-btn sc-btn--dark sc-btn--sm"
          onClick={() => setAll((v) => !v)}
        >
          {all ? "Show fewer" : `Show all ${list.length}`}
        </button>
      ) : null}
      {list.length === 0 ? (
        <p className="rs-explore__none">No papers match. Try another word.</p>
      ) : null}
    </div>
  );
}

/* ═════════ Featured papers: preprint first pages that lift off the desk ═════════ */
export function PaperSheets() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`rs-sheets${seen ? " is-in" : ""}`}>
      {FEATURED_PAPERS.map((p, i) => (
        <a
          key={p.ref}
          href={p.href}
          target="_blank"
          rel="noreferrer"
          className="rs-sheet"
          style={{ ["--i" as string]: i }}
        >
          <span className="rs-sheet__head">
            <b>{p.ref}</b>
            <span>{p.venue}</span>
          </span>
          <h3>{p.title}</h3>
          <span className="rs-sheet__auth">OrbitIQ Labs Research</span>
          <span className="rs-sheet__abs">
            <b>Abstract</b>
            {p.desc}
          </span>
          <span className="rs-sheet__lines" aria-hidden>
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="rs-sheet__tags">
            {p.tags.map((t) => (
              <em key={t}>{t}</em>
            ))}
          </span>
          <span className="rs-sheet__go">
            Read the paper <ArrowUpRight aria-hidden />
          </span>
        </a>
      ))}
    </div>
  );
}

/* ═════════ Systems: a spec dashboard with counters ═════════ */
export function SystemDash() {
  const [active, setActive] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const s = SYSTEM_SPECS[active];
  return (
    <div ref={ref} className="rs-dash">
      <div className="rs-dash__tabs" role="tablist" aria-label="Research systems">
        {SYSTEM_SPECS.map((x, i) => (
          <button
            key={x.name}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={i === active ? "is-on" : undefined}
            onClick={() => setActive(i)}
          >
            <b>{pad(i + 1)}</b> {x.name}
            <small>{x.status}</small>
          </button>
        ))}
      </div>
      <div className="rs-dash__panel" key={s.name} role="tabpanel">
        <SystemArt name={s.name} align="right" className="rs-dash__art" />
        <span className="rs-dash__veil" aria-hidden />
        <div className="rs-dash__body">
          <h3 className="rs-dash__name">{s.name}</h3>
          <p className="rs-dash__tag">{s.tagline}</p>
          <dl className="rs-dash__metrics">
            {s.metrics.map((m) => (
              <div key={m.label}>
                <dd>
                  <Count
                    to={m.value}
                    run={seen}
                    decimals={Number.isInteger(m.value) ? 0 : String(m.value).split(".")[1].length}
                    prefix={m.prefix ?? ""}
                    suffix={m.suffix ?? ""}
                  />
                </dd>
                <dt>{m.label}</dt>
              </div>
            ))}
          </dl>
          <ul className="rs-dash__caps">
            {s.capabilities.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <div className="rs-dash__foot">
            <span>{s.status} · figures as published on orbitiqlabs.space</span>
            <SLink href={s.href} className="sc-btn sc-btn--light sc-btn--sm">
              Explore {s.name} <ArrowUpRight aria-hidden />
            </SLink>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═════════ Areas: each area with the work in the record that sits inside it ═════════ */
const AREA_MATCH: Record<string, (p: (typeof PAPERS)[number]) => boolean> = {
  "scientific-computing": (p) => p.theme === "wsn" || /tensor|geometr|computational/i.test(p.title),
  "ai-discovery": (p) => p.theme === "ai" || p.theme === "drug",
  interdisciplinary: (p) => ["health", "agri", "access", "fin"].includes(p.theme),
  methodology: (p) => /statistical|analysis|model|review|evaluation|feature/i.test(p.title),
};
export function AreaMatrix({
  areas,
}: {
  areas: { id: string; title: string; body: string; tags: string[]; image: string }[];
}) {
  const [open, setOpen] = useState(areas[0]?.id);
  return (
    <div className="rs-areas">
      {areas.map((a, i) => {
        const rel = PAPERS.filter(AREA_MATCH[a.id] ?? (() => false));
        const on = open === a.id;
        return (
          <article
            key={a.id}
            id={a.id}
            className={`rs-area${on ? " is-open" : ""}`}
            onMouseEnter={() => setOpen(a.id)}
          >
            <button
              type="button"
              className="rs-area__head"
              onClick={() => setOpen(a.id)}
              aria-expanded={on}
            >
              <span className="rs-area__n">{pad(i + 1)}</span>
              <span className="rs-area__t">{a.title}</span>
              <span className="rs-area__c">
                <b>{rel.length}</b> related papers
              </span>
            </button>
            <div className="rs-area__body">
              <img src={a.image} alt="" loading="lazy" />
              <div>
                <p>{a.body}</p>
                <ul className="rs-area__tags">
                  {a.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <ol className="rs-area__papers">
                  {rel.slice(0, 3).map((p) => (
                    <li key={p.title}>
                      <a href={p.href} target="_blank" rel="noreferrer">
                        <span>{p.year}</span> {p.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
