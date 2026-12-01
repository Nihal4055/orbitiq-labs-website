import { useEffect, useRef, useState } from "react";
import { ArrowRight, CalendarClock, Radio } from "lucide-react";
import { EVENT_CATEGORIES, type SchoolEvent } from "../content/events";
import { slotVideo } from "../content/slots";
import { mediaSrc } from "../content/media";
import { formatDate, SLink } from "./primitives";
import { LoopVideo } from "./LoopVideo";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Frontier Forum & events as a horizontal film reel. The section is tall and
 * its stage is CSS-sticky; vertical scroll slides the reel sideways. A copper
 * ribbon draws itself across the reel, threading a node under every event.
 * Every film loops continuously while it is on screen.
 */
export function EventReel({ events, head }: { events: SchoolEvent[]; head: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [dist, setDist] = useState(0);
  const n = events.length;

  useEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr) return;
    let raf = 0;
    let centres: number[] = [];
    const measure = () => {
      const cards = Array.from(tr.querySelectorAll<HTMLElement>(".sc-reel__card"));
      centres = cards.map((c) => c.offsetLeft + c.offsetWidth / 2);
      setDist(centres.length > 1 ? centres[centres.length - 1] - centres[0] : 0);
    };
    const update = () => {
      raf = 0;
      if (!centres.length) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      // interpolate between card centres so the active film always sits mid-screen
      const f = p * (centres.length - 1);
      const i = Math.min(centres.length - 2, Math.floor(f));
      const c =
        centres.length > 1 ? centres[i] + (centres[i + 1] - centres[i]) * (f - i) : centres[0];
      tr.style.transform = `translate3d(${(window.innerWidth / 2 - c).toFixed(1)}px,0,0)`;
      el.style.setProperty("--reel-p", p.toFixed(4));
      setActive(Math.min(n - 1, Math.round(f)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    measure();
    update();
    const ro = new ResizeObserver(onResize);
    ro.observe(tr);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [n]);

  const jump = (i: number) => {
    const el = root.current;
    if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + span * (n > 1 ? i / (n - 1) : 0), behavior: "smooth" });
  };

  return (
    <div
      ref={root}
      className="sc-reel"
      // tall enough that the sideways travel maps 1:1 to vertical scroll
      style={{ height: `calc(100vh + ${dist}px)` }}
    >
      <div className="sc-reel__sticky">
        <div className="sc-container sc-reel__head">
          {head}
          <div className="sc-reel__dots" role="tablist" aria-label="Events">
            {events.map((e, i) => (
              <button
                key={e.slug}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={e.title}
                className={i === active ? "is-on" : undefined}
                onClick={() => jump(i)}
              >
                {pad(i + 1)}
              </button>
            ))}
          </div>
        </div>

        <div className="sc-reel__viewport">
          <div ref={track} className="sc-reel__track">
            <svg
              className="sc-reel__ribbon"
              viewBox="0 0 1000 100"
              preserveAspectRatio="none"
              aria-hidden
            >
              <defs>
                <linearGradient id="sc-reel-grad" x1="0" x2="1">
                  <stop offset="0" stopColor="#c9a35f" />
                  <stop offset="0.5" stopColor="#e8553a" />
                  <stop offset="1" stopColor="#ffb27a" />
                </linearGradient>
              </defs>
              <path
                className="sc-reel__ribbon-bg"
                d="M0 60 C 80 10, 170 95, 250 55 S 420 5, 500 50 S 670 98, 750 52 S 920 8, 1000 45"
                pathLength={1}
              />
              <path
                className="sc-reel__ribbon-fg"
                d="M0 60 C 80 10, 170 95, 250 55 S 420 5, 500 50 S 670 98, 750 52 S 920 8, 1000 45"
                pathLength={1}
              />
            </svg>

            {events.map((e, i) => {
              const v = e.video ? (slotVideo(e.video) ?? slotVideo(`${e.video}mp4`)) : undefined;
              return (
                <article
                  key={e.slug}
                  className={`sc-reel__card${i === active ? " is-on" : ""}`}
                  aria-labelledby={`sc-reel-${e.slug}`}
                >
                  <div className="sc-reel__film">
                    <LoopVideo
                      src={v}
                      poster={mediaSrc(e.image)}
                      label={`Abstract film for ${e.title}`}
                    />
                    <span className="sc-reel__shade" aria-hidden />
                    <span className="sc-reel__grain" aria-hidden />
                  </div>

                  <div className="sc-reel__top">
                    <span className="sc-reel__live">
                      <Radio aria-hidden /> {EVENT_CATEGORIES[e.category]}
                    </span>
                    <span className="sc-reel__num" aria-hidden>
                      {pad(i + 1)}
                      <small>/{pad(n)}</small>
                    </span>
                  </div>

                  <div className="sc-reel__info">
                    {e.kicker ? <span className="sc-reel__kicker">{e.kicker}</span> : null}
                    <h3 id={`sc-reel-${e.slug}`}>{e.title}</h3>
                    <p>{e.summary}</p>
                    <div className="sc-reel__meta">
                      <span>
                        <CalendarClock aria-hidden /> {e.date ? formatDate(e.date) : "From January 2027"}
                      </span>
                      <span>{e.format}</span>
                      <span className="sc-reel__status">Upcoming</span>
                    </div>
                    <SLink href={`/school/events/${e.slug}`} className="sc-btn sc-btn--primary">
                      Event details <ArrowRight aria-hidden />
                    </SLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="sc-container sc-reel__bar" aria-hidden>
          <i />
        </div>
      </div>
    </div>
  );
}
