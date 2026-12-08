import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { PROJECTS, inr } from "../data/projects";
import { useScrub, clamp, easeInOut } from "../motion/core";
import { Btn } from "../motion/kit";
import { getLenis } from "../ui/hooks";

/**
 * The five projects ride a spiral staircase of glass. Scrolling turns the helix: the card at
 * the front opens into the project, the ones behind wait on the turns above and below.
 */
export function Spiral() {
  const root = useRef<HTMLElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const names = useRef<(HTMLElement | null)[]>([]);
  const helix = useRef<SVGPathElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const N = PROJECTS.length;

  useScrub(
    root,
    (p, { vw }) => {
      // ease each step so cards settle at the front, then move on
      const raw = clamp(p * 1.08 - 0.02) * (N - 1);
      const k = Math.floor(raw);
      const x = Math.min(N - 1, k + easeInOut(raw - k));
      const m = vw < 760;
      const R = m ? vw * 0.62 : Math.min(720, vw * 0.42);
      cards.current.forEach((el, i) => {
        if (!el) return;
        const d = i - x;
        const a = d * (m ? 46 : 50);
        const y = d * (m ? 30 : 36);
        const o = clamp(1.25 - Math.abs(d) * 0.7);
        el.style.transform = `translate3d(-50%, calc(-50% + ${y}vh), ${-R}px) rotateY(${a}deg) translateZ(${R}px) scale(${1 - Math.min(1, Math.abs(d)) * 0.12})`;
        el.style.opacity = o.toFixed(3);
        el.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
        el.style.setProperty("--open", clamp(1 - Math.abs(d) * 2.4).toFixed(3));
        el.style.pointerEvents = Math.abs(d) < 0.4 ? "auto" : "none";
      });
      names.current.forEach((el, i) => {
        if (!el) return;
        const d = i - x;
        el.style.opacity = clamp(1 - Math.abs(d) * 1.6).toFixed(3);
        el.style.transform = `translate3d(${d * -14}vw, 0, 0)`;
      });
      if (helix.current) helix.current.style.transform = `translateY(${-x * 26}vh)`;
      if (bar.current) bar.current.style.transform = `scaleY(${x / (N - 1)})`;
      const idx = Math.round(x);
      setActive((a) => (a === idx ? a : idx));
    },
    "pin",
  );

  const goTo = (i: number) => {
    const el = root.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const y = top + ((i / (N - 1) + 0.02) / 1.08) * (el.offsetHeight - window.innerHeight);
    const l = getLenis();
    if (l) l.scrollTo(y, { duration: 1.4 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  // a helix drawn as a long sine ribbon behind the cards
  const H = 1600;
  let d = "M 50 0";
  for (let y = 0; y <= H; y += 10) d += ` L ${50 + Math.sin((y / 260) * Math.PI) * 38} ${y}`;

  return (
    <section ref={root} className="sp is-dark" id="projects" data-arjun="Can't decide between them? I can compare any two for you.">
      <div className="sp__stick">
        <div className="sp__glow g1" />
        <div className="sp__glow g2" />
        <div className="sp__names" aria-hidden>
          {PROJECTS.map((p, i) => (
            <span key={p.slug} ref={(el) => void (names.current[i] = el)}>
              {p.short}
            </span>
          ))}
        </div>
        <svg className="sp__helix" viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" aria-hidden>
          <path ref={helix} d={d} />
        </svg>

        <header className="sp__head">
          <span className="tag">
            <i>ii.</i> The five
          </span>
          <h2 className="h2">
            Five addresses, <em>one city.</em>
          </h2>
        </header>

        <ol className="sp__index">
          <i ref={bar} className="sp__bar" aria-hidden />
          {PROJECTS.map((p, i) => (
            <li key={p.slug}>
              <button type="button" className={i === active ? "is-on" : ""} onClick={() => goTo(i)}>
                <small>{["i", "ii", "iii", "iv", "v"][i]}.</small> {p.short}
              </button>
            </li>
          ))}
        </ol>

        <div className="sp__world">
          {PROJECTS.map((p, i) => (
            <article key={p.slug} ref={(el) => void (cards.current[i] = el)} className="sp__card" style={{ ["--a" as string]: p.accent }}>
              <Link to={`/projects/${p.slug}`} className="sp__img" data-cursor="Step in" tabIndex={-1}>
                <img src={p.image} alt={p.name} loading={i < 2 ? "eager" : "lazy"} />
              </Link>
              <div className="sp__body">
                <span className="sp__meta">
                  {p.area} <i /> {p.status === "Ongoing" ? "Rising now" : "Ready to move in"}
                </span>
                <h3>{p.name}</h3>
                <p className="serif">{p.tagline}</p>
                <div className="sp__more">
                  <dl>
                    {p.stats.slice(0, 2).map((s) => (
                      <div key={s.k}>
                        <dd>{s.v}</dd>
                        <dt>{s.k}</dt>
                      </div>
                    ))}
                    <div>
                      <dd>{inr(Math.min(...p.units.map((u) => u.price)))}</dd>
                      <dt>Indicative from</dt>
                    </div>
                  </dl>
                  <Link to={`/projects/${p.slug}`} className="btn is-lime is-sm">
                    <Btn>Step inside</Btn>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
