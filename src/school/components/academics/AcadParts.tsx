import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Division } from "../../content/divisions";
import { formatsFor, programmesByDivision, type Programme } from "../../content/programmes";
import { divisionSlot, programmeSlot } from "../../content/visual";
import { resolveSlot } from "../../content/slots";
import { Price, SLink } from "../primitives";
import { Label, usePassProgress, usePinProgress, useSeen } from "../about/AboutParts";

/**
 * Academics (/school/academics) and division pages — dedicated sections.
 * Pages are wrapped in .sc-noar so only these motions run.
 */
const pad = (n: number) => String(n).padStart(2, "0");
/** "ORBITIQ EXECUTIVE & ENTERPRISE ACADEMY" → "OrbitIQ Executive & Enterprise Academy". */
export const nice = (s: string) =>
  s === s.toUpperCase()
    ? s
        .toLowerCase()
        .replace(/\b([a-z])/g, (m) => m.toUpperCase())
        .replace(/^Orbitiq/, "OrbitIQ")
    : s;
const shortTitle = (t: string) =>
  t.replace(/^(Undergraduate|Graduate|Executive|Professional) Programme in |^Programme in /, "");
export const poster = (d: Division) => resolveSlot(divisionSlot(d));
export const photo = (p: Programme) => resolveSlot(programmeSlot(p));

/* ═════════ Index · Hero: five posters orbiting on a 3D carousel ═════════ */
export function AcadHero({ divisions, programmes }: { divisions: Division[]; programmes: number }) {
  const [ready, setReady] = useState(false);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 60);
    return () => window.clearTimeout(t);
  }, []);
  const n = divisions.length;
  return (
    <section className={`ac-hero${ready ? " is-ready" : ""}`} aria-labelledby="ac-hero-h">
      <svg
        className="ac-hero__ribbon"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="ac-rib" x1="0" x2="1">
            <stop offset="0" stopColor="#c9a35f" />
            <stop offset="0.5" stopColor="#e8553a" />
            <stop offset="1" stopColor="#ffb27a" />
          </linearGradient>
        </defs>
        <path d="M-60 300 C 280 180, 520 520, 820 420 S 1240 120, 1520 260" pathLength={1} />
      </svg>
      <div className="sc-container ac-hero__top">
        <nav aria-label="Breadcrumb" className="ac-crumbs">
          <SLink href="/school">School</SLink>
          <span>/</span>
          <span aria-current="page">Academics</span>
        </nav>
        <Label light>Academics</Label>
        <h1 id="ac-hero-h" className="ac-hero__title">
          <span className="ln">
            <span>
              <b>{pad(n)}</b> divisions.
            </span>
          </span>
          <span className="ln">
            <span>
              <b>{programmes}</b> programmes.
            </span>
          </span>
          <span className="ln">
            <em>One way of learning.</em>
          </span>
        </h1>
      </div>
      <div
        className="ac-ring"
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => setHold(false)}
        style={{ ["--n" as string]: n }}
      >
        <div className={`ac-ring__spin${hold ? " is-held" : ""}`}>
          {divisions.map((d, i) => (
            <SLink
              key={d.slug}
              href={`/school/academics/${d.slug}`}
              className="ac-ring__card"
              style={{ ["--i" as string]: i }}
            >
              <img src={poster(d)} alt="" />
              <span className="ac-ring__cap">
                <b>{d.n}</b> {nice(d.shortName)}
              </span>
            </SLink>
          ))}
        </div>
        <span className="ac-ring__floor" aria-hidden />
      </div>
      <div className="sc-container ac-hero__foot">
        <p>
          Professional programmes in applied intelligence for school learners, pre-university
          students, undergraduates, graduates, researchers and organisations.
        </p>
        <div className="ac-hero__btns">
          <SLink href="#finder" className="sc-btn sc-btn--primary">
            Find your programme <ArrowRight aria-hidden />
          </SLink>
          <SLink href="#catalogue" className="sc-btn sc-btn--ghost">
            Browse the catalogue <ArrowRight aria-hidden />
          </SLink>
        </div>
      </div>
    </section>
  );
}

/* ═════════ Index · Stage ladder: a pinned journey up through the divisions ═════════ */
export function StageLadder({
  divisions,
  progs,
}: {
  divisions: Division[];
  progs: (d: Division) => Programme[];
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const p = usePinProgress(wrap);
  const n = divisions.length;
  const f = p * (n - 1);
  const active = Math.min(n - 1, Math.round(f));
  return (
    <div ref={wrap} className="ac-ladder" style={{ height: `${n * 85}vh` }}>
      <div className="ac-ladder__sticky">
        <div className="sc-container ac-ladder__grid">
          <aside className="ac-ladder__rail">
            <Label>The academic structure</Label>
            <h2 className="ab-h2">
              Choose by stage, <em>then by discipline.</em>
            </h2>
            <ol className="ac-ladder__steps" style={{ ["--p" as string]: p.toFixed(3) }}>
              {divisions.map((d, i) => (
                <li
                  key={d.slug}
                  className={i === active ? "is-on" : i < active ? "is-past" : undefined}
                >
                  <i aria-hidden />
                  <span>
                    <b>{d.n}</b> {nice(d.shortName)}
                    <small>{d.audience}</small>
                  </span>
                </li>
              ))}
            </ol>
          </aside>
          <div className="ac-ladder__deck">
            {divisions.map((d, i) => {
              const off = i - f; // <0 passed, 0 active, >0 upcoming
              const list = progs(d);
              return (
                <article
                  key={d.slug}
                  className={`ac-dcard${i === active ? " is-on" : ""}`}
                  style={{
                    transform:
                      off >= 0
                        ? `translate3d(0, ${Math.min(off, 1.2) * 110}%, 0) rotate(${Math.min(off, 1) * 4}deg)`
                        : `translate3d(0, ${off * 6}%, 0) scale(${1 + off * 0.06})`,
                    opacity: off < -1.5 ? 0 : 1,
                    zIndex: 10 + i,
                    filter: off < 0 ? `brightness(${1 + Math.max(off, -1) * 0.35})` : undefined,
                  }}
                >
                  <div className="ac-dcard__poster">
                    <img src={poster(d)} alt="" loading="lazy" />
                  </div>
                  <div className="ac-dcard__body">
                    <span className="ac-dcard__n">{d.n}</span>
                    <span className="ac-dcard__aud">{d.audience}</span>
                    <h3>{nice(d.name)}</h3>
                    <p>{d.purpose}</p>
                    <ul>
                      {list.slice(0, 5).map((pr) => (
                        <li key={pr.slug}>{shortTitle(pr.title)}</li>
                      ))}
                    </ul>
                    <div className="ac-dcard__foot">
                      <span>{list.length} programmes</span>
                      <SLink
                        href={`/school/academics/${d.slug}`}
                        className="sc-btn sc-btn--dark sc-btn--sm"
                      >
                        Explore division <ArrowRight aria-hidden />
                      </SLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═════════ Index · Programme wall: all programmes, filter by division ═════════ */
export function ProgrammeWall({
  divisions,
  programmes,
}: {
  divisions: Division[];
  programmes: Programme[];
}) {
  const [div, setDiv] = useState<string>("all");
  const [ref, seen] = useSeen<HTMLDivElement>();
  const shown = div === "all" ? programmes : programmes.filter((p) => p.division === div);
  return (
    <div ref={ref} className={`ac-wall${seen ? " is-in" : ""}`}>
      <div className="ac-wall__filters" role="group" aria-label="Filter by division">
        <button type="button" aria-pressed={div === "all"} onClick={() => setDiv("all")}>
          All <sup>{programmes.length}</sup>
        </button>
        {divisions.map((d) => (
          <button
            key={d.slug}
            type="button"
            aria-pressed={div === d.slug}
            onClick={() => setDiv(d.slug)}
          >
            {nice(d.shortName)} <sup>{programmes.filter((p) => p.division === d.slug).length}</sup>
          </button>
        ))}
      </div>
      <div className="ac-wall__grid" key={div}>
        {shown.map((p, i) => {
          const d = divisions.find((x) => x.slug === p.division)!;
          return (
            <SLink
              key={p.slug}
              href={`/school/programmes/${p.slug}`}
              className={`ac-ptile${i % 5 === 0 ? " is-tall" : ""}`}
              style={{ ["--i" as string]: i }}
            >
              <img src={photo(p)} alt="" loading="lazy" />
              <span className="ac-ptile__shade" aria-hidden />
              <span className="ac-ptile__div">
                {d.n} · {nice(d.shortName)}
              </span>
              <span className="ac-ptile__body">
                <b>{p.title}</b>
                <small>{p.short}</small>
                <em>
                  {formatsFor(p)
                    .map((x) => x.duration)
                    .join(" or ")}{" "}
                  · from ₹2,850
                </em>
              </span>
              <ArrowUpRight className="ac-ptile__go" aria-hidden />
            </SLink>
          );
        })}
      </div>
    </div>
  );
}

/* ═════════ Index · Format ruler: every format drawn to scale on a 12-month rule ═════════ */
const months = (s: string): [number, number] | null => {
  const m = s.match(/(\d+)(?:\s*[–-]\s*(\d+))?\s*(weeks?|months?)/i);
  if (!m) return null;
  const a = +m[1];
  const b = m[2] ? +m[2] : a;
  const k = /week/i.test(m[3]) ? 12 / 52 : 1;
  return [a * k, b * k];
};
export function FormatRuler({ divisions }: { divisions: Division[] }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const MAX = 12;
  const rows = divisions.flatMap((d) => d.formats.map((f) => ({ d, f, m: months(f.duration) })));
  return (
    <div ref={ref} className={`ac-ruler${seen ? " is-in" : ""}`}>
      <div className="ac-ruler__scale" aria-hidden>
        {[0, 2, 4, 6, 8, 10, 12].map((t) => (
          <span key={t} style={{ left: `${(t / MAX) * 100}%` }}>
            {t}
            {t === 12 ? " mo" : ""}
          </span>
        ))}
      </div>
      <ol>
        {rows.map(({ d, f, m }, i) => (
          <li key={f.id} style={{ ["--i" as string]: i }}>
            <div className="ac-ruler__label">
              <small>{nice(d.shortName)}</small>
              <b>{f.name}</b>
            </div>
            <div className="ac-ruler__track">
              {m ? (
                <>
                  <span className="ac-ruler__bar" style={{ width: `${(m[0] / MAX) * 100}%` }} />
                  {m[1] > m[0] ? (
                    <span
                      className="ac-ruler__range"
                      style={{
                        left: `${(m[0] / MAX) * 100}%`,
                        width: `${((m[1] - m[0]) / MAX) * 100}%`,
                      }}
                    />
                  ) : null}
                  <span
                    className={`ac-ruler__dur${m[1] / MAX > 0.8 ? " is-end" : ""}`}
                    style={m[1] / MAX > 0.8 ? undefined : { left: `${(m[1] / MAX) * 100}%` }}
                  >
                    {f.duration}
                  </span>
                </>
              ) : (
                <>
                  <span className="ac-ruler__bar is-open" style={{ width: "100%" }} />
                  <span className="ac-ruler__dur is-in">{f.duration}</span>
                </>
              )}
            </div>
            <p className="ac-ruler__desc">
              {f.description} <Price fee={f.fee} founding={f.founding} />
            </p>
          </li>
        ))}
      </ol>
      <p className="ac-ruler__note">
        Every programme runs in a 4-month and a 12-month format, each with a live industry-partner
        project. These are professional educational programmes, not degrees.
      </p>
    </div>
  );
}

/* ═════════ Index · Eligibility: entry tickets ═════════ */
export function EntryTickets({ divisions }: { divisions: Division[] }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`ac-tickets${seen ? " is-in" : ""}`}>
      {divisions.map((d, i) => (
        <article key={d.slug} className="ac-ticket" style={{ ["--i" as string]: i }}>
          <div className="ac-ticket__stub">
            <span>Admit</span>
            <b>{d.n}</b>
          </div>
          <div className="ac-ticket__main">
            <small>{d.audience}</small>
            <h3>{nice(d.shortName)}</h3>
            <p>{d.eligibility}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ═════════ Index · Assessment: a deck of cards that piles up as you scroll ═════════ */
export function AssessDeck({ items }: { items: { t: string; b: string }[] }) {
  return (
    <ol className="ac-deck">
      {items.map((x, i) => (
        <li
          key={x.t}
          style={{
            top: `calc(var(--sc-header-h, 134px) + 2rem + ${i * 26}px)`,
            ["--i" as string]: i,
          }}
        >
          <span className="ac-deck__n">{pad(i + 1)}</span>
          <div>
            <h3>{x.t}</h3>
            <p>{x.b}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ═════════ Index · Calendar: a tear-off page flipping to the first cohort date ═════════ */
export function TearCalendar() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`ac-cal${seen ? " is-in" : ""}`} aria-hidden>
      <span className="ac-cal__rings">
        <i />
        <i />
        <i />
      </span>
      <div className="ac-cal__page is-back">        <small>First cohort</small>
        <b>1 Jan</b>
      </div>
      <div className="ac-cal__page is-flip">        <small>Starts</small>
        <b>2027</b>
      </div>
    </div>
  );
}

/* ═════════ Division · Hero ═════════ */
export function DivisionHero({
  d,
  count,
  programmes,
  all,
}: {
  d: Division;
  count: number;
  programmes: Programme[];
  all: Division[];
}) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 60);
    return () => window.clearTimeout(t);
  }, [d.slug]);
  const words = nice(d.name)
    .replace(/^OrbitIQ /, "")
    .split(" ");
  return (
    <section className={`dv-hero${ready ? " is-ready" : ""}`} key={d.slug}>
      <span className="dv-hero__num" aria-hidden>
        {d.n}
      </span>
      <svg
        className="dv-hero__ribbon"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path d="M-60 820 C 300 700, 560 860, 840 640 S 1200 260, 1520 300" pathLength={1} />
      </svg>
      <div className="sc-container dv-hero__grid">
        <div className="dv-hero__copy">
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <SLink href="/school/academics">Academics</SLink>
            <span>/</span>
            <span aria-current="page">{nice(d.shortName)}</span>
          </nav>
          <Label light>Division {d.n}</Label>
          <h1 className="dv-hero__title">
            <small>OrbitIQ</small>
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className="w" style={{ ["--i" as string]: i }}>
                  {i === words.length - 1 ? <em>{w}</em> : w}
                </span>{" "}
              </Fragment>
            ))}
          </h1>
          <p className="dv-hero__aud">{d.audience}</p>
          <p className="dv-hero__lead">{d.purpose}</p>
          <div className="dv-hero__btns">
            <SLink href="#programmes" className="sc-btn sc-btn--primary">
              {count} programmes <ArrowRight aria-hidden />
            </SLink>
            <SLink href="/school/admissions#enquire" className="sc-btn sc-btn--ghost">
              Apply now <ArrowRight aria-hidden />
            </SLink>
          </div>
        </div>
        <div className="dv-hero__stack">
          {programmes.slice(0, 2).map((p, i) => (
            <figure key={p.slug} className={`dv-hero__ph p${i}`}>
              <img src={photo(p)} alt="" />
            </figure>
          ))}
          <figure className="dv-hero__poster">
            <img src={poster(d)} alt={`${nice(d.name)}: ${d.audience}`} />
          </figure>
        </div>
      </div>
      <nav className="dv-switch" aria-label="Divisions">
        <div className="sc-container">
          {all.map((x) => (
            <SLink
              key={x.slug}
              href={`/school/academics/${x.slug}`}
              className={x.slug === d.slug ? "is-on" : undefined}
            >
              <b>{x.n}</b> {nice(x.shortName)}
            </SLink>
          ))}
        </div>
      </nav>
    </section>
  );
}

/* ═════════ Division · "Who it is for": the intro inks itself in ═════════ */
export function InkIntro({ text, detail }: { text: string; detail: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const p = usePassProgress(ref);
  const words = text.split(" ");
  const lit = Math.round(Math.min(1, Math.max(0, (p - 0.2) / 0.38)) * words.length);
  return (
    <div ref={ref} className="dv-ink">
      <p className="dv-ink__detail">{detail}</p>
      <p className="dv-ink__text">
        {words.map((w, i) => (
          <span key={i} className={i < lit ? "is-lit" : undefined}>
            {w}{" "}
          </span>
        ))}
      </p>
    </div>
  );
}

/* ═════════ Division · Facts: three cards that pop ═════════ */
export function FactCards({ items }: { items: { k: string; v: string }[] }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`dv-facts${seen ? " is-in" : ""}`}>
      {items.map((x, i) => (
        <div key={x.k} className="dv-fact" style={{ ["--i" as string]: i }}>
          <span>{pad(i + 1)}</span>
          <b>{x.k}</b>
          <p>{x.v}</p>
        </div>
      ))}
    </div>
  );
}

/* ═════════ Division · Formats as gauges drawn against 12 months ═════════ */
export function FormatGauges({ formats }: { formats: Division["formats"] }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`dv-gauges${seen ? " is-in" : ""}`}>
      {formats.map((f, i) => {
        const m = months(f.duration);
        const frac = m ? Math.min(1, m[1] / 12) : 1;
        return (
          <article key={f.id} className="dv-gauge" style={{ ["--i" as string]: i }}>
            <svg viewBox="0 0 120 120" aria-hidden>
              <circle className="t" cx="60" cy="60" r="50" />
              <circle
                className={`v${m ? "" : " is-open"}`}
                cx="60"
                cy="60"
                r="50"
                pathLength={1}
                style={{ ["--f" as string]: frac }}
              />
            </svg>
            <div className="dv-gauge__in">
              <b>{f.duration.replace(/\s*(weeks?|months?)$/i, "")}</b>
              <small>{(f.duration.match(/(weeks?|months?)$/i) ?? [""])[0] || "bespoke"}</small>
            </div>
            <h3>{f.name}</h3>
            <p>{f.description}</p>
            <Price fee={f.fee} founding={f.founding} />
          </article>
        );
      })}
    </div>
  );
}

/* ═════════ Division · Applied learning & mentorship: two photo-backed panels ═════════ */
export function PracticePanels({ items }: { items: { k: string; text: string; image: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const p = usePassProgress(ref);
  const t = (p - 0.5) * 2;
  return (
    <div ref={ref} className="dv-practice">
      {items.map((x, i) => (
        <article key={x.k} className="dv-practice__card">
          <img
            src={x.image}
            alt=""
            loading="lazy"
            style={{
              transform: `translate3d(0, ${(t * (i ? -40 : 40)).toFixed(1)}px, 0) scale(1.15)`,
            }}
          />
          <span className="dv-practice__veil" aria-hidden />
          <div>
            <span>{x.k}</span>
            <p>{x.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ═════════ Division · Assessment: tilted cards popping in a row ═════════ */
export function AssessPop({ items }: { items: { method: string; body: string }[] }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`dv-assess${seen ? " is-in" : ""}`}>
      {items.map((a, i) => (
        <article key={a.method} style={{ ["--i" as string]: i }}>
          <span>{pad(i + 1)}</span>
          <h3>{a.method}</h3>
          <p>{a.body}</p>
        </article>
      ))}
    </div>
  );
}

/* ═════════ Division · Next division teaser ═════════ */
export function NextDivision({ d }: { d: Division }) {
  return (
    <SLink href={`/school/academics/${d.slug}`} className="dv-next">
      <img src={photo(programmesByDivision(d.slug)[0])} alt="" loading="lazy" />
      <span className="dv-next__veil" aria-hidden />
      <span className="dv-next__text">
        <small>Next division · {d.n}</small>
        <b>{nice(d.name)}</b>
        <em>{d.audience}</em>
      </span>
      <span className="dv-next__go" aria-hidden>
        <ArrowRight />
      </span>
    </SLink>
  );
}

/* small wrapper used by both pages */
export function Head({
  label,
  title,
  aside,
  light,
}: {
  label: string;
  title: ReactNode;
  aside?: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="ab-head">
      <div>
        <Label light={light}>{label}</Label>
        <h2 className={`ab-h2${light ? " is-light" : ""}`}>{title}</h2>
      </div>
      {typeof aside === "string" ? (
        <p className={light ? "is-light" : undefined}>{aside}</p>
      ) : (
        aside
      )}
    </div>
  );
}
