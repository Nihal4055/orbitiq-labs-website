import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ARTICLES, NEWS_CATEGORIES, type NewsCategory } from "../../content/news";
import { PARENT_NEWS } from "../../content/researchRecord";
import { mediaSrc } from "../../content/media";
import { SLink } from "../primitives";
import { Label, useSeen } from "../about/AboutParts";

/**
 * News & media (/school/news) — dedicated sections. Prefix .nw-.
 * Every school article is a DRAFT; parent newsroom items are published on orbitiqlabs.space.
 */
const pad = (n: number) => String(n).padStart(2, "0");
const CATS = Object.keys(NEWS_CATEGORIES) as NewsCategory[];
const FEATURED = ARTICLES.find((a) => a.featured) ?? ARTICLES[0];
const count = (c: NewsCategory) => ARTICLES.filter((a) => a.category === c).length;

function useReady(ms = 80) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return ready;
}

/* ═════════ 1 · Hero: a broadsheet front page unfolds ═════════ */
export function NewsHero() {
  const ready = useReady();
  const a = FEATURED;
  const published = ARTICLES.filter((x) => x.status === "verified").length;
  const stats = [
    { v: ARTICLES.length, k: "Articles" },
    { v: CATS.length, k: "Sections" },
    { v: PARENT_NEWS.length, k: "Lab briefings" },
    { v: published, k: "Published stories" },
  ];
  return (
    <section className={`nw-hero${ready ? " is-ready" : ""}`} aria-labelledby="nw-hero-h">
      <div className="sc-container nw-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <span aria-current="page">News & media</span>
          </nav>
          <Label light>News & media</Label>
          <h1 id="nw-hero-h" className="nw-hero__title">
            <span className="ln">
              <span>News from</span>
            </span>
            <span className="ln">
              <em>the school.</em>
            </span>
          </h1>
          <p className="nw-hero__lead">
            Announcements, academic updates and editorial from OrbitIQ Labs School of Applied
            Intelligence & Research.
          </p>
          <div className="nw-hero__btns">
            <SLink href="#desk" className="sc-btn sc-btn--primary">
              Read the articles <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#lab-news" className="sc-btn sc-btn--ghost">
              From the lab <ArrowRight aria-hidden />
            </SLink>
          </div>
          <dl className="nw-hero__stats">
            {stats.map((s) => (
              <div key={s.k}>
                <dd>{pad(s.v)}</dd>
                <dt>{s.k}</dt>
              </div>
            ))}
          </dl>
        </div>

        <SLink href={`/school/news/${a.slug}`} className="nw-paper" aria-label={`Read: ${a.title}`}>
          <span className="nw-paper__fold" aria-hidden />
          <header className="nw-paper__mast">
            <span>Current edition</span>
            <b>OrbitIQ School</b>
            <span>News & Media</span>
          </header>
          <div className="nw-paper__rule" aria-hidden>
            <span>{NEWS_CATEGORIES[a.category]}</span>
            <span>By {a.author}</span>
          </div>
          <h2 className="nw-paper__h">{a.title}</h2>
          <p className="nw-paper__dek">{a.dek}</p>
          <div className="nw-paper__body">
            <figure>
              <img src={mediaSrc(a.image)} alt="" />
            </figure>
            <div className="nw-paper__cols">
              {a.body.slice(0, 3).map((b, i) => (
                <p key={i}>
                  {b.h ? <b>{b.h}. </b> : null}
                  {b.p}
                </p>
              ))}
            </div>
          </div>
          <span className="nw-paper__stamp" aria-hidden>
            New
          </span>
        </SLink>
      </div>
    </section>
  );
}

/* ═════════ 2 · The lab's newsroom: published briefings on orbitiqlabs.space ═════════ */
export function LabNewsroom() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [lead, ...rest] = PARENT_NEWS;
  return (
    <div ref={ref} className={`nw-lab${seen ? " is-in" : ""}`}>
      <SLink href={lead.href} className="nw-lab__lead">
        <img src={lead.image} alt="" loading="lazy" />
        <span className="nw-lab__veil" aria-hidden />
        <span className="nw-lab__body">
          <small>
            {lead.category} · {lead.date}
          </small>
          <b>{lead.title}</b>
          <span className="nw-lab__go">
            Read the briefing <ArrowUpRight aria-hidden />
          </span>
        </span>
      </SLink>
      <ol className="nw-lab__list">
        {rest.map((n, i) => (
          <li key={n.href} style={{ ["--i" as string]: i }}>
            <SLink href={n.href}>
              <span className="nw-lab__n">{pad(i + 2)}</span>
              <img src={n.image} alt="" loading="lazy" />
              <span>
                <small>
                  {n.category} · {n.date}
                </small>
                <b>{n.title}</b>
              </span>
              <ArrowUpRight aria-hidden />
            </SLink>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ═════════ 3 · The draft desk: clippings pinned to a board, filtered by section ═════════ */
export function DraftDesk() {
  const [cat, setCat] = useState<NewsCategory | "all">("all");
  const [ref, seen] = useSeen<HTMLDivElement>();
  const list = ARTICLES.filter((a) => cat === "all" || a.category === cat);
  return (
    <div ref={ref} className={`nw-desk${seen ? " is-in" : ""}`}>
      <div className="nw-tabs" role="group" aria-label="Filter by section">
        <button
          type="button"
          className={cat === "all" ? "is-on" : undefined}
          aria-pressed={cat === "all"}
          onClick={() => setCat("all")}
        >
          All <i>{ARTICLES.length}</i>
        </button>
        {CATS.map((c) => (
          <button
            key={c}
            type="button"
            className={cat === c ? "is-on" : undefined}
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
          >
            {NEWS_CATEGORIES[c]} <i>{count(c)}</i>
          </button>
        ))}
      </div>
      <div className="nw-clips" key={cat}>
        {list.map((a, i) => (
          <SLink
            key={a.slug}
            href={`/school/news/${a.slug}`}
            className="nw-clip"
            style={{ ["--i" as string]: i }}
          >
            <span className="nw-clip__tape" aria-hidden />
            <figure>
              <img src={mediaSrc(a.image)} alt="" loading="lazy" />
            </figure>
            <small>
              {NEWS_CATEGORIES[a.category]} · {a.author}
            </small>
            <b>{a.title}</b>
            <span>{a.dek}</span>
            <em className="nw-clip__s">New</em>
          </SLink>
        ))}
        {list.length === 0 ? (
          <div className="nw-empty">
            <b>Nothing in {cat === "all" ? "this view" : NEWS_CATEGORIES[cat]} yet.</b>
            <span>
              New stories in this section are published through the cohort season.
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* ═════════ 4 · Section index: what each section will carry, and what it has now ═════════ */
export function SectionIndex() {
  const [ref, seen] = useSeen<HTMLOListElement>();
  return (
    <ol ref={ref} className={`nw-index${seen ? " is-in" : ""}`}>
      {CATS.map((c, i) => {
        const n = count(c);
        return (
          <li key={c} className={n ? undefined : "is-empty"} style={{ ["--i" as string]: i }}>
            <span className="nw-index__n">{pad(i + 1)}</span>
            <b>{NEWS_CATEGORIES[c]}</b>
            <i aria-hidden />
            <span className="nw-index__c">
              {n ? `${n} article${n > 1 ? "s" : ""}` : "New this season"}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
