import type { Project } from "../../data/projects";

/**
 * Patla Garden signature: Unpack — three "boxes" you open when you move in. No waiting,
 * no changes: what you walk through is what you buy. Each box is a benefit of ready-to-occupy.
 */
export function Unpack({ p }: { p: Project }) {
  const boxes = [
    {
      icon: "🏠",
      title: "Walk through before you buy",
      list: [
        "No drawings, no renders",
        "The finish is what you see",
        "Floor plan already built",
        "All rooms accessible",
      ],
    },
    {
      icon: "🔑",
      title: "Move in this month",
      list: [
        "Handover within weeks",
        "No construction wait",
        "Electricity connected",
        "Water and gas ready",
      ],
    },
    {
      icon: "✓",
      title: "Nothing will change",
      list: [
        "No design revisions",
        "No material substitutions",
        "No timeline shifts",
        "RERA delivery complete",
      ],
    },
  ];

  return (
    <section className="sec upk">
      <div className="container">
        <span className="tag">
          <i>ii.</i> Ready to occupy
        </span>
        <h2 className="h2">
          No waiting. <em>What you see is what you buy.</em>
        </h2>
        <p className="lead" style={{ marginTop: "1.2rem" }}>
          {p.short} is finished and occupied. Walk through the flat you're buying, check the finish, see the view,
          measure the rooms. No allowances for what might change on site: the building is already here.
        </p>
        <div className="upk__boxes">
          {boxes.map((box, i) => (
            <div key={i} className="upk__box" data-r="up" style={{ ["--d" as string]: `${i * 110}ms` }}>
              <div className="upk__box-icon">{box.icon}</div>
              <h4>{box.title}</h4>
              <ul>
                {box.list.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
