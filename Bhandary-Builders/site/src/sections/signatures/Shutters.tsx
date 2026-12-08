import { SHOPS } from "../../data/insights";
import type { Project } from "../../data/projects";

/**
 * Iniha signature: Shutters — the street-level bays with live footfall figures, showing
 * what's already trading and what's available. Each bay is a card with an icon and stats.
 */
export function Shutters({ p }: { p: Project }) {
  const icons: Record<string, string> = {
    cup: "☕",
    cross: "✚",
    atm: "💳",
    eye: "👁",
    key: "🔑",
  };

  return (
    <section className="sec sht">
      <div className="container">
        <span className="tag">
          <i>ii.</i> On the street
        </span>
        <h2 className="h2">
          Six bays, <em>five already trading.</em>
        </h2>
        <p className="lead" style={{ marginTop: "1.2rem" }}>
          {p.short} opened for business in 2022. The ground floor is shopfronts with footfall; the floors above are
          working spaces with parking, power backup and security around the clock.
        </p>
        <div className="sht__grid" style={{ marginTop: "3rem" }}>
          {SHOPS.map((s, i) => (
            <div key={i} className="sht__bay" data-r="up" style={{ ["--d" as string]: `${i * 90}ms` }}>
              <div className="sht__icon">{icons[s.icon] || "●"}</div>
              <h4>{s.k}</h4>
              <small>{s.sub}</small>
              {s.footfall ? (
                <div className="sht__foot">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <circle cx="8" cy="5" r="2.5" />
                    <path d="M8 8c-2.2 0-4 1.3-4 3v2h8v-2c0-1.7-1.8-3-4-3z" />
                  </svg>
                  ~{s.footfall}/day
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
