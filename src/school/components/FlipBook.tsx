import type { ReactNode } from "react";
import { FlipBook } from "./FlipBookCore";

export { FlipBook };

/* ═════════════════════════ Magazine page templates ═════════════════════════ */
type Theme = "dark" | "paper" | "ink" | "amber" | "navy";
export const Folio = ({ n, title }: { n: number; title: string }) => (
  <div className="sc-mp__folio">
    <span>{title}</span>
    <span>{String(n).padStart(2, "0")}</span>
  </div>
);

export function MPage({
  theme = "paper",
  children,
  folio,
}: {
  theme?: Theme;
  children: ReactNode;
  folio?: { n: number; title: string };
}) {
  return (
    <div className={`sc-mp sc-mp--${theme}`}>
      {children}
      {folio ? <Folio {...folio} /> : null}
    </div>
  );
}

export function MPCover({
  image,
  masthead,
  kicker,
  lines,
  issue,
  note,
}: {
  image: ReactNode;
  masthead: string;
  kicker: string;
  lines: string[];
  issue: string;
  note?: string;
}) {
  return (
    <div className="sc-mp sc-mp--cover">
      <div className="sc-mp__bleed">{image}</div>
      <div className="sc-mp__cover-top">
        <small>{kicker}</small>
        <b>{masthead}</b>
      </div>
      <ul className="sc-mp__coverlines">
        {lines.map((l, i) => (
          <li key={i}>{l}</li>
        ))}
      </ul>
      <div className="sc-mp__cover-foot">
        <span>{issue}</span>
        {note ? <span className="sc-mp__stamp">{note}</span> : null}
      </div>
    </div>
  );
}

export function MPContents({
  title,
  items,
  folio,
  intro,
}: {
  title: string;
  intro?: string;
  items: { t: string; p: number; k?: string }[];
  folio: { n: number; title: string };
}) {
  return (
    <MPage theme="paper" folio={folio}>
      <p className="sc-mp__kicker">Contents</p>
      <h3 className="sc-mp__h">{title}</h3>
      {intro ? <p className="sc-mp__p">{intro}</p> : null}
      <ol className="sc-mp__toc">
        {items.map((it) => (
          <li key={it.t}>
            <span className="sc-mp__toc-p">{String(it.p).padStart(2, "0")}</span>
            <span>
              {it.k ? <small>{it.k}</small> : null}
              {it.t}
            </span>
          </li>
        ))}
      </ol>
    </MPage>
  );
}

export function MPFeature({
  kicker,
  title,
  dek,
  body,
  image,
  theme = "paper",
  folio,
}: {
  kicker: string;
  title: string;
  dek?: string;
  body: string[];
  image?: ReactNode;
  theme?: Theme;
  folio: { n: number; title: string };
}) {
  return (
    <MPage theme={theme} folio={folio}>
      {image ? <div className="sc-mp__img">{image}</div> : null}
      <p className="sc-mp__kicker">{kicker}</p>
      <h3 className="sc-mp__h">{title}</h3>
      {dek ? <p className="sc-mp__dek">{dek}</p> : null}
      <div className={`sc-mp__cols ${image ? "" : "is-tall"}`}>
        {body.map((b, i) => (
          <p key={i} className={i === 0 ? "sc-mp__p sc-mp__drop" : "sc-mp__p"}>
            {b}
          </p>
        ))}
      </div>
    </MPage>
  );
}

export function MPImage({
  image,
  caption,
  kicker,
}: {
  image: ReactNode;
  caption: string;
  kicker?: string;
}) {
  return (
    <div className="sc-mp sc-mp--image">
      <div className="sc-mp__bleed">{image}</div>
      <div className="sc-mp__caption">
        {kicker ? <small>{kicker}</small> : null}
        {caption}
      </div>
    </div>
  );
}

export function MPQuote({
  quote,
  by,
  theme = "ink",
  folio,
}: {
  quote: string;
  by: string;
  theme?: Theme;
  folio?: { n: number; title: string };
}) {
  return (
    <MPage theme={theme} folio={folio}>
      <div className="sc-mp__quote">
        <span aria-hidden>“</span>
        <p>{quote}</p>
        <small>{by}</small>
      </div>
    </MPage>
  );
}

export function MPList({
  kicker,
  title,
  items,
  theme = "paper",
  folio,
}: {
  kicker: string;
  title: string;
  items: { t: string; b?: string }[];
  theme?: Theme;
  folio: { n: number; title: string };
}) {
  return (
    <MPage theme={theme} folio={folio}>
      <p className="sc-mp__kicker">{kicker}</p>
      <h3 className="sc-mp__h">{title}</h3>
      <ol className="sc-mp__list">
        {items.map((it, i) => (
          <li key={it.t}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            <div>
              <b>{it.t}</b>
              {it.b ? <p>{it.b}</p> : null}
            </div>
          </li>
        ))}
      </ol>
    </MPage>
  );
}

export function MPData({
  kicker,
  title,
  data,
  note,
  folio,
}: {
  kicker: string;
  title: string;
  data: { label: string; value: number; color: string }[];
  note?: string;
  folio: { n: number; title: string };
}) {
  const total = data.reduce((a, d) => a + d.value, 0);
  let acc = 0;
  const R = 40;
  const C = 2 * Math.PI * R;
  return (
    <MPage theme="ink" folio={folio}>
      <p className="sc-mp__kicker">{kicker}</p>
      <h3 className="sc-mp__h">{title}</h3>
      <div className="sc-mp__data">
        <svg viewBox="0 0 100 100" aria-hidden>
          {data.map((d) => {
            const len = (d.value / total) * C;
            const el = (
              <circle
                key={d.label}
                cx="50"
                cy="50"
                r={R}
                fill="none"
                stroke={d.color}
                strokeWidth="16"
                strokeDasharray={`${len} ${C - len}`}
                strokeDashoffset={-acc}
                transform="rotate(-90 50 50)"
              />
            );
            acc += len;
            return el;
          })}
          <text
            x="50"
            y="49"
            textAnchor="middle"
            fontSize="16"
            fill="currentColor"
            fontFamily="Instrument Serif, serif"
          >
            {total}
          </text>
          <text
            x="50"
            y="60"
            textAnchor="middle"
            fontSize="5"
            fill="currentColor"
            opacity="0.6"
            letterSpacing="0.6"
          >
            TOTAL
          </text>
        </svg>
        <ul>
          {data.map((d) => (
            <li key={d.label}>
              <i style={{ background: d.color }} />
              <span>{d.label}</span>
              <b>{d.value}</b>
            </li>
          ))}
        </ul>
      </div>
      {note ? (
        <p className="sc-mp__p" style={{ opacity: 0.7 }}>
          {note}
        </p>
      ) : null}
    </MPage>
  );
}

export function MPBack({ line, sub }: { line: string; sub: string }) {
  return (
    <div className="sc-mp sc-mp--back">
      <img
        src="/school/images/logo-1200.png"
        alt="OrbitIQ Labs School of Applied Intelligence & Research"
      />
      <p>{line}</p>
      <small>{sub}</small>
    </div>
  );
}

/** Centred heading + action, book straddling a light/dark split (Masters' Union report style). */
export function BookSection({
  id,
  title,
  lead,
  action,
  pages,
  label,
  tone = "paper",
  note,
}: {
  id?: string;
  title: ReactNode;
  lead: ReactNode;
  action?: ReactNode;
  pages: ReactNode[];
  label: string;
  tone?: "paper" | "ivory";
  note?: ReactNode;
}) {
  return (
    <section id={id} className={`sc-booksec sc-booksec--${tone}`}>
      <div className="sc-container sc-booksec__head">
        <h2 className="sc-booksec__title">{title}</h2>
        <p className="sc-booksec__lead">{lead}</p>
        {action ? <div className="sc-booksec__action">{action}</div> : null}
      </div>
      <div className="sc-container">
        <FlipBook pages={pages} label={label} />
        {note ? <p className="sc-booksec__note">{note}</p> : null}
      </div>
    </section>
  );
}
