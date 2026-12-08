import { useMemo, useState } from "react";
import { DECK, DECK_BUSY } from "../../data/insights";
import type { Project } from "../../data/projects";

/**
 * Park-Inn signature: DeckClock — a 24-hour ring showing amenity deck occupancy through the day,
 * plus a schedule of what's on at peak hours. The ring segments color by busy-ness.
 */
export function DeckClock({ p }: { p: Project }) {
  const [hover, setHover] = useState<number | null>(null);
  const R = 180;
  const cx = 240;
  const cy = 240;

  const segments = useMemo(() => {
    return DECK_BUSY.map((busy, h) => {
      const a0 = ((h - 6) / 24) * Math.PI * 2 - Math.PI / 2;
      const a1 = ((h + 1 - 6) / 24) * Math.PI * 2 - Math.PI / 2;
      const r0 = R - 60;
      const r1 = R;
      const x0 = cx + Math.cos(a0) * r0;
      const y0 = cy + Math.sin(a0) * r0;
      const x1 = cx + Math.cos(a0) * r1;
      const y1 = cy + Math.sin(a0) * r1;
      const x2 = cx + Math.cos(a1) * r1;
      const y2 = cy + Math.sin(a1) * r1;
      const x3 = cx + Math.cos(a1) * r0;
      const y3 = cy + Math.sin(a1) * r0;
      const path = `M${x0.toFixed(1)} ${y0.toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r1} ${r1} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L${x3.toFixed(1)} ${y3.toFixed(1)} A${r0} ${r0} 0 0 0 ${x0.toFixed(1)} ${y0.toFixed(1)} Z`;
      const hue = busy < 0.3 ? 180 : busy < 0.7 ? 45 : 15;
      const sat = 50 + busy * 30;
      const lit = 60 - busy * 20;
      return { h, busy, path, color: `hsl(${hue}, ${sat}%, ${lit}%)` };
    });
  }, []);

  return (
    <section className="sec dck">
      <div className="container dck__grid">
        <div>
          <span className="tag">
            <i>ii.</i> The amenity deck
          </span>
          <h2 className="h2">
            A day at the pool, <em>the gym, the library.</em>
          </h2>
          <p className="lead" style={{ marginTop: "1.2rem" }}>
            The amenity deck at {p.short} is not a plan: the pool, the gym, the library and the meditation room are
            already in use. Here's a typical day, hour by hour.
          </p>
          <div className="dck__schedule" style={{ marginTop: "2.5rem" }}>
            {DECK.map((slot, i) => (
              <div
                key={i}
                className="dck__slot"
                data-r="up"
                style={{ ["--d" as string]: `${i * 80}ms` }}
                onMouseEnter={() => setHover(slot.h)}
                onMouseLeave={() => setHover(null)}
              >
                <div className="dck__slot-h">{slot.h}:00</div>
                <div className="dck__slot-img">
                  <img src={slot.img} alt="" />
                </div>
                <div className="dck__slot-k">{slot.k}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="dck__ring" data-r="fade">
          <svg viewBox="0 0 480 480">
            <circle cx={cx} cy={cy} r={R} className="dck__ring-bg" />
            {segments.map((seg) => (
              <path
                key={seg.h}
                d={seg.path}
                className="dck__ring-seg"
                stroke={seg.color}
                style={{ opacity: hover === seg.h ? 1 : 0.85 }}
              />
            ))}
            {[0, 6, 12, 18].map((h) => {
              const a = ((h - 6) / 24) * Math.PI * 2 - Math.PI / 2;
              const x = cx + Math.cos(a) * (R + 24);
              const y = cy + Math.sin(a) * (R + 24);
              return (
                <text key={h} x={x} y={y + 4} className="dck__ring-label">
                  {h}:00
                </text>
              );
            })}
            <text x={cx} y={cy + 6} textAnchor="middle" fontSize="18" fill="var(--lime)" fontWeight="600">
              Deck occupancy
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
