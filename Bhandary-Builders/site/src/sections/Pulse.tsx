import { useMemo } from "react";
import { inventory, priceHistory, progress, pulse, shapeOf, type Flat } from "../data/insights";
import { inr, type Project } from "../data/projects";

/**
 * Pulse: live-feeling data visuals for project pages. Three cards: availability stacking
 * plan (floor by floor, units colored by state), price trend 2019–2029 with projection,
 * and construction progress with milestone steps.
 */
export function Pulse({ p }: { p: Project }) {
  const inv = useMemo(() => inventory(p), [p.slug]);
  const shape = shapeOf(p);
  const hist = useMemo(() => priceHistory(p), [p.slug]);
  const prog = useMemo(() => progress(p), [p.slug]);
  const stats = useMemo(() => pulse(p), [p.slug]);

  // group flats by floor
  const floors = useMemo(() => {
    const out: { f: number; units: Flat[] }[] = [];
    for (let f = shape.floors - 1; f >= 0; f--) {
      out.push({ f, units: inv.filter((x) => x.floor === f) });
    }
    return out;
  }, [inv, shape]);

  // price chart: 320×180 viewBox
  const chartPath = useMemo(() => {
    const W = 320;
    const H = 180;
    const pad = 20;
    const minV = Math.min(...hist.map((h) => h.v)) * 0.95;
    const maxV = Math.max(...hist.map((h) => h.v)) * 1.05;
    const pts = hist.map((h, i) => {
      const x = pad + ((W - pad * 2) * i) / (hist.length - 1);
      const y = H - pad - ((H - pad * 2) * (h.v - minV)) / (maxV - minV);
      return [x, y];
    });
    const solid = pts.filter((_, i) => !hist[i].proj);
    const dashed = pts.filter((_, i) => hist[i].proj || (i > 0 && hist[i - 1].proj));
    const pathSolid = solid.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
    const pathDashed =
      dashed.length > 1
        ? dashed.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ")
        : "";
    return { solid: pathSolid, dashed: pathDashed, minV, maxV, pts };
  }, [hist]);

  return (
    <section className="sec pls" data-arjun={`Want to know how many ${p.kind === "Commercial" ? "shops" : "homes"} are still open? Ask me.`}>
      <div className="container">
        <span className="tag">
          <i>vii.</i> Pulse
        </span>
        <h2 className="h2">
          The numbers, <em>live.</em>
        </h2>
        <div className="pls__grid" style={{ marginTop: "3rem" }}>
          {/* Availability stacking plan */}
          <div className="pls__card" data-r="up">
            <h3>Availability</h3>
            <div className="pls__stacking">
              {floors.map((fl) => (
                <div key={fl.f} className="pls__floor">
                  <span className="pls__floor-n">{fl.f === 0 ? "G" : fl.f}</span>
                  <div className="pls__floor-units">
                    {fl.units.map((u) => (
                      <div key={u.id} className={`pls__unit is-${u.state}`} title={`${u.id} · ${u.u.type} · ${inr(u.price)} · ${u.state}`} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="pls__legend">
              <span>
                <i style={{ background: "var(--mute)" }} />
                Sold ({stats.sold})
              </span>
              <span>
                <i style={{ background: "var(--brass)" }} />
                Held ({stats.held})
              </span>
              <span>
                <i style={{ background: "var(--sea-2)" }} />
                Open ({stats.open})
              </span>
            </div>
          </div>

          {/* Price trend */}
          <div className="pls__card" data-r="up" style={{ ["--d" as string]: "110ms" }}>
            <h3>Price trend</h3>
            <div className="pls__chart">
              <svg viewBox="0 0 320 180">
                <line x1="20" y1="160" x2="300" y2="160" className="pls__chart-axis" />
                <line x1="20" y1="20" x2="20" y2="160" className="pls__chart-axis" />
                <path d={chartPath.solid} className="pls__chart-line" />
                {chartPath.dashed ? <path d={chartPath.dashed} className="pls__chart-line pls__chart-proj" /> : null}
                {chartPath.pts.map((pt, i) => {
                  const h = hist[i];
                  if (i % 3 !== 0 && i !== hist.length - 1) return null;
                  return (
                    <g key={i}>
                      <circle cx={pt[0]} cy={pt[1]} r="3" fill={h.proj ? "var(--mute)" : "var(--sea)"} />
                      <text x={pt[0]} y="175" className="pls__chart-label">
                        {h.y}
                      </text>
                    </g>
                  );
                })}
                <text x="10" y="15" className="pls__chart-label" textAnchor="end">
                  ₹{Math.round(chartPath.maxV / 1000)}k
                </text>
                <text x="10" y="165" className="pls__chart-label" textAnchor="end">
                  ₹{Math.round(chartPath.minV / 1000)}k
                </text>
              </svg>
            </div>
            <p style={{ fontSize: "0.82rem", color: "var(--mute)", marginTop: "0.8rem" }}>
              Average ₹/sqft in the micro-market. {hist.find((h) => h.y === 2026)!.v > hist[0].v ? `Up ${stats.growth}% since 2019.` : ""} Dashed line is projection.
            </p>
          </div>

          {/* Progress */}
          <div className="pls__card" data-r="up" style={{ ["--d" as string]: "220ms" }}>
            <h3>Progress</h3>
            <div className="pls__progress">
              <div className="pls__bar">
                <div className="pls__bar-fill" style={{ width: `${prog.pct}%` }} />
                <div className="pls__bar-label">{prog.pct}% complete</div>
              </div>
              <div className="pls__steps">
                {prog.steps.map((step, i) => (
                  <div key={i} className={`pls__step${step.done === 1 ? " is-done" : step.done > 0 ? " is-active" : ""}`}>
                    <b>{step.k}</b>
                    <small>{step.when}</small>
                    {step.done > 0 && step.done < 1 ? <small>{Math.round(step.done * 100)}%</small> : null}
                  </div>
                ))}
              </div>
              <p style={{ fontSize: "0.82rem", color: "var(--mute)", marginTop: "1rem" }}>{prog.handover}</p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: "2rem", display: "flex", flexWrap: "wrap", gap: "2rem", fontSize: "0.9rem", color: "var(--mute)" }}>
          <span>
            <b style={{ color: "var(--ink)", fontSize: "1.4rem" }}>{stats.visitsWeek}</b> site visits this week
          </span>
          {stats.families > 0 ? (
            <span>
              <b style={{ color: "var(--ink)", fontSize: "1.4rem" }}>{stats.families}</b> families living here
            </span>
          ) : null}
          {p.kind !== "Apartment" ? (
            <span>
              <b style={{ color: "var(--ink)", fontSize: "1.4rem" }}>{stats.rentYield.toFixed(1)}%</b> rental yield
            </span>
          ) : null}
        </div>
      </div>
    </section>
  );
}
