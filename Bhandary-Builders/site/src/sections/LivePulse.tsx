import { Link } from "react-router-dom";
import { PROJECTS, inr } from "../data/projects";
import { pulse } from "../data/insights";
import { useMemo } from "react";

/**
 * LivePulse: home-page teaser showing live stats across all projects - sold%, visits,
 * availability. Inspired by the school site's data-rich sections. Each project is a card
 * with its key numbers, drifting slightly with parallax on scroll.
 */
export function LivePulse() {
  const stats = useMemo(() => PROJECTS.map((p) => ({ p, s: pulse(p) })), []);
  const totals = useMemo(() => {
    const sold = stats.reduce((a, x) => a + x.s.sold, 0);
    const total = stats.reduce((a, x) => a + x.s.total, 0);
    const visits = stats.reduce((a, x) => a + x.s.visitsWeek, 0);
    const open = stats.reduce((a, x) => a + x.s.open, 0);
    return { sold, total, soldPct: Math.round((sold / total) * 100), visits, open };
  }, [stats]);

  return (
    <section className="sec lpls is-dark">
      <div className="container">
        <span className="tag">
          <i>iv.</i> Live pulse
        </span>
        <h2 className="h2">
          The numbers, <em>right now.</em>
        </h2>
        <div className="lpls__metrics" style={{ marginTop: "2.5rem" }}>
          <div className="lpls__metric" data-r="up">
            <b className="serif">{totals.soldPct}%</b>
            <span>Sold across five projects</span>
          </div>
          <div className="lpls__metric" data-r="up" style={{ ["--d" as string]: "110ms" }}>
            <b className="serif">{totals.visits}</b>
            <span>Site visits this week</span>
          </div>
          <div className="lpls__metric" data-r="up" style={{ ["--d" as string]: "220ms" }}>
            <b className="serif">{totals.open}</b>
            <span>Homes still open</span>
          </div>
        </div>

        <div className="lpls__projects" style={{ marginTop: "4rem" }}>
          {stats.map(({ p, s }, i) => (
            <Link
              key={p.slug}
              to={`/projects/${p.slug}`}
              className="lpls__card"
              data-r="up"
              style={{ ["--d" as string]: `${i * 90}ms` }}
            >
              <div className="lpls__card-img arch">
                <img src={p.image} alt={p.name} />
              </div>
              <div className="lpls__card-info">
                <small>{p.area}</small>
                <h3>{p.short}</h3>
                <div className="lpls__card-stats">
                  <span>
                    <b>{s.soldPct}%</b> sold
                  </span>
                  <span>
                    <b>{s.open}</b> open
                  </span>
                  <span>from {inr(Math.min(...p.units.map((u) => u.price)))}</span>
                </div>
                <div className="lpls__card-bar">
                  <div className="lpls__card-bar-fill" style={{ width: `${s.soldPct}%` }} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
