import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EDITORIAL } from "../content/publications";
import { ARTICLES, NEWS_CATEGORIES } from "../content/news";
import { ArrowLink, Pic, Reveal, SLink, formatDate } from "./primitives";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Homepage publications shelf + newsroom. Same layout as before (four covers,
 * three stories), presented as standing books on a ledge and editorial cards.
 */
export function Newsroom() {
  return (
    <section className="sc-section sc-ivory sc-nr" id="newsroom">
      <span className="sc-nr__glow" aria-hidden />
      <div className="sc-container">
        {/* ── Publications shelf ── */}
        <div className="sc-nr__head">
          <Reveal>
            <span className="sc-rrsec__tag">Publications</span>
            <h2 className="sc-nr__title">
              Four publications. <em>One editorial desk.</em>
            </h2>
          </Reveal>
          <Reveal delay={120} className="sc-nr__side">
            <p>
              A magazine, technical notes, a newsletter and a student edition, planned for when the
              first cohorts begin.
            </p>
            <ArrowLink href="/school/publications">Explore publications</ArrowLink>
          </Reveal>
        </div>

        <div className="sc-shelf">
          {EDITORIAL.map((e, i) => (
            <Reveal key={e.slug} delay={i * 90} className="sc-shelf__item">
              <SLink href={`/school/publications/${e.slug}`} className="sc-shelf__book">
                <span className="sc-shelf__cover">
                  <Pic k={e.image} alt="" />
                  <span className="sc-shelf__sheen" aria-hidden />
                  <span className="sc-shelf__mast">
                    <small>OrbitIQ Labs School · {e.kind}</small>
                    <b>{e.title}</b>
                  </span>
                  <span className="sc-shelf__foot">
                    <span>{e.cadence}</span>
                    <i>No. {pad(i + 1)}</i>
                  </span>
                </span>
                <span className="sc-shelf__spine" aria-hidden />
                <span className="sc-shelf__pages" aria-hidden />
              </SLink>
              <div className="sc-shelf__text">
                <span className="sc-shelf__kind">
                  <i aria-hidden /> {e.kind}
                </span>
                <h3>{e.title}</h3>
                <p>{e.description}</p>
              </div>
            </Reveal>
          ))}
          <span className="sc-shelf__ledge" aria-hidden />
        </div>

        {/* ── Newsroom ── */}
        <div className="sc-nr__head sc-nr__head--news">
          <Reveal>
            <span className="sc-rrsec__tag">News & media</span>
            <h2 className="sc-nr__title">
              From the <em>newsroom.</em>
            </h2>
          </Reveal>
          <Reveal delay={120} className="sc-nr__side">
            <p>Announcements and explainers from the school.</p>
            <ArrowLink href="/school/news">All news</ArrowLink>
          </Reveal>
        </div>

        <div className="sc-news">
          {ARTICLES.slice(0, 3).map((a, i) => (
            <Reveal key={a.slug} delay={i * 110} className="sc-news__item">
              <article className="sc-news__card">
                <div className="sc-news__media">
                  <Pic k={a.image} alt="" />
                  <span className="sc-news__cat">{NEWS_CATEGORIES[a.category]}</span>
                  <span className="sc-news__n" aria-hidden>
                    {pad(i + 1)}
                  </span>
                </div>
                <div className="sc-news__body">
                  <h3>
                    <SLink href={`/school/news/${a.slug}`} className="sc-news__link">
                      {a.title}
                    </SLink>
                  </h3>
                  <p>{a.dek}</p>
                  <div className="sc-news__foot">
                    <span>
                      By {a.author}
                      <small>{a.date ? formatDate(a.date) : "OrbitIQ School"}</small>
                    </span>
                    <span className="sc-news__go" aria-hidden>
                      <ArrowUpRight />
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="sc-nr__more">
          <SLink href="/school/news" className="sc-btn sc-btn--dark">
            Visit the newsroom <ArrowRight aria-hidden />
          </SLink>
        </div>
      </div>
    </section>
  );
}
