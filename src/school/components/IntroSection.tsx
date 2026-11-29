import { useEffect, useRef, useState } from "react";
import { slotImage } from "../content/slots";
import { Reveal } from "./primitives";

/**
 * Homepage introduction ("The school"). Two typefaces only: Manrope, with
 * Instrument Serif for the italic accent. Motion:
 *  - photo collage drifts apart with scroll (parallax fan)
 *  - the statement fills word by word as it crosses the viewport
 * Photos: `intro-1/2/3.jpg` in the slots folder override the fallbacks.
 */
const STATEMENT =
  "Traditional education often separates theory from making. We teach the foundations, then ask learners to build, test and defend what they know.";
const ACCENT = new Set(["build,", "test", "and", "defend"]);
const PHOTOS = [
  { id: "intro-1", fallback: "strip-community-3", alt: "A learner presenting at the whiteboard" },
  {
    id: "intro-2",
    fallback: "strip-community-8",
    alt: "Learners recording a session at the OrbitIQ Labs office",
  },
  { id: "intro-3", fallback: "strip-community-7", alt: "Two learners working on a drone build" },
];
/** 0 → 1 as the element travels from entering the bottom to leaving the top. */
function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      setP(Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height))));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return [ref, p] as const;
}

export function IntroSection() {
  const [secRef, sp] = useScrollProgress<HTMLElement>();
  const [stRef, tp] = useScrollProgress<HTMLParagraphElement>();
  const words = STATEMENT.split(" ");
  // statement fills between 20% and 60% of its journey through the viewport
  const lit = Math.round(Math.min(1, Math.max(0, (tp - 0.2) / 0.4)) * words.length);
  const fan = Math.min(1, sp * 2.2);

  return (
    <section
      ref={secRef}
      className="sc-section sc-light sc-in"
      id="intro"
      style={{ ["--fan" as string]: fan.toFixed(3) }}
    >
      <span className="sc-in__glow" aria-hidden />
      <div className="sc-container">
        <div className="sc-in__top">
          <Reveal className="sc-in__head">
            <h2 className="sc-in__title">
              Beyond conventional education. <em>Towards applied intelligence.</em>
            </h2>
          </Reveal>
          <div className="sc-in__fan" aria-hidden={false}>
            {PHOTOS.map((ph, i) => {
              const src = slotImage(ph.id) ?? slotImage(ph.fallback);
              return src ? (
                <figure key={ph.id} className={`sc-in__ph is-${i}`}>
                  <img src={src} alt={ph.alt} loading="lazy" />
                </figure>
              ) : null;
            })}
            <span className="sc-in__sticker" aria-hidden>
              Learn <b>·</b> Build <b>·</b> Defend
            </span>
          </div>
        </div>

        <p ref={stRef} className="sc-in__statement">
          {words.map((w, i) => (
            <span
              key={i}
              className={`${i < lit ? "is-lit" : ""}${ACCENT.has(w) && i > 12 ? " is-accent" : ""}`}
            >
              {w}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
