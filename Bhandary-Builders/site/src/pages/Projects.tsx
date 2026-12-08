import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { PROJECTS, inr } from "../data/projects";
import { Spring, onFrame } from "../motion/core";
import { Split } from "../motion/kit";

/**
 * The index: five names set large. A render in an arch follows the cursor and changes as
 * you move down the list. On phones each row carries its own arch.
 */
export default function Projects() {
  const [status, setStatus] = useState<"all" | "Ongoing" | "Ready to occupy">("all");
  const [kind, setKind] = useState<"all" | "home" | "Commercial">("all");
  const list = useMemo(
    () => PROJECTS.filter((p) => (status === "all" || p.status === status) && (kind === "all" || (kind === "home" ? p.kind !== "Commercial" : p.kind === kind))),
    [status, kind],
  );
  const [hover, setHover] = useState<number | null>(null);
  const float = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sx = new Spring(0, 120, 16);
    const sy = new Spring(0, 120, 16);
    const rot = new Spring(0, 80, 10);
    let lx = 0;
    const move = (e: PointerEvent) => {
      sx.to = e.clientX;
      sy.to = e.clientY;
      rot.to = Math.max(-10, Math.min(10, (e.clientX - lx) * 0.6));
      lx = e.clientX;
    };
    window.addEventListener("pointermove", move, { passive: true });
    const off = onFrame((_t, dt) => {
      sx.step(dt);
      sy.step(dt);
      rot.to *= 0.9;
      rot.step(dt);
      if (float.current) float.current.style.transform = `translate3d(${sx.x}px, ${sy.x}px, 0) translate(-50%, -50%) rotate(${rot.x}deg)`;
    });
    return () => {
      window.removeEventListener("pointermove", move);
      off();
    };
  }, []);
  return (
    <>
      <section className="pgh">
        <div className="container">
          <span className="tag">
            <i>¶</i> Projects
          </span>
          <Split as="h1" className="h1 pgh__h" text="Five addresses, *one city.*" />
          <div className="pjx__filters">
            {(["all", "Ongoing", "Ready to occupy"] as const).map((s) => (
              <button key={s} type="button" aria-pressed={status === s} onClick={() => setStatus(s)}>
                {s === "all" ? "Everything" : s === "Ongoing" ? "Rising now" : "Ready to move in"}
              </button>
            ))}
            <span className="pjx__sep" aria-hidden>/</span>
            {(["all", "home", "Commercial"] as const).map((s) => (
              <button key={s} type="button" aria-pressed={kind === s} onClick={() => setKind(s)}>
                {s === "all" ? "Any type" : s === "home" ? "Homes" : "Shops & offices"}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="pjx" onMouseLeave={() => setHover(null)}>
        <div ref={float} className={`pjx__float${hover !== null ? " is-on" : ""}`} aria-hidden>
          {PROJECTS.map((p, i) => (
            <img key={p.slug} src={p.image} alt="" className={hover === i ? "is-on" : ""} />
          ))}
        </div>
        <ol className="container pjx__list">
          {list.map((p) => {
            const i = PROJECTS.indexOf(p);
            return (
              <li key={p.slug} data-r="up">
                <Link to={`/projects/${p.slug}`} onMouseEnter={() => setHover(i)} className={hover !== null && hover !== i ? "is-dim" : ""} data-cursor="Enter">
                  <span className="pjx__n serif">{["i", "ii", "iii", "iv", "v"][i]}.</span>
                  <span className="pjx__img arch">
                    <img src={p.image} alt="" loading="lazy" />
                  </span>
                  <span className="pjx__name">{p.name.replace("Bhandary ", "")}</span>
                  <span className="pjx__meta">
                    <b>{p.area}</b>
                    <small>{p.status === "Ongoing" ? "Rising now" : "Ready to move in"}</small>
                    <em className="serif">from {inr(Math.min(...p.units.map((u) => u.price)))}</em>
                  </span>
                </Link>
              </li>
            );
          })}
          {!list.length ? <li className="pjx__none serif">Nothing matches those filters.</li> : null}
        </ol>
      </section>
    </>
  );
}
