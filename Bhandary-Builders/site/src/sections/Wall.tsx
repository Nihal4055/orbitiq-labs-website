import { useRef } from "react";
import { useScrub } from "../motion/core";

/**
 * Life, the Mangalore way: a moodboard wall whose columns drift at different speeds.
 * Every tile is a slot in /public/photos; swap in your own Pinterest picks by file name.
 */
const COLS: { src: string; cap: string; h: number; pos?: string }[][] = [
  [
    { src: "/photos/arch-terrace.webp", cap: "Mornings on the terrace", h: 1.35 },
    { src: "/photos/kitchen-window.webp", cap: "A kitchen with a window", h: 0.72 },
    { src: "/photos/mlr-house.webp", cap: "The old Mangalore house", h: 0.8 },
  ],
  [
    { src: "/photos/sea-gold.webp", cap: "Sunset at Panambur", h: 0.7 },
    { src: "/photos/family-reading.webp", cap: "Sunday, under a blanket", h: 0.72 },
    { src: "/photos/living-sage.webp", cap: "Sage and linen", h: 1.3 },
    { src: "/photos/mlr-tiles.webp", cap: "Tiles that came from here", h: 0.78 },
  ],
  [
    { src: "/photos/yoga-home.webp", cap: "Quiet hours", h: 0.72 },
    { src: "/photos/living-veranda.webp", cap: "The veranda, reinvented", h: 0.75 },
    { src: "/photos/kadri-temple.webp", cap: "Kadri, ten minutes away", h: 0.8 },
    { src: "/photos/living-quiet.webp", cap: "Space to breathe", h: 0.72 },
  ],
  [
    { src: "/photos/mlr-roofs.webp", cap: "A green city", h: 0.75 },
    { src: "/photos/family-floor.webp", cap: "Room for everyone", h: 0.72 },
    { src: "/photos/kitchen-island.webp", cap: "Dinner for twelve", h: 0.72 },
    { src: "/photos/sea-boat.webp", cap: "The boats come in", h: 1.1 },
  ],
];
const SPEED = [-8, 6, -12, 4];

export function Wall() {
  const root = useRef<HTMLElement>(null);
  const cols = useRef<(HTMLDivElement | null)[]>([]);
  useScrub(
    root,
    (p, { vw }) => {
      const k = vw < 760 ? 0.5 : 1;
      cols.current.forEach((c, i) => {
        if (c) c.style.transform = `translate3d(0, ${((p - 0.5) * SPEED[i] * k).toFixed(2)}%, 0)`;
      });
    },
    "through",
    6,
  );
  return (
    <section ref={root} className="wl is-dark" aria-labelledby="wl-h">
      <div className="wl__head">
        <span className="tag">
          <i>viii.</i> A way of living
        </span>
        <h2 id="wl-h" className="h2">
          Life, <em>the Mangalore way.</em>
        </h2>
      </div>
      <div className="wl__grid">
        {COLS.map((col, i) => (
          <div key={i} ref={(el) => void (cols.current[i] = el)} className="wl__col">
            {col.map((t) => (
              <figure key={t.src} className="wl__tile" style={{ aspectRatio: `1 / ${t.h}` }} data-cursor="Look">
                <img src={t.src} alt={t.cap} loading="lazy" decoding="async" style={t.pos ? { objectPosition: t.pos } : undefined} />
                <figcaption className="serif">{t.cap}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
