import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { DIVISIONS } from "../content/divisions";
import { ADMISSION_LABEL, formatsFor, STAGES, type Programme } from "../content/programmes";
import { programmeSlot } from "../content/visual";
import { SLink, Slot } from "./primitives";

const DWELL = 2000;
const pad = (n: number) => String(n).padStart(2, "0");
const division = (p: Programme) => DIVISIONS.find((d) => d.slug === p.division)!;

/**
 * Featured programmes — an editorial index (left) driving a large poster stage
 * (right). Auto-advances every 2s while on screen; click or focus selects a programme.
 */
export function ProgrammeShowcase({ items }: { items: Programme[] }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = playing && visible;
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % items.length), DWELL);
    return () => window.clearTimeout(t);
  }, [running, active, items.length]);

  const p = items[active];
  const d = division(p);
  const href = `/school/programmes/${p.slug}`;

  return (
    <div
      ref={root}
      className={`sc-fp${running ? " is-running" : ""}`}
      style={{ ["--fp-dwell" as string]: `${DWELL}ms`, ["--accent" as string]: d.accent }}
    >
      <ol className="sc-fp__list" aria-label="Featured programmes">
        {items.map((it, i) => {
          const dv = division(it);
          const on = i === active;
          return (
            <li key={it.slug} className={on ? "is-on" : undefined}>
              <button
                type="button"
                className="sc-fp__row"
                aria-pressed={on}
                aria-controls="sc-fp-stage"
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                style={{ ["--accent" as string]: dv.accent }}
              >
                <span className="sc-fp__n">{pad(i + 1)}</span>
                <span className="sc-fp__rowtext">
                  <span className="sc-fp__div">{dv.shortName}</span>
                  <span className="sc-fp__title">{it.title}</span>
                </span>
                <ArrowUpRight className="sc-fp__arrow" aria-hidden />
                {on ? <span key={active} className="sc-fp__bar" aria-hidden /> : null}
              </button>
            </li>
          );
        })}
      </ol>

      <div className="sc-fp__stage" id="sc-fp-stage" aria-live="polite">
        <div className="sc-fp__frame">
          {items.map((it, i) => (
            <Slot
              key={it.slug}
              def={programmeSlot(it)}
              alt=""
              className={`sc-fp__img${i === active ? " is-on" : ""}`}
            />
          ))}
          <span className="sc-fp__shade" aria-hidden />

          <div className="sc-fp__top">
            <span className="sc-fp__chip">{d.shortName}</span>
            <span className="sc-fp__count" aria-hidden>
              <b>{pad(active + 1)}</b> / {pad(items.length)}
            </span>
          </div>

          <div className="sc-fp__card" key={p.slug}>
            <span className="sc-fp__status">
              <i aria-hidden /> {ADMISSION_LABEL[p.admission]}
            </span>
            <h3>{p.title}</h3>
            <p>{p.short}</p>
            <dl>
              <div>
                <dt>Format</dt>
                <dd>
                  {formatsFor(p)
                    .map((f) => f.duration)
                    .join(" or ")}{" "}
                  · from ₹2,850
                </dd>
              </div>
              <div>
                <dt>For</dt>
                <dd>{p.stages.map((s) => STAGES[s]).join(", ")}</dd>
              </div>
            </dl>
            <div className="sc-fp__foot">
              <ul className="sc-fp__areas">
                {p.areas.slice(0, 3).map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              <SLink href={href} className="sc-btn sc-btn--primary sc-fp__cta">
                Explore programme <ArrowRight aria-hidden />
              </SLink>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="sc-fp__toggle"
          onClick={() => setPlaying((v) => !v)}
          aria-label={playing ? "Pause auto-advance" : "Play auto-advance"}
        >
          {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
        </button>
      </div>
    </div>
  );
}
