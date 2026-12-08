import { Fragment, useRef } from "react";
import { useScrub, range } from "../motion/core";
import { YEARS_WORD } from "../data/projects";

/**
 * One sentence, lit word by word by the scroll. Small arched photographs open up inside
 * the sentence as the light reaches them.
 */
const LINE: (string | { img: string; alt: string })[] = [
  YEARS_WORD,
  "years",
  "in",
  "one",
  "city.",
  "Homes",
  "that",
  "face",
  "the",
  "sea,",
  { img: "/photos/sea-boat.webp", alt: "A fishing boat on the Arabian Sea at dusk" },
  "keep",
  "the",
  "monsoon",
  "out",
  { img: "/photos/mlr-tile-sky.webp", alt: "Mangalore tiles against a blue sky" },
  "and",
  "let",
  "the",
  "evening",
  "light",
  { img: "/photos/living-sun.webp", alt: "Sunlight across a living room" },
  "in.",
];

export function Promise() {
  const root = useRef<HTMLElement>(null);
  const els = useRef<(HTMLElement | null)[]>([]);
  useScrub(
    root,
    (p) => {
      const n = LINE.length;
      const head = range(p, 0.05, 0.85) * (n + 2);
      els.current.forEach((el, i) => {
        if (!el) return;
        const k = Math.max(0, Math.min(1, head - i));
        if (typeof LINE[i] === "string") el.style.opacity = String(0.14 + k * 0.86);
        else {
          el.style.setProperty("--k", k.toFixed(3));
        }
      });
    },
    "pin",
  );
  return (
    <section ref={root} className="pr" aria-label="Our promise" data-arjun="Want to know which homes get the sea breeze? Ask me.">
      <div className="pr__stick">
        <div className="container">
          <span className="tag">
            <i>i.</i> Since 2003
          </span>
          <p className="pr__text">
            {LINE.map((w, i) => (
              <Fragment key={i}>
                {typeof w === "string" ? (
                  <span ref={(el) => void (els.current[i] = el)} className="pr__w">
                    {w}
                  </span>
                ) : (
                  <span ref={(el) => void (els.current[i] = el)} className="pr__img">
                    <img src={w.img} alt={w.alt} loading="lazy" />
                  </span>
                )}{" "}
              </Fragment>
            ))}
          </p>
          <div className="pr__sig">
            <span className="serif">Lakshmish Bhandary</span>
            <small>Managing Director</small>
          </div>
        </div>
      </div>
    </section>
  );
}
