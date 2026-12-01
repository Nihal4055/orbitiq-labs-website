import { ArrowRight, Download, FileText } from "lucide-react";
import { DIVISIONS } from "../content/divisions";
import { ADMISSION_LABEL, formatsFor, STAGES, type Programme } from "../content/programmes";
import type { Article } from "../content/news";
import { NEWS_CATEGORIES } from "../content/news";
import type { SchoolEvent } from "../content/events";
import { EVENT_CATEGORIES } from "../content/events";
import type { InstitutionDoc, EditorialProperty } from "../content/publications";
import type { Profile } from "../content/faculty";
import { FACULTY_CATEGORIES } from "../content/faculty";
import { STATUS_LABEL } from "../content/types";
import { Pic, SLink, Slot, StatusTag, formatDate } from "./primitives";
import { programmeSlot } from "../content/visual";

const division = (p: Programme) => DIVISIONS.find((d) => d.slug === p.division)!;
const formatLabel = (p: Programme) =>
  formatsFor(p)
    .map((f) => f.duration)
    .join(" or ");

/* ───────────────────────── Programme cards ───────────────────────── */

/** Image-led card with hover reveal. Used in carousels. */
export function ProgrammeCard({ p }: { p: Programme }) {
  const d = division(p);
  const href = `/school/programmes/${p.slug}`;
  return (
    <article className="sc-pcard" style={{ ["--accent" as string]: d.accent }}>
      <div className="sc-pcard__media">
        <Slot def={programmeSlot(p)} alt="" />
      </div>
      <div className="sc-pcard__top">
        <span className="sc-tag">{d.shortName}</span>
        <span className="sc-status">{ADMISSION_LABEL[p.admission]}</span>
      </div>
      <div className="sc-pcard__body">
        <span className="sc-pcard__div">{d.name}</span>
        <h3 className="sc-pcard__title">{p.title}</h3>
        <p className="sc-pcard__desc">{p.short}</p>
        <div className="sc-pcard__reveal">
          <div>
            <dl className="sc-pcard__meta">
              <div>
                <dt>Format</dt>
                <dd>{formatLabel(p)} · from ₹2,850</dd>
              </div>
              <div>
                <dt>For</dt>
                <dd>{p.stages.map((s) => STAGES[s]).join(", ")}</dd>
              </div>
            </dl>
            <div className="sc-tags">
              {p.areas.slice(0, 3).map((a) => (
                <span key={a} className="sc-tag">
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>
        <SLink href={href} className="sc-link">
          Explore programme <ArrowRight aria-hidden />
        </SLink>
      </div>
      <SLink href={href} className="sc-pcard__hit" aria-label={p.title}>
        <span className="sc-visually-hidden">{p.title}</span>
      </SLink>
    </article>
  );
}

/** Text-led light card. Used in division grids. */
export function ProgrammeTextCard({ p }: { p: Programme }) {
  const d = division(p);
  const href = `/school/programmes/${p.slug}`;
  return (
    <article className="sc-pcard sc-pcard--text">
      <div className="sc-pcard__thumb">
        <Slot def={programmeSlot(p)} alt="" />
      </div>
      <div className="sc-pcard__body">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "0.75rem",
            alignItems: "baseline",
          }}
        >
          <span className="sc-pcard__div">
            {d.shortName} · {p.n}
          </span>
          <StatusTag status="verified" label={ADMISSION_LABEL[p.admission]} />
        </div>
        <h3 className="sc-pcard__title">{p.title}</h3>
        <p className="sc-pcard__desc">{p.short}</p>
        <dl className="sc-pcard__meta">
          <div>
            <dt>Format</dt>
            <dd>{formatLabel(p)}</dd>
          </div>
          <div>
            <dt>For</dt>
            <dd>{p.stages.map((s) => STAGES[s]).join(", ")}</dd>
          </div>
        </dl>
        <div className="sc-tags">
          {p.areas.slice(0, 4).map((a) => (
            <span key={a} className="sc-tag">
              {a}
            </span>
          ))}
        </div>
        <SLink href={href} className="sc-link">
          Explore <ArrowRight aria-hidden />
        </SLink>
      </div>
      <SLink href={href} className="sc-pcard__hit" aria-label={p.title}>
        <span className="sc-visually-hidden">{p.title}</span>
      </SLink>
    </article>
  );
}

/** Dense row. Used in the catalogue and finder. */
export function ProgrammeRow({ p, showDivision = true }: { p: Programme; showDivision?: boolean }) {
  const d = division(p);
  return (
    <SLink href={`/school/programmes/${p.slug}`} className="sc-prow">
      <div className="sc-prow__thumb">
        <Slot def={programmeSlot(p)} alt="" />
      </div>
      <div>
        {showDivision ? <span className="sc-small">{d.shortName}</span> : null}
        <h3 className="sc-prow__title">{p.title}</h3>
      </div>
      <p className="sc-prow__desc">{p.short}</p>
      <div className="sc-prow__meta">
        <span>{formatLabel(p)} · from ₹2,850</span>
        <span>Prerequisites: {p.prerequisites}</span>
      </div>
      <ArrowRight aria-hidden />
    </SLink>
  );
}

/* ───────────────────────── Editorial cards ───────────────────────── */

export function NewsCard({ a, feature }: { a: Article; feature?: boolean }) {
  const href = `/school/news/${a.slug}`;
  return (
    <article className={`sc-ncard ${feature ? "sc-ncard--feature" : ""}`}>
      <div className="sc-ncard__media">
        <Pic k={a.image} />
      </div>
      <div className="sc-stack">
        <div className="sc-ncard__meta">
          <span>{NEWS_CATEGORIES[a.category]}</span>
          <span>{a.date ? formatDate(a.date) : "OrbitIQ School"}</span>
        </div>
        <h3>{a.title}</h3>
        <p>{a.dek}</p>
        <p className="sc-small">By {a.author}</p>
      </div>
      <SLink href={href} className="sc-ncard__hit" aria-label={a.title}>
        <span className="sc-visually-hidden">{a.title}</span>
      </SLink>
    </article>
  );
}

export function EventRow({ e }: { e: SchoolEvent }) {
  return (
    <article className="sc-ecard">
      <div className="sc-ecard__date">
        {e.date ? formatDate(e.date) : "From January 2027"}
        <small>{STATUS_LABEL[e.status]}</small>
      </div>
      <div className="sc-ecard__media">
        <Pic k={e.image} />
      </div>
      <div>
        <span className="sc-small">{EVENT_CATEGORIES[e.category]}</span>
        <h3>{e.title}</h3>
        <p>{e.summary}</p>
      </div>
      <span className="sc-link">
        Details <ArrowRight aria-hidden />
      </span>
      <SLink href={`/school/events/${e.slug}`} className="sc-ecard__hit" aria-label={e.title}>
        <span className="sc-visually-hidden">{e.title}</span>
      </SLink>
    </article>
  );
}

export function DocCard({ doc }: { doc: InstitutionDoc }) {
  const available = Boolean(doc.file);
  return (
    <article className="sc-doc">
      <span className="sc-doc__cat">{doc.category}</span>
      <h3>{doc.title}</h3>
      <div className="sc-doc__lines" aria-hidden>
        <i style={{ width: "92%" }} />
        <i style={{ width: "76%" }} />
        <i style={{ width: "84%" }} />
      </div>
      <p>{doc.description}</p>
      <div className="sc-doc__foot">
        <span>{doc.updated ? `Updated ${formatDate(doc.updated)}` : STATUS_LABEL[doc.status]}</span>
        {available ? (
          <a className="sc-btn sc-btn--dark sc-btn--sm" href={doc.file} download>
            <Download aria-hidden /> Download
          </a>
        ) : doc.page ? (
          <SLink href={doc.page} className="sc-btn sc-btn--dark sc-btn--sm">
            <FileText aria-hidden /> View document
          </SLink>
        ) : (
          <SLink href="/school/contact" className="sc-btn sc-btn--ghost sc-btn--sm">
            Request a copy
          </SLink>
        )}
      </div>
    </article>
  );
}

export function PublicationCard({ e }: { e: EditorialProperty }) {
  return (
    <article className="sc-pub">
      <div className="sc-pub__cover">
        <Pic k={e.image} />
        <div className="sc-pub__mast">
          <small>OrbitIQ Labs School · {e.kind}</small>
          <b>{e.title}</b>
          <span>{e.cadence}</span>
        </div>
      </div>
      <div className="sc-stack">
        <StatusTag status={e.status} />
        <h3>{e.title}</h3>
        <p>{e.description}</p>
      </div>
      <SLink href={`/school/publications/${e.slug}`} className="sc-pub__hit" aria-label={e.title}>
        <span className="sc-visually-hidden">{e.title}</span>
      </SLink>
    </article>
  );
}

export function ProfileCard({ p }: { p: Profile }) {
  const cat = FACULTY_CATEGORIES.find((c) => c.id === p.category)!;
  if (p.status !== "verified" || !p.name) {
    return (
      <article className="sc-profile" aria-label={`${cat.label} — open seat`}>
        <div className="sc-profile__media">
          <div className="sc-profile__placeholder">
            <span className="sc-status">Open seat</span>
          </div>
        </div>
        <span className="sc-small">{cat.label}</span>
        <h3>{p.specialisation}</h3>
        <p>A seat open to an experienced practitioner. Apply to teach or mentor.</p>
      </article>
    );
  }
  return (
    <article className="sc-profile">
      <div className="sc-profile__media">{p.image ? <Pic k={p.image} /> : null}</div>
      <span className="sc-small">{p.specialisation}</span>
      <h3>{p.name}</h3>
      <p>{p.designation}</p>
      {p.bio ? <p>{p.bio}</p> : null}
      {p.interests ? (
        <div className="sc-tags">
          {p.interests.map((i) => (
            <span key={i} className="sc-tag">
              {i}
            </span>
          ))}
        </div>
      ) : null}
      {p.links?.map((l) => (
        <SLink key={l.href} href={l.href} className="sc-link">
          {l.label} <ArrowRight aria-hidden />
        </SLink>
      ))}
    </article>
  );
}
