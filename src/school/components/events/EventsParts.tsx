import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EVENTS, EVENT_CATEGORIES, type EventCategory } from "../../content/events";
import { mediaSrc } from "../../content/media";
import { SLink } from "../primitives";
import { Label, useSeen } from "../about/AboutParts";

/**
 * Frontier Forum & events (/school/events) — dedicated sections. Prefix .ev-.
 * Every event is a proposed format: no dates, no confirmed speakers.
 */
const pad = (n: number) => String(n).padStart(2, "0");
const CATS = Object.keys(EVENT_CATEGORIES) as EventCategory[];
const UPCOMING = EVENTS.filter((e) => !e.past);
const PAST = EVENTS.filter((e) => e.past);
const USED = CATS.filter((c) => EVENTS.some((e) => e.category === c));

function useReady(ms = 80) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return ready;
}

/* ═════════ 1 · Hero: a theatre marquee with chasing bulbs ═════════ */
function Bulbs({ n, side }: { n: number; side: string }) {
  return (
    <span className={`ev-bulbs is-${side}`} aria-hidden>
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ ["--b" as string]: i }} />
      ))}
    </span>
  );
}
export function EventsHero() {
  const ready = useReady();
  const kickers = EVENTS.filter((e) => e.kicker);
  const stats = [
    { v: UPCOMING.length, k: "Upcoming events" },
    { v: CATS.length, k: "Event formats" },
    { v: kickers.length, k: "Frontier Forum themes" },
    { v: PAST.length, k: "Held so far" },
  ];
  return (
    <section className={`ev-hero${ready ? " is-ready" : ""}`} aria-labelledby="ev-hero-h">
      <div className="sc-container ev-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <span aria-current="page">Events</span>
          </nav>
          <Label light>Frontier Forum & events</Label>
          <h1 id="ev-hero-h" className="ev-hero__title">
            <span className="ln">
              <span>Ideas worth</span>
            </span>
            <span className="ln">
              <em>gathering around.</em>
            </span>
          </h1>
          <p className="ev-hero__lead">
            Talks, masterclasses, seminars, workshops and demonstrations for learners, researchers
            and the public.
          </p>
          <div className="ev-hero__btns">
            <SLink href="#frontier-forum" className="sc-btn sc-btn--primary">
              The Frontier Forum <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#upcoming" className="sc-btn sc-btn--ghost">
              The programme <ArrowRight aria-hidden />
            </SLink>
          </div>
          <dl className="ev-hero__stats">
            {stats.map((s) => (
              <div key={s.k}>
                <dd>{pad(s.v)}</dd>
                <dt>{s.k}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="ev-marquee">
          <div className="ev-sign">
            <Bulbs n={14} side="top" />
            <Bulbs n={14} side="bottom" />
            <Bulbs n={5} side="left" />
            <Bulbs n={5} side="right" />
            <span className="ev-sign__small">OrbitIQ School presents</span>
            <b className="ev-sign__big">
              {"FRONTIER".split("").map((ch, i) => (
                <span key={i} style={{ ["--c" as string]: i }}>
                  {ch}
                </span>
              ))}
            </b>
            <em className="ev-sign__forum">Forum</em>
          </div>
          <div className="ev-board">
            <span className="ev-board__k">Themes</span>
            <ul>
              {kickers.map((e, i) => (
                <li key={e.slug} style={{ ["--i" as string]: i }}>
                  <b>{pad(i + 1)}</b>
                  <span>{e.kicker}</span>
                  <small>Date TBA</small>
                </li>
              ))}
            </ul>
          </div>
          <span className="ev-marquee__post is-l" aria-hidden />
          <span className="ev-marquee__post is-r" aria-hidden />
        </div>
      </div>
    </section>
  );
}

/* ═════════ 2 · Programme: perforated tickets, filtered by format ═════════ */
export function TicketProgramme() {
  const [cat, setCat] = useState<EventCategory | "all">("all");
  const [ref, seen] = useSeen<HTMLDivElement>();
  const list = UPCOMING.filter((e) => cat === "all" || e.category === cat);
  const count = (c: EventCategory) => UPCOMING.filter((e) => e.category === c).length;
  return (
    <div ref={ref} className={`ev-prog${seen ? " is-in" : ""}`}>
      <div className="ev-chips" role="group" aria-label="Filter by format">
        <button
          type="button"
          className={cat === "all" ? "is-on" : undefined}
          aria-pressed={cat === "all"}
          onClick={() => setCat("all")}
        >
          All <i>{UPCOMING.length}</i>
        </button>
        {CATS.map((c) => (
          <button
            key={c}
            type="button"
            className={cat === c ? "is-on" : undefined}
            aria-pressed={cat === c}
            disabled={count(c) === 0}
            onClick={() => setCat(c)}
          >
            {EVENT_CATEGORIES[c]} <i>{count(c)}</i>
          </button>
        ))}
      </div>
      <p className="ev-prog__note">
        Every format runs through the cohort season. Enrolled learners get first access to tickets.
      </p>
      <div className="ev-tix" key={cat}>
        {list.map((e, i) => (
          <SLink
            key={e.slug}
            href={`/school/events/${e.slug}`}
            className="ev-tix__t"
            style={{ ["--i" as string]: i }}
          >
            <span className="ev-tix__img">
              <img src={mediaSrc(e.image)} alt="" loading="lazy" />
              <small>{EVENT_CATEGORIES[e.category]}</small>
            </span>
            <span className="ev-tix__main">
              <b>{e.title}</b>
              <span>{e.summary}</span>
              <em>{e.format}</em>
            </span>
            <span className="ev-tix__stub">
              <small>Admit one</small>
              <b>TBA</b>
              <span>Founding-cohort season</span>
              <ArrowUpRight aria-hidden />
            </span>
          </SLink>
        ))}
        {list.length === 0 ? (
          <p className="ev-prog__empty">New events in this format are added each season.</p>
        ) : null}
      </div>
    </div>
  );
}

/* ═════════ 3 · Formats: how the year of events is made up ═════════ */
export function FormatBars() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const max = Math.max(...CATS.map((c) => EVENTS.filter((e) => e.category === c).length), 1);
  return (
    <div ref={ref} className={`ev-bars${seen ? " is-in" : ""}`}>
      {CATS.map((c, i) => {
        const n = EVENTS.filter((e) => e.category === c).length;
        return (
          <div key={c} className={`ev-bar${n ? "" : " is-zero"}`} style={{ ["--i" as string]: i }}>
            <span className="ev-bar__label">{EVENT_CATEGORIES[c]}</span>
            <span className="ev-bar__track">
              <i style={{ width: `${(n / max) * 100}%` }} />
            </span>
            <b>{n || "—"}</b>
          </div>
        );
      })}
      <p className="ev-bars__foot">
        {USED.length} of {CATS.length} formats are on this season’s programme.
      </p>
    </div>
  );
}

/* ═════════ 4 · Run of show: the agendas we already have ═════════ */
export function RunOfShow() {
  const withAgenda = useMemo(() => EVENTS.filter((e) => e.agenda?.length), []);
  const [active, setActive] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const e = withAgenda[active];
  if (!e) return null;
  return (
    <div ref={ref} className={`ev-run${seen ? " is-in" : ""}`}>
      <div className="ev-run__tabs" role="tablist" aria-label="Choose an event">
        {withAgenda.map((x, i) => (
          <button
            key={x.slug}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={i === active ? "is-on" : undefined}
            onClick={() => setActive(i)}
          >
            <small>{EVENT_CATEGORIES[x.category]}</small>
            <b>{x.kicker ?? x.title}</b>
          </button>
        ))}
      </div>
      <div className="ev-run__sheet" role="tabpanel" key={e.slug}>
        <header>
          <span className="ab-label">Run of show</span>
          <h3>{e.title}</h3>
          <p>{e.format}</p>
        </header>
        <ol>
          {e.agenda!.map((a, i) => (
            <li key={a} style={{ ["--i" as string]: i }}>
              <span className="ev-run__n">{pad(i + 1)}</span>
              <b>{a}</b>
              <i aria-hidden />
            </li>
          ))}
        </ol>
        <SLink href={`/school/events/${e.slug}`} className="sc-btn sc-btn--dark sc-btn--sm">
          About this event <ArrowRight aria-hidden />
        </SLink>
      </div>
    </div>
  );
}

/* ═════════ 5 · Archive: an empty film strip, waiting for the first recording ═════════ */
export function FilmArchive() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`ev-film${seen ? " is-in" : ""}`}>
      <div className="ev-film__strip" aria-hidden>
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} className="ev-film__frame" style={{ ["--i" as string]: i }}>
            <small>{pad(i + 1)}</small>
          </span>
        ))}
      </div>
      <div className="ev-film__msg">
        {PAST.length ? (
          <p>{PAST.length} past events.</p>
        ) : (
          <>
            <h3>No events have taken place yet.</h3>
            <p>Recordings and galleries from past events will be archived here.</p>
          </>
        )}
      </div>
    </div>
  );
}
