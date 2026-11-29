import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  EXPERTISE_AREAS,
  FACULTY_CATEGORIES,
  PROFILES,
  type FacultyCategory,
  type Profile,
} from "../../content/faculty";
import { BOOKS, PAPERS, SYSTEM_SPECS, THEMES, type PaperTheme } from "../../content/researchRecord";
import { slotImage } from "../../content/slots";
import { SLink } from "../primitives";
import { Label, usePinProgress, useSeen } from "../about/AboutParts";

/**
 * Faculty & mentors (/school/faculty) — dedicated sections. Prefix .fa-.
 * Every count is computed from content/faculty.ts and content/researchRecord.ts.
 */
const pad = (n: number) => String(n).padStart(2, "0");
const CUTOUT: Record<string, string> = {
  founder: "/school/faculty/founder.webp",
  shamantha: "/school/faculty/shamantha.webp",
  karthik: "/school/faculty/karthik.webp",
  rithvik: "/school/faculty/rithvik.webp",
  shrinidhi: "/school/faculty/shrinidhi.webp",
};
const PANEL = ["#e8553a", "#c9a35f", "#2a2b33", "#b5452e", "#e9d8bd", "#6e2a1f", "#d9733b"];
const LOGO: Record<string, { src: string; invert?: boolean }> = {
  founder: { src: "/school/images/logo-nav.png" },
  karthik: { src: "/school/logos/wipfli.png", invert: true },
};

const PEOPLE = PROFILES.filter((p) => p.status === "verified" && p.name);
const PENDING = PROFILES.filter((p) => !(p.status === "verified" && p.name));
const cut = (p: Profile) => slotImage(`faculty-${p.id}`) ?? CUTOUT[p.id];
const org = (p: Profile) => p.organisation ?? (p.id === "founder" ? "OrbitIQ Labs" : undefined);
const ORGS = Array.from(new Set(PEOPLE.map(org).filter(Boolean)));
const cat = (id: FacultyCategory) => FACULTY_CATEGORIES.find((c) => c.id === id)!;
/** Papers in the record authored by school faculty (Dr Shamantha Rai). */
const FAC_PAPERS = PAPERS.filter((p) => !p.orbitiq).sort((a, b) => b.year - a.year);
const LAB_PAPERS = PAPERS.filter((p) => p.orbitiq);

function useReady(ms = 80) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return ready;
}

/* ═════════ 1 · Hero: where the teachers come from, wired to your cohort ═════════ */
const WEEK = [
  { d: "Mon", t: "19:00", k: "Live lecture", w: "Research scientist", o: "OrbitIQ Labs", c: "a" },
  {
    d: "Tue",
    t: "18:30",
    k: "Methods seminar",
    w: "Academic faculty",
    o: "Sahyadri College",
    c: "b",
  },
  {
    d: "Wed",
    t: "19:00",
    k: "Code & data review",
    w: "Data engineer",
    o: "Novigo Solutions",
    c: "c",
  },
  { d: "Thu", t: "20:00", k: "Security lab", w: "SOC analyst", o: "Wipfli", c: "a" },
  {
    d: "Fri",
    t: "18:00",
    k: "Deploy clinic",
    w: "DevOps engineer",
    o: "Creyente Infotech",
    c: "b",
  },
  {
    d: "Sat",
    t: "11:00",
    k: "Partner critique",
    w: "Industry mentor",
    o: "Partner business",
    c: "d",
  },
];
function WeekBoard() {
  const [live, setLive] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setLive((x) => (x + 1) % WEEK.length), 2200);
    return () => window.clearInterval(t);
  }, []);
  return (
    <div className="fa-week" aria-label="A typical teaching week">
      <header>
        <span>
          <b>Your week</b> · who teaches what
        </span>
        <span className="fa-week__k">A typical cohort week</span>
      </header>
      <ol>
        {WEEK.map((r, i) => (
          <li
            key={r.d}
            className={`c-${r.c}${i === live ? " is-live" : ""}`}
            style={{ ["--i" as string]: i }}
          >
            <span className="fa-week__day">
              <b>{r.d}</b>
              <small>{r.t}</small>
            </span>
            <span className="fa-week__what">
              <b>{r.k}</b>
              <small>
                {r.w} · {r.o}
              </small>
            </span>
            <span className="fa-week__st">
              {i === live ? "● Live" : i < live ? "Done" : "Next"}
            </span>
          </li>
        ))}
      </ol>
      <footer>
        <span>Taught by practitioners</span>
        <b>
          0 <em>slides-only sessions</em>
        </b>
      </footer>
    </div>
  );
}
export function FacultyHero() {
  const ready = useReady();
  const stats = [
    { v: PEOPLE.length, k: "Faculty & mentors" },
    { v: ORGS.length, k: "Organisations they work in" },
    { v: FACULTY_CATEGORIES.length, k: "Kinds of teaching role" },
    { v: EXPERTISE_AREAS.length, k: "Areas of expertise" },
  ];
  return (
    <section className={`fa-hero${ready ? " is-ready" : ""}`} aria-labelledby="fa-hero-h">
      <div className="sc-container fa-hero__grid">
        <div className="fa-hero__copy">
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <span aria-current="page">Faculty & mentors</span>
          </nav>
          <Label light>Faculty & mentors</Label>
          <h1 id="fa-hero-h" className="fa-hero__title">
            <span className="ln">
              <span>Taught by people</span>
            </span>
            <span className="ln">
              <em>who practise.</em>
            </span>
          </h1>
          <p className="fa-hero__lead">
            Scientists, academic leaders and engineers from industry who teach from their own work
            and mentor every live partner project.
          </p>
          <div className="fa-hero__btns">
            <SLink href="#faculty" className="sc-btn sc-btn--primary">
              Meet the faculty <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#become-mentor" className="sc-btn sc-btn--ghost">
              Become a mentor <ArrowRight aria-hidden />
            </SLink>
          </div>
          <dl className="fa-hero__stats">
            {stats.map((s) => (
              <div key={s.k}>
                <dd>{pad(s.v)}</dd>
                <dt>{s.k}</dt>
              </div>
            ))}
          </dl>
        </div>
        <WeekBoard />
      </div>
    </section>
  );
}

/* ═════════ 2 · The stage: brochure line-up, pick a person to open their dossier ═════════ */
export function FacultyStage() {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [ref, seen] = useSeen<HTMLDivElement>();
  useEffect(() => {
    if (!seen || held) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % PEOPLE.length), 6000);
    return () => window.clearInterval(t);
  }, [seen, held]);
  const p = PEOPLE[active];
  const c = cat(p.category);
  const logo = LOGO[p.id];
  const pick = (i: number) => {
    setHeld(true);
    setActive(i);
  };
  return (
    <div ref={ref} className={`fa-stage${seen ? " is-in" : ""}`}>
      <div className="fa-stage__row" role="tablist" aria-label="Choose a faculty member">
        {PEOPLE.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls="fa-dossier"
            className={`fa-fig${i === active ? " is-on" : ""}${x.id === "founder" ? " is-lead" : ""}`}
            style={{
              ["--panel" as string]: PANEL[i % PANEL.length],
              ["--ph" as string]: `${[64, 76, 68, 80, 72][i % 5]}%`,
              ["--i" as string]: i,
            }}
            onClick={() => pick(i)}
          >
            <span className="fa-fig__panel" aria-hidden />
            <img src={cut(x)} alt="" loading="lazy" />
            <span className="fa-fig__name">
              <b>{x.name}</b>
              <small>{cat(x.category).label}</small>
            </span>
          </button>
        ))}
      </div>

      <article id="fa-dossier" className="fa-dossier" role="tabpanel" key={p.id}>
        <div className="fa-dossier__id">
          <header>
            <span className="fa-dossier__n">
              {pad(active + 1)}
              <small>/ {pad(PEOPLE.length)}</small>
            </span>
            <span className="fa-dossier__cat">{c.label}</span>
          </header>
          <h3>{p.name}</h3>
          <p className="fa-dossier__role">{p.designation}</p>
          {p.specialisation ? <p className="fa-dossier__spec">{p.specialisation}</p> : null}
          <div className="fa-dossier__pager" aria-hidden>
            {PEOPLE.map((x, i) => (
              <i key={x.id} className={i === active ? "is-on" : undefined} />
            ))}
          </div>
        </div>
        <div className="fa-dossier__body">
          <dl className="fa-dossier__facts">
            <div>
              <dt>Role at the school</dt>
              <dd>{c.description}</dd>
            </div>
            {org(p) ? (
              <div>
                <dt>Works at</dt>
                <dd className="fa-dossier__org">
                  {logo ? (
                    <span className={`fa-chip${logo.invert ? " is-invert" : ""}`}>
                      <img src={logo.src} alt={org(p)} />
                    </span>
                  ) : (
                    org(p)
                  )}
                </dd>
              </div>
            ) : null}
            {p.background ? (
              <div>
                <dt>Background</dt>
                <dd>{p.background}</dd>
              </div>
            ) : null}
          </dl>
          {p.interests?.length ? (
            <ul className="fa-dossier__tags">
              {p.interests.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          ) : null}
          {p.id === "founder" ? <FounderRecord /> : null}
          {p.id === "shamantha" ? <PaperSpark /> : null}
          {p.links?.length ? (
            <div className="fa-dossier__links">
              {p.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="sc-btn sc-btn--dark sc-btn--sm"
                >
                  {l.label} <ArrowUpRight aria-hidden />
                </a>
              ))}
            </div>
          ) : null}
        </div>
        <span
          className="fa-dossier__timer"
          aria-hidden
          style={{ animationPlayState: held || !seen ? "paused" : "running" }}
        />
      </article>
    </div>
  );
}

function FounderRecord() {
  return (
    <div className="fa-rec">
      <span className="fa-rec__k">On the record</span>
      <SLink href="/school/research#books" className="fa-rec__books" aria-label="Books">
        {BOOKS.map((b, i) => (
          <img key={b.title} src={b.cover} alt="" style={{ ["--i" as string]: i }} />
        ))}
        <span>
          <b>{BOOKS.length}</b> books
        </span>
      </SLink>
      <SLink href="/school/research#orbitiq" className="fa-rec__sys" aria-label="Research systems">
        {SYSTEM_SPECS.map((s) => (
          <img key={s.name} src={s.logo} alt="" />
        ))}
        <span>
          <b>{SYSTEM_SPECS.length}</b> research systems
        </span>
      </SLink>
    </div>
  );
}

const FY = Array.from(new Set(FAC_PAPERS.map((p) => p.year))).sort();
function PaperSpark() {
  const max = Math.max(...FY.map((y) => FAC_PAPERS.filter((p) => p.year === y).length));
  return (
    <div className="fa-rec">
      <span className="fa-rec__k">On the record</span>
      <SLink href="/school/research#record" className="fa-spark">
        <span className="fa-spark__big">
          <b>{FAC_PAPERS.length}</b> papers, {FY[0]}–{FY[FY.length - 1]}
        </span>
        <span className="fa-spark__bars" aria-hidden>
          {FY.map((y) => {
            const n = FAC_PAPERS.filter((p) => p.year === y).length;
            return (
              <span key={y} style={{ ["--h" as string]: `${Math.round((n / max) * 100)}%` }}>
                <i />
                <small>{y}</small>
              </span>
            );
          })}
        </span>
      </SLink>
    </div>
  );
}

/* ═════════ 3 · Appointments board: every seat, filled or still open ═════════ */
export function AppointmentBoard() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const ANCHOR: Partial<Record<FacultyCategory, string>> = {
    "technical-mentor": "mentors",
    industry: "industry",
    visiting: "visiting",
    advisor: "advisory",
  };
  const total = PEOPLE.length + PENDING.length;
  let seat = 0;
  return (
    <div ref={ref} className={`fa-board${seen ? " is-in" : ""}`}>
      <div className="fa-board__sum">
        <div className="fa-board__bar" aria-hidden>
          <span style={{ flexGrow: PEOPLE.length }} />
          <span style={{ flexGrow: PENDING.length }} />
        </div>
        <p>
          <b>{PEOPLE.length}</b> faculty & mentors · <b>{PENDING.length}</b> open seats · {total}{" "}
          seats listed
        </p>
        <p className="fa-board__note">
          Named profiles are confirmed faculty and mentors. Open seats show only the field we are
          recruiting for: no names, credentials or affiliations appear until an appointment is
          verified.
        </p>
      </div>
      <ol className="fa-board__rows">
        {FACULTY_CATEGORIES.map((c, ci) => {
          const conf = PEOPLE.filter((p) => p.category === c.id);
          const open = PENDING.filter((p) => p.category === c.id);
          return (
            <li key={c.id} id={ANCHOR[c.id]} className="fa-row">
              <span className="fa-row__n">{pad(ci + 1)}</span>
              <div className="fa-row__t">
                <b>{c.label}</b>
                <span>{c.description}</span>
              </div>
              <div className="fa-row__seats">
                {conf.map((p) => (
                  <span
                    key={p.id}
                    className="fa-seat is-real"
                    style={{ ["--s" as string]: seat++ }}
                    title={p.name}
                  >
                    <img src={cut(p)} alt="" loading="lazy" />
                    <small>{p.name}</small>
                  </span>
                ))}
                {open.map((p) => (
                  <span key={p.id} className="fa-seat" style={{ ["--s" as string]: seat++ }}>
                    <i aria-hidden>+</i>
                    <small>{p.specialisation}</small>
                  </span>
                ))}
              </div>
              <span className="fa-row__count">
                {conf.length}/{conf.length + open.length}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ═════════ 4 · Expertise: pinned vertical → horizontal reel ═════════ */
const AREA_IMG = [
  "programme-up-applied-artificial-intelligence",
  "theme-software",
  "theme-life-sciences",
  "programme-research-ai-for-scientific-research",
  "programme-prof-data-analytics-decision-intelligence",
  "theme-ai-engineering",
  "",
  "theme-mathematics",
  "research_methodology",
  "programme-exec-ai-leadership-digital-transformation",
];
/** Drawn topographic map, used where no photograph fits (geospatial science). */
function Contours() {
  const rings = [1, 0.82, 0.66, 0.52, 0.38, 0.25, 0.13];
  // round every coordinate so server and client markup always match
  const r = (s: string) => s.replace(/-?\d+\.\d+/g, (m) => String(Math.round(+m)));
  return (
    <svg className="fa-topo" viewBox="0 0 400 300" aria-hidden>
      <defs>
        <pattern id="fa-topo-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,.07)" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill="#10131b" />
      <rect width="400" height="300" fill="url(#fa-topo-grid)" />
      {rings.map((k, i) => (
        <g key={k}>
          <path
            d={r(
              `M${150 - 120 * k} 150 C ${150 - 110 * k} ${150 - 95 * k}, ${150 + 60 * k} ${150 - 120 * k}, ${150 + 130 * k} ${150 - 50 * k} S ${150 + 90 * k} ${150 + 115 * k}, ${150 - 20 * k} ${150 + 100 * k} S ${150 - 125 * k} ${150 + 40 * k}, ${150 - 120 * k} 150Z`,
            )}
            className={i % 3 === 0 ? "is-major" : undefined}
          />
          <path
            d={r(
              `M${310 - 70 * k} 230 C ${310 - 60 * k} ${230 - 60 * k}, ${310 + 50 * k} ${230 - 70 * k}, ${310 + 75 * k} ${230 - 10 * k} S ${310 + 20 * k} ${230 + 70 * k}, ${310 - 70 * k} 230Z`,
            )}
          />
        </g>
      ))}
      <circle cx="150" cy="150" r="7" className="fa-topo__pin" />
      <circle cx="150" cy="150" r="18" className="fa-topo__ping" />
    </svg>
  );
}

export function ExpertiseReel() {
  const wrap = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const p = usePinProgress(wrap);
  const [shift, setShift] = useState(0);
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const mq = window.matchMedia("(min-width: 901px)");
    const measure = () => {
      setPinned(mq.matches);
      setShift(Math.max(0, t.scrollWidth - t.clientWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const n = EXPERTISE_AREAS.length;
  const at = Math.min(n - 1, Math.floor(p * n));
  return (
    <section
      ref={wrap}
      className="fa-reel"
      id="expertise"
      style={{ ["--n" as string]: n }}
      aria-labelledby="fa-reel-h"
    >
      <div className="fa-reel__stick">
        <div className="sc-container fa-reel__head">
          <div>
            <Label light>Areas of expertise</Label>
            <h2 id="fa-reel-h" className="ab-h2 is-light">
              The expertise <em>we are bringing together.</em>
            </h2>
          </div>
          <div className="fa-reel__meter" aria-hidden>
            <b>{pad(at + 1)}</b>
            <span>/ {pad(n)}</span>
            <i style={{ transform: `scaleX(${pinned ? p : 1})` }} />
          </div>
        </div>
        <div
          ref={track}
          className="fa-reel__track"
          style={pinned ? { transform: `translate3d(${-Math.round(p * shift)}px,0,0)` } : undefined}
        >
          <svg className="fa-reel__ribbon" viewBox="0 0 2000 200" preserveAspectRatio="none">
            <path
              d="M0 120 C 200 20, 380 200, 600 110 S 1000 10, 1200 120 S 1650 200, 2000 70"
              pathLength={1}
              style={{ strokeDashoffset: pinned ? 1 - p : 0 }}
            />
          </svg>
          {EXPERTISE_AREAS.map((a, i) => {
            // expertise1.jpg … expertise10.jpg in the slots folder; theme images until then
            const src = slotImage(`expertise${i + 1}`) ?? slotImage(AREA_IMG[i]);
            return (
              <article
                key={a}
                className={`fa-area${i === at && pinned ? " is-on" : ""}`}
                style={{ ["--i" as string]: i }}
              >
                <span className="fa-area__n">{pad(i + 1)}</span>
                <figure>{src ? <img src={src} alt="" loading="lazy" /> : <Contours />}</figure>
                <h3>{a}</h3>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ═════════ 5 · Faculty research: Dr Rai's papers by year + the lab's record ═════════ */
export function FacultyResearch() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const themes = useMemo(() => {
    const m = new Map<PaperTheme, number>();
    FAC_PAPERS.forEach((p) => m.set(p.theme, (m.get(p.theme) ?? 0) + 1));
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, []);
  const max = Math.max(...FY.map((y) => FAC_PAPERS.filter((p) => p.year === y).length));
  return (
    <div ref={ref} className={`fa-res${seen ? " is-in" : ""}`}>
      <div className="fa-res__chart">
        <div className="fa-res__big">
          <b>{FAC_PAPERS.length}</b>
          <span>
            papers by Dr Shamantha Rai in the research record, {FY[0]}–{FY[FY.length - 1]}
          </span>
        </div>
        <div className="fa-res__cols" role="img" aria-label="Papers per year, by theme">
          {FY.map((y, yi) => {
            const rows = FAC_PAPERS.filter((p) => p.year === y);
            return (
              <div key={y} className="fa-res__col" style={{ ["--y" as string]: yi }}>
                <span className="fa-res__stack" style={{ height: `${(rows.length / max) * 100}%` }}>
                  {themes.map(([t]) => {
                    const k = rows.filter((r) => r.theme === t).length;
                    return k ? (
                      <i key={t} style={{ flexGrow: k, background: THEMES[t].color }} />
                    ) : null;
                  })}
                </span>
                <b>{rows.length}</b>
                <small>{y}</small>
              </div>
            );
          })}
        </div>
        <ul className="fa-res__legend">
          {themes.map(([t, k]) => (
            <li key={t}>
              <i style={{ background: THEMES[t].color }} />
              {THEMES[t].label} <b>{k}</b>
            </li>
          ))}
        </ul>
      </div>
      <div className="fa-res__list">
        <span className="ab-label is-light">Most recent</span>
        <ol>
          {FAC_PAPERS.slice(0, 6).map((p, i) => (
            <li key={p.title} style={{ ["--i" as string]: i }}>
              <a href={p.href} target="_blank" rel="noreferrer">
                <small>
                  {p.year} · {p.venue}
                </small>
                <b>{p.title}</b>
                <ArrowUpRight aria-hidden />
              </a>
            </li>
          ))}
        </ol>
        <div className="fa-res__lab">
          <p>
            Research led by OrbitIQ Labs: <b>{LAB_PAPERS.length}</b> papers, <b>{BOOKS.length}</b>{" "}
            books by the founder and <b>{SYSTEM_SPECS.length}</b> research systems.
          </p>
          <SLink href="/school/research#record" className="sc-btn sc-btn--primary sc-btn--sm">
            The full record <ArrowRight aria-hidden />
          </SLink>
        </div>
      </div>
    </div>
  );
}

/* ═════════ 6 · Ways to contribute: tickets that point at the open seats ═════════ */
export function ContributeTickets() {
  const [ref, seen] = useSeen<HTMLUListElement>();
  const ways: { t: string; cats: FacultyCategory[] }[] = [
    { t: "Teach", cats: ["academic", "industry"] },
    { t: "Mentor projects", cats: ["technical-mentor"] },
    { t: "Supervise research", cats: ["supervisor", "research-scientist"] },
    { t: "Deliver masterclasses", cats: ["visiting"] },
  ];
  return (
    <ul ref={ref} className={`fa-tix${seen ? " is-in" : ""}`}>
      {ways.map((w, i) => {
        const open = PENDING.filter((p) => w.cats.includes(p.category)).length;
        return (
          <li key={w.t} className="fa-tix__t" style={{ ["--i" as string]: i }}>
            <span className="fa-tix__n">{pad(i + 1)}</span>
            <b>{w.t}</b>
            <span className="fa-tix__as">{w.cats.map((c) => cat(c).label).join(" · ")}</span>
            <span className="fa-tix__open">
              {open} open {open === 1 ? "seat" : "seats"}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
