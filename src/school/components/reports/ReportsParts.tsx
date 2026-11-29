import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Download, FileText } from "lucide-react";
import {
  DOCUMENTS,
  DOC_CATEGORIES,
  EDITORIAL,
  type DocCategory,
  type InstitutionDoc,
} from "../../content/publications";
import { BOOKS, PAPERS } from "../../content/researchRecord";
import { mediaSrc } from "../../content/media";
import { SLink } from "../primitives";
import { Label, useSeen } from "../about/AboutParts";

/**
 * Reports, policies & publications (/school/reports) — dedicated sections. Prefix .rp-. * Every document downloads from /public/school/docs/<id>.pdf; every count is computed.
 */
const pad = (n: number) => String(n).padStart(2, "0");
const viewable = (d: InstitutionDoc) => Boolean(d.file || d.page);
/** Board columns, by what a reader can do today. */
const COLS = [
  {    id: "read",
    title: "Programmes & admissions",
    note: "Prospectus, catalogue, admissions and the student handbook.",
    test: (d: InstitutionDoc) =>
      /Brochures|Admissions|Programme Guidelines|Handbook/.test(d.category),
  },
  {    id: "prep",
    title: "Policies & terms",
    note: "Academic integrity, assessment, privacy and terms.",
    test: (d: InstitutionDoc) => /Policies|Terms/.test(d.category),
  },
  {    id: "later",
    title: "Reports & reviews",
    note: "Research, institutional and annual reporting, and publications.",
    test: (d: InstitutionDoc) => /Report|Review|Publications/.test(d.category),
  },
];
const FILES = DOCUMENTS.filter((d) => d.file).length;

function useReady(ms = 80) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return ready;
}

/* ═════════ 1 · Hero: a filing cabinet, drawers slide out and folders pop up ═════════ */
export function ReportsHero() {
  const ready = useReady();
  const stats = [
    { v: DOCUMENTS.length, k: "Documents listed" },
    { v: DOCUMENTS.filter(viewable).length, k: "Documents you can read" },
    { v: EDITORIAL.length, k: "Publications" },
    { v: FILES, k: "PDF downloads" },
  ];
  const drawers = [DOC_CATEGORIES.slice(0, 4), DOC_CATEGORIES.slice(4, 8), DOC_CATEGORIES.slice(8)];
  return (
    <section className={`rp-hero${ready ? " is-ready" : ""}`} aria-labelledby="rp-hero-h">
      <div className="sc-container rp-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <span aria-current="page">Reports & publications</span>
          </nav>
          <Label light>Institutional documents</Label>
          <h1 id="rp-hero-h" className="rp-hero__title">
            <span className="ln">
              <span>Reports, policies</span>
            </span>
            <span className="ln">
              <em>& publications.</em>
            </span>
          </h1>
          <p className="rp-hero__lead">
            Documents that describe how the school works. Downloads appear only when a final file
            exists.
          </p>
          <div className="rp-hero__btns">
            <SLink href="#library" className="sc-btn sc-btn--primary">
              Open the library <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#publications" className="sc-btn sc-btn--ghost">
              Publications <ArrowRight aria-hidden />
            </SLink>
          </div>
          <dl className="rp-hero__stats">
            {stats.map((s) => (
              <div key={s.k}>
                <dd>{pad(s.v)}</dd>
                <dt>{s.k}</dt>
              </div>
            ))}
          </dl>
        </div>
        <div className="rp-cab" aria-hidden>
          <span className="rp-cab__top" />
          {drawers.map((cats, i) => (
            <div key={i} className="rp-drawer" style={{ ["--i" as string]: i }}>
              <div className="rp-drawer__files">
                {cats.map((c, j) => (
                  <span key={c} className="rp-folder" style={{ ["--j" as string]: j }}>
                    <i>{c}</i>
                  </span>
                ))}
              </div>
              <span className="rp-drawer__face">
                <span className="rp-drawer__label">
                  {cats[0].split(" ")[0]} – {cats[cats.length - 1].split(" ")[0]}
                </span>
                <span className="rp-drawer__handle" />
              </span>
            </div>
          ))}
          <span className="rp-cab__base" />
        </div>
      </div>
    </section>
  );
}

/* ═════════ 2 · Status: where every document stands ═════════ */
export function StatusMeter() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const groups = COLS.map((c) => ({ ...c, n: DOCUMENTS.filter(c.test).length }));
  return (
    <div ref={ref} className={`rp-meter${seen ? " is-in" : ""}`}>
      <div className="rp-meter__bar" role="img" aria-label="Documents by status">
        {groups.map((g, i) => (
          <span key={g.id} className={`is-${g.id}`} style={{ flexGrow: g.n, ["--i" as string]: i }}>
            <b>{g.n}</b>
          </span>
        ))}
        {FILES === 0 ? <i className="rp-meter__zero">0 final files</i> : null}
      </div>
      <ul className="rp-meter__key">
        {groups.map((g) => (
          <li key={g.id} className={`is-${g.id}`}>
            <i aria-hidden />
            <b>{g.title}</b>
            <span>{g.note}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ═════════ 3 · Library: three-column board of manila folders ═════════ */
function Folder({ d, i, dim }: { d: InstitutionDoc; i: number; dim: boolean }) {
  return (
    <article className={`rp-doc${dim ? " is-dim" : ""}`} style={{ ["--i" as string]: i }}>
      <span className="rp-doc__tab">{d.category}</span>
      <h3>{d.title}</h3>
      <p>{d.description}</p>
      <div className="rp-doc__foot">
        {d.file ? (
          <a className="sc-btn sc-btn--dark sc-btn--sm" href={d.file} download>
            <Download aria-hidden /> Download
          </a>
        ) : d.page ? (
          <SLink href={d.page} className="sc-btn sc-btn--dark sc-btn--sm">
            <FileText aria-hidden /> View document
          </SLink>
        ) : (
          <span className="rp-doc__soon">On request</span>
        )}
        <span className={`rp-doc__stamp is-${d.status}`}>
          PDF
        </span>
      </div>
    </article>
  );
}
export function LibraryBoard() {
  const [cat, setCat] = useState<DocCategory | "all">("all");
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`rp-lib${seen ? " is-in" : ""}`}>
      <div className="rp-cats" role="group" aria-label="Highlight a category">
        <button
          type="button"
          className={cat === "all" ? "is-on" : undefined}
          aria-pressed={cat === "all"}
          onClick={() => setCat("all")}
        >
          All <i>{DOCUMENTS.length}</i>
        </button>
        {DOC_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            className={cat === c ? "is-on" : undefined}
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
          >
            {c} <i>{DOCUMENTS.filter((d) => d.category === c).length}</i>
          </button>
        ))}
      </div>
      <div className="rp-board">
        {COLS.map((col, ci) => {
          const docs = DOCUMENTS.filter(col.test);
          const shown = docs.filter((d) => cat === "all" || d.category === cat).length;
          return (
            <section
              key={col.id}
              className={`rp-col is-${col.id}`}
              style={{ ["--c" as string]: ci }}
              aria-label={col.title}
            >
              <header>
                <b>{col.title}</b>
                <span>{cat === "all" ? docs.length : `${shown} of ${docs.length}`}</span>
              </header>
              <p>{col.note}</p>
              <div className="rp-col__stack">
                {docs.map((d, i) => (
                  <Folder key={d.id} d={d} i={i} dim={cat !== "all" && d.category !== cat} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

/* ═════════ 4 · Publications: four proposed mastheads on a rack ═════════ */
export function MagazineRack() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`rp-rack${seen ? " is-in" : ""}`}>
      {EDITORIAL.map((e, i) => (
        <SLink
          key={e.slug}
          href={`/school/publications/${e.slug}`}
          className="rp-mag"
          style={{ ["--i" as string]: i }}
        >
          <span className="rp-mag__cover">
            <img src={mediaSrc(e.image)} alt="" loading="lazy" />
            <span className="rp-mag__veil" aria-hidden />
            <span className="rp-mag__mast">
              <small>OrbitIQ Labs School · {e.kind}</small>
              <b>{e.title}</b>
            </span>
            <span className="rp-mag__issue">No issues yet</span>
          </span>
          <span className="rp-mag__meta">
            <em>{e.cadence}</em>
            <span>{e.description}</span>
            <ul>
              {e.sections.slice(0, 4).map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </span>
        </SLink>
      ))}
    </div>
  );
}

/* ═════════ 5 · Already published: the research record ═════════ */
export function PublishedStrip() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`rp-pub${seen ? " is-in" : ""}`}>
      <div className="rp-pub__covers" aria-hidden>
        {BOOKS.map((b, i) => (
          <img key={b.title} src={b.cover} alt="" style={{ ["--i" as string]: i }} />
        ))}
      </div>
      <div className="rp-pub__txt">
        <Label light>Already in print</Label>
        <h2 className="ab-h2 is-light">
          <b>{BOOKS.length}</b> books and <b>{PAPERS.length}</b> papers, <em>already published.</em>
        </h2>
        <p className="ac-muted is-light">
          The school’s own documents are still being written. The research record of OrbitIQ Labs
          and school faculty is not: books by the founder and papers by the lab and by Dr Shamantha
          Rai.
        </p>
        <SLink href="/school/research#record" className="sc-btn sc-btn--primary">
          Explore the record <ArrowUpRight aria-hidden />
        </SLink>
      </div>
    </div>
  );
}
