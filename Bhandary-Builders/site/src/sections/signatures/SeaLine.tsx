import { useRef } from "react";
import { useScrub, range, easeInOut } from "../../motion/core";
import { Split } from "../../motion/kit";
import type { Project } from "../../data/projects";

/**
 * Canyon signature: SeaLine — a horizon that shifts as you scroll, revealing the sea view
 * from different floors. The text fades through three phases: ground, mid, upper.
 */
export function SeaLine({ p }: { p: Project }) {
  const root = useRef<HTMLElement>(null);
  const horizon = useRef<HTMLDivElement>(null);

  const lines = [
    { at: 0, text: "Ground level,|Bejai around you." },
    { at: 0.4, text: "Up a bit,|the market and the temple." },
    { at: 0.75, text: "And then,|the sea." },
  ];

  useScrub(
    root,
    (q) => {
      const shift = easeInOut(q);
      if (horizon.current) {
        horizon.current.style.transform = `translateY(${shift * -30}%)`;
        horizon.current.style.opacity = String(0.4 + shift * 0.4);
      }
    },
    "pin",
  );

  const activeIdx = lines.findIndex((l, i) => {
    const prog = range(0, lines[i]?.at ?? 0, lines[i + 1]?.at ?? 1);
    return prog < 0.5;
  });
  const active = lines[Math.max(0, activeIdx)] ?? lines[lines.length - 1];

  return (
    <section ref={root} className="sln" style={{ height: "240vh" }}>
      <div className="sln__stick">
        <div className="sln__stage">
          <div ref={horizon} className="sln__horizon">
            <img src="/photos/sea-gold.webp" alt="" />
          </div>
          <div className="sln__copy">
            <span className="tag">
              <i>ii.</i> The view
            </span>
            <Split as="h2" className="h2" text={active.text} key={active.text} />
            <p className="lead" style={{ marginTop: "1.5rem" }}>
              {p.short} sits in the heart of Bejai: close enough to walk to school, the market and the temple, high
              enough to see the sea from the upper floors.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
