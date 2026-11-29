import { Fragment, useEffect, useRef, useState } from "react";
import type { MediaKey } from "../content/media";
import { Pic } from "./primitives";

type Step = {
  step: string;
  title: string;
  body: string;
  detail: readonly string[];
  image: MediaKey;
};

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Learn → Experiment → Build → Apply → Present as a scroll-scrubbed stage.
 * The section is tall; its inner stage is CSS-sticky (no GSAP pin), and the
 * scroll position picks the active step. Words in the chain fill as you pass,
 * photos wipe up over one another, and a segmented bar tracks progress.
 */
export function JourneyArc({ steps }: { steps: readonly Step[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const n = steps.length;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      el.style.setProperty("--arc-p", p.toFixed(4));
      const a = Math.min(n - 1, Math.floor(p * n * 0.999));
      setActive(a);
      // progress within the current step, for the segmented bar
      el.style.setProperty("--arc-local", (p * n - a).toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [n]);

  const jump = (i: number) => {
    const el = root.current;
    if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + span * ((i + 0.35) / n), behavior: "smooth" });
  };

  return (
    <div ref={root} className="sc-arc" style={{ ["--arc-n" as string]: n }}>
      <div className="sc-arc__sticky">
        <h2 className="sc-arc__chain" aria-label={steps.map((s) => s.step).join(", then ")}>
          {steps.map((s, i) => (
            <Fragment key={s.step}>
              {i > 0 ? (
                <span className={`sc-arc__arrow${i <= active ? " is-past" : ""}`} aria-hidden>
                  →
                </span>
              ) : null}
              <button
                type="button"
                className={`sc-arc__word${i === active ? " is-on" : i < active ? " is-past" : ""}`}
                onClick={() => jump(i)}
                aria-current={i === active ? "step" : undefined}
              >
                {s.step}
              </button>
            </Fragment>
          ))}
        </h2>

        <div className="sc-arc__body">
          <div className="sc-arc__media">
            {steps.map((s, i) => (
              <div
                key={s.step}
                className={`sc-arc__img${i <= active ? " is-shown" : ""}${i === active ? " is-on" : ""}`}
                style={{ zIndex: i + 1 }}
              >
                <Pic k={s.image} alt="" />
              </div>
            ))}
            <span className="sc-arc__num" aria-hidden key={active}>
              {pad(active + 1)}
            </span>
            <span className="sc-arc__badge" aria-hidden>
              Step {active + 1} of {n}
            </span>
          </div>

          <div className="sc-arc__texts" aria-live="polite">
            {steps.map((s, i) => (
              <article
                key={s.step}
                className={`sc-arc__text${i === active ? " is-on" : i < active ? " is-past" : ""}`}
                aria-hidden={i !== active}
              >
                <span className="sc-arc__kicker">
                  {pad(i + 1)} · {s.step}
                </span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <ul>
                  {s.detail.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="sc-arc__bar" aria-hidden>
          {steps.map((s, i) => (
            <span
              key={s.step}
              className={i < active ? "is-done" : i === active ? "is-on" : undefined}
            >
              <i />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
