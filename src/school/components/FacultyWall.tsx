import { FACULTY_CATEGORIES, type Profile } from "../content/faculty";
import { slotImage } from "../content/slots";
import { Reveal } from "./primitives";

/**
 * Brochure-style faculty wall: cut-out portraits standing in front of tall
 * colour panels of staggered heights, name and role underneath.
 *
 * Cut-outs: `public/school/faculty/<id>.webp`, or drop `faculty-<id>.png`
 * (transparent background) into the slots folder.
 */
const CUTOUTS: Record<string, string> = {
  founder: "/school/faculty/founder.webp",
  shamantha: "/school/faculty/shamantha.webp",
  karthik: "/school/faculty/karthik.webp",
  rithvik: "/school/faculty/rithvik.webp",
  shrinidhi: "/school/faculty/shrinidhi.webp",
};
const PANELS = [
  "#e8553a",
  "#c9a35f",
  "#2a2b33",
  "#b5452e",
  "#e9d8bd",
  "#6e2a1f",
  "#d9733b",
  "#3a3530",
];
const HEIGHTS = [78, 90, 82, 94];
/** Organisation logos (white-on-dark chip). Others fall back to the organisation name. */
const ORG: Record<
  string,
  { logo?: string; name: string; invert?: boolean; badge?: boolean; bare?: boolean }
> = {
  founder: { logo: slotImage("companylogo"), name: "OrbitIQ Labs", badge: true, bare: true },
  shamantha: { logo: slotImage("sahyadri_logo"), name: "Sahyadri College", badge: true },
  karthik: { logo: "/school/logos/wipfli-badge.png", name: "Wipfli", badge: true, bare: true },
  rithvik: { logo: slotImage("novigo-logo"), name: "Novigo Solutions", badge: true, bare: true },
  shrinidhi: { logo: slotImage("creyente-logo"), name: "Creyente Infotech", badge: true },
};

function Silhouette() {
  return (
    <svg className="sc-fw__ghost" viewBox="0 0 200 260" aria-hidden>
      <circle cx="100" cy="82" r="44" />
      <path d="M10 260c0-62 40-104 90-104s90 42 90 104z" />
    </svg>
  );
}

export function FacultyCard({ p, i }: { p: Profile; i: number }) {
  const cat = FACULTY_CATEGORIES.find((c) => c.id === p.category)!;
  const verified = p.status === "verified" && Boolean(p.name);
  const cut = slotImage(`faculty-${p.id}`) ?? CUTOUTS[p.id];
  const panel = PANELS[i % PANELS.length];
  const light = panel === "#e9d8bd" || panel === "#c9a35f";
  const org = ORG[p.id]?.logo ? ORG[p.id] : undefined;
  return (
    <figure
      className={`sc-fw__card${verified ? " is-real" : " is-pending"}${light ? " is-lightpanel" : ""}`}
      style={{
        ["--panel" as string]: panel,
        ["--ph" as string]: `${HEIGHTS[i % HEIGHTS.length]}%`,
      }}
    >
      <div className="sc-fw__stage">
        <span className="sc-fw__panel" aria-hidden />
        {verified && cut ? (
          <img className="sc-fw__person" src={cut} alt={p.name} loading="lazy" />
        ) : (
          <Silhouette />
        )}
        {!verified ? <span className="sc-fw__soon">Joining the faculty</span> : null}
        <span className="sc-fw__fade" aria-hidden />
      </div>
      <figcaption>
        <b>{verified ? p.name : p.specialisation}</b>
        <span>{verified ? p.designation : cat.label}</span>
        {verified && p.specialisation ? <em>{p.specialisation}</em> : null}
        {org ? (
          <span
            className={`sc-fw__org${org.invert ? " is-invert" : ""}${org.badge ? " is-badge" : ""}`}
          >
            <img src={org.logo} alt={org.name} />
            {org.badge && !org.bare ? <small>{org.name}</small> : null}
          </span>
        ) : verified && p.organisation ? (
          <span className="sc-fw__org is-text">{p.organisation}</span>
        ) : null}
      </figcaption>
    </figure>
  );
}

export function FacultyWall({
  people,
  compact,
  five,
  start = 0,
}: {
  people: Profile[];
  compact?: boolean;
  five?: boolean;
  start?: number;
}) {
  return (
    <div className={`sc-fw${compact ? " is-compact" : ""}${five ? " is-five" : ""}`}>
      {people.map((p, i) => (
        <Reveal key={p.id} delay={i * 110} className="sc-fw__item">
          <FacultyCard p={p} i={i + start} />
        </Reveal>
      ))}
    </div>
  );
}
