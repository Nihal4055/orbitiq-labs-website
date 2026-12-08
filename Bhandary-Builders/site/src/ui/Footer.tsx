import { useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { COMPANY, PROJECTS, tel, wa } from "../data/projects";
import { useScrub } from "../motion/core";
import { openArjun } from "./arjun/bus";

/** The Mangalore skyline as one continuous line, with the Bhandary towers marked. */
function skyline() {
  const W = 1600;
  const base = 300;
  let x = 0;
  let d = `M0 ${base}`;
  const marks: { x: number; y: number; name: string }[] = [];
  const ours = new Map([
    [9, 0],
    [17, 1],
    [27, 2],
    [36, 3],
    [44, 4],
  ]);
  let i = 0;
  const rnd = (n: number) => ((Math.sin(n * 12.9898) * 43758.5453) % 1 + 1) % 1;
  while (x < W) {
    const mine = ours.get(i);
    const w = mine !== undefined ? 34 : 18 + rnd(i) * 34;
    const h = mine !== undefined ? [250, 150, 130, 120, 140][mine] : 30 + rnd(i + 3) * 110 * (rnd(i + 7) > 0.7 ? 1.4 : 1);
    const gap = 4 + rnd(i + 11) * 18;
    const top = base - h;
    if (mine !== undefined) {
      d += ` L${x} ${base} L${x} ${top + 14} Q${x + w / 2} ${top - 14} ${x + w} ${top + 14} L${x + w} ${base}`;
      marks.push({ x: x + w / 2, y: top - 18, name: PROJECTS[mine].short });
    } else if (rnd(i + 5) > 0.82) {
      // a Mangalore-tile roof
      d += ` L${x} ${base} L${x} ${base - 34} L${x + w / 2} ${base - 58} L${x + w} ${base - 34} L${x + w} ${base}`;
    } else if (rnd(i + 9) > 0.9) {
      // a coconut palm
      const px = x + w / 2;
      d += ` L${px} ${base} Q${px - 6} ${base - 60} ${px + 4} ${base - 110} q-30 -6 -44 18 m44 -18 q26 -10 44 12 m-44 -12 q-8 -26 -30 -34 m30 34 q14 -24 36 -28 m-36 28 L${px + 4} ${base - 110} L${px} ${base}`;
    } else {
      d += ` L${x} ${base} L${x} ${top} L${x + w} ${top} L${x + w} ${base}`;
    }
    x += w + gap;
    i++;
  }
  d += ` L${W} ${base}`;
  return { d, marks, W };
}

export function Footer() {
  const root = useRef<HTMLElement>(null);
  const path = useRef<SVGPathElement>(null);
  const word = useRef<HTMLDivElement>(null);
  const sky = useMemo(skyline, []);
  useScrub(
    root,
    (p) => {
      const q = Math.min(1, p * 1.7);
      if (path.current) path.current.style.strokeDashoffset = String(1 - q);
      if (word.current) word.current.style.transform = `translate3d(${(1 - q) * -12}%, 0, 0)`;
      root.current?.style.setProperty("--fq", q.toFixed(3));
    },
    "through",
  );
  return (
    <footer ref={root} className="ft">
      <div className="ft__sun" aria-hidden />
      <div className="container ft__top">
        <div>
          <span className="tag">
            <i>fin.</i> Come and see it
          </span>
          <h2 className="h2 ft__h">
            The best way to choose a home is <em>to stand in it.</em>
          </h2>
        </div>
        <div className="ft__cta">
          <a className="btn is-laterite" href={wa("Hello Bhandary Builders, I would like to book a site visit.")} target="_blank" rel="noreferrer">
            <span>
              <b>Book a site visit</b>
              <b aria-hidden>Book a site visit</b>
            </span>
            <i aria-hidden>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M5 19 19 5M8 5h11v11" />
              </svg>
            </i>
          </a>
          <button type="button" className="btn is-line-l" onClick={() => openArjun("I'd like to book a site visit")}>
            <span>
              <b>Or ask Arjun</b>
              <b aria-hidden>Or ask Arjun</b>
            </span>
          </button>
        </div>
      </div>

      <svg className="ft__sky" viewBox={`0 0 ${sky.W} 310`} preserveAspectRatio="xMidYMax slice" aria-hidden>
        <path ref={path} d={sky.d} pathLength={1} />
        {sky.marks.map((m) => (
          <g key={m.name} className="ft__mark" transform={`translate(${m.x} ${m.y})`}>
            <circle r="3.5" />
            <text y="-12">{m.name}</text>
          </g>
        ))}
      </svg>

      <div className="ft__base-wrap">
        <div ref={word} className="ft__word" aria-hidden>
          Lifestyle<em>…</em>
          <wbr />
          redefined.
        </div>
        <div className="container ft__grid">
          <div>
            <img src="/img/logo-light.png" alt="Bhandary Builders" className="ft__logo" />
            <p>Mangalore, since {COMPANY.since}. Every project RERA registered and published.</p>
          </div>
          <div>
            <h4>Projects</h4>
            {PROJECTS.map((p) => (
              <Link key={p.slug} to={`/projects/${p.slug}`} className="ln">
                {p.name}
              </Link>
            ))}
          </div>
          <div>
            <h4>Sales office</h4>
            <address>
              {COMPANY.address.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
          </div>
          <div>
            <h4>Call or write</h4>
            {COMPANY.phones.map((p) => (
              <a key={p} href={tel(p)} className="ln">
                {p}
              </a>
            ))}
            <a href={`mailto:${COMPANY.email}`} className="ln">
              {COMPANY.email}
            </a>
          </div>
        </div>
        <div className="container ft__base">
          <span>© {new Date().getFullYear()} Bhandary Builders</span>
          <nav aria-label="Social">
            {Object.entries(COMPANY.social).map(([k, v]) => (
              <a key={k} href={v} target="_blank" rel="noreferrer" className="ln">
                {k === "x" ? "X" : k[0].toUpperCase() + k.slice(1)}
              </a>
            ))}
          </nav>
          <Link to="/about#credits" className="ln">
            Image credits
          </Link>
        </div>
      </div>
    </footer>
  );
}
