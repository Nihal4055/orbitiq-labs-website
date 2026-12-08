import { Link } from "react-router-dom";
import { COMPANY, DELIVERED, YEARS_WORD } from "../data/projects";
import credits from "../data/credits.json";
import { Arch, Btn, Split } from "../motion/kit";

const RULES = [
  { k: "The site comes first", b: "School run, market, temple, hospital, the road out of town. All of it within minutes, before anything is drawn." },
  { k: "Written down, then checked", b: "Structure, plumbing, wiring and finishes are specified per project and inspected as they go in." },
  { k: "Handed over when we said", b: "Two decades with the same contractors is how we hold price, quality and the date." },
];
const YEARS = [
  { y: "2003", t: "The company is founded in Mangalore" },
  { y: "2010", t: "Bhandary Heights and Meridian handed over" },
  { y: "2018", t: "Park-Inn opens on George Martis Road" },
  { y: "2022", t: "Iniha Business Centre trading at Alake" },
  { y: "Now", t: "Vertica rises, fifty-six floors at Kadri Kambala" },
];

export default function About() {
  return (
    <>
      <section className="ab-h">
        <div className="container ab-h__grid">
          <div>
            <span className="tag">
              <i>¶</i> About
            </span>
            <Split as="h1" className="h1 ab-h__t" text={`${YEARS_WORD} years, *one city.*`} />
            <p className="lead" data-r="up">
              Founded in {COMPANY.since} by {COMPANY.founder}. Fourteen buildings handed over, two rising, five hundred families home. Our office is a few steps from the Kadri temple arch.
            </p>
          </div>
          <Arch src="/photos/kadri-arch.webp" alt="The Kadri temple arch in Mangalore" ratio="3 / 4.2" className="ab-h__img" />
        </div>
      </section>

      <section className="sec ab-q is-dark">
        <div className="container">
          <span className="tag">
            <i>i.</i> In his words
          </span>
          <Split
            as="p"
            className="ab-q__t"
            text="“Location matters most. But what has kept us going is *strict attention to detail* and doing the sums before we begin.”"
          />
          <p className="ab-q__by" data-r="up">
            <b className="serif">{COMPANY.founder}</b> · Managing Director
          </p>
        </div>
      </section>

      <section className="sec ab-y">
        <div className="container">
          <span className="tag">
            <i>ii.</i> The years
          </span>
          <ol className="ab-y__list">
            {YEARS.map((x, i) => (
              <li key={x.y} data-r="up" style={{ ["--d" as string]: `${i * 90}ms` }}>
                <b className="serif">{x.y}</b>
                <span>{x.t}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec ab-r is-sand">
        <div className="container">
          <span className="tag">
            <i>iii.</i> What we build by
          </span>
          <div className="ab-r__grid">
            {RULES.map((r, i) => (
              <article key={r.k} data-r="up" style={{ ["--d" as string]: `${i * 120}ms` }}>
                <span className="serif">{["i", "ii", "iii"][i]}.</span>
                <h3>{r.k}</h3>
                <p>{r.b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ab-d is-dark" aria-label="Delivered projects">
        <span className="tag">
          <i>iv.</i> Already home
        </span>
        {[0, 1].map((r) => (
          <div key={r} className={`ab-d__row${r ? " is-rev" : ""}`} aria-hidden={r === 1}>
            <div className="ab-d__track">
              {[0, 1].flatMap((k) =>
                DELIVERED.map((d, i) => (
                  <span key={`${k}-${d}`} className={(i + r) % 2 ? "serif" : "is-o"}>
                    {d}
                  </span>
                )),
              )}
            </div>
          </div>
        ))}
        <div className="container ab-d__cta">
          <Link to="/projects" className="btn is-lime">
            <Btn>See what's being built now</Btn>
          </Link>
        </div>
      </section>

      <section className="sec ab-c" id="credits">
        <div className="container">
          <span className="tag">
            <i>v.</i> Image credits
          </span>
          <p className="lead">Lifestyle photographs are illustrative. Mangalore photographs are from Wikimedia Commons; lifestyle images are public-domain (CC0) via Openverse.</p>
          <ul className="ab-c__list">
            {credits.map((c) => (
              <li key={c.file}>
                <a href={c.source} target="_blank" rel="noreferrer" className="ln">
                  {c.file.replace("/photos/", "").replace(".webp", "")}
                </a>
                <span>
                  {c.by ? `${c.by.trim()} · ` : ""}
                  {c.license.toUpperCase()}
                </span>
              </li>
            ))}
            <li>
              <a href="https://www.openpeeps.com" target="_blank" rel="noreferrer" className="ln">
                Crowd illustration
              </a>
              <span>Open Peeps, Pablo Stanley · CC0</span>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
