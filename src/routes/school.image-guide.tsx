import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { media, mediaDef, mediaSrc, type MediaKey } from "@/school/content/media";
import { DIVISIONS } from "@/school/content/divisions";
import { PROGRAMMES } from "@/school/content/programmes";
import { allFeatureSlots, divisionSlot, programmeSlot } from "@/school/content/visual";
import { resolveSlot, slotFilled, ratioSize, type SlotDef } from "@/school/content/slots";
import { Eyebrow, Notice } from "@/school/components/primitives";

/** Internal editor page: every image/video slot, its brief and status. Not linked from navigation. */
export const Route = createFileRoute("/school/image-guide")({
  head: () => ({
    meta: [
      { title: "Image guide — OrbitIQ School (internal)" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Guide,
});

type Row = SlotDef & { src: string; filled: boolean; supplied?: boolean };

export function guideGroups(): { title: string; rows: Row[] }[] {
  const toRow = (d: SlotDef, src?: string, supplied?: boolean): Row => ({
    ...d,
    src: src ?? resolveSlot(d),
    filled: slotFilled(d.id),
    supplied,
  });
  const keys = Object.keys(media) as MediaKey[];
  const uniq = (rows: Row[]) => rows.filter((r, i) => rows.findIndex((x) => x.id === r.id) === i);
  return [
    {
      title: "Supplied OrbitIQ photographs (replace optionally)",
      rows: keys.filter((k) => media[k].src).map((k) => toRow(mediaDef(k), mediaSrc(k), true)),
    },
    {
      title: "Thematic images (used across many pages)",
      rows: keys.filter((k) => !media[k].src).map((k) => toRow(mediaDef(k))),
    },
    { title: "Division images", rows: DIVISIONS.map((d) => toRow(divisionSlot(d))) },
    {
      title: "Programme images (one per programme)",
      rows: PROGRAMMES.map((p) => toRow(programmeSlot(p))),
    },
    {
      title: "Story reels, social posts, galleries, strips & magazines",
      rows: uniq(allFeatureSlots().map((d) => toRow(d))),
    },
  ];
}

function Guide() {
  const groups = guideGroups();
  const [onlyMissing, setOnlyMissing] = useState(false);
  const total = groups.reduce((a, g) => a + g.rows.filter((r) => !r.supplied).length, 0);
  const filled = groups.reduce(
    (a, g) => a + g.rows.filter((r) => !r.supplied && r.filled).length,
    0,
  );
  return (
    <section
      className="sc-section sc-light"
      style={{ paddingTop: "calc(var(--sc-header-h) + 3rem)" }}
    >
      <div className="sc-container">
        <Eyebrow>Internal · editors only</Eyebrow>
        <h1 className="sc-h1" style={{ margin: "1rem 0" }}>
          Image & video <em>guide.</em>
        </h1>
        <p className="sc-lead">
          {filled} of {total} slots filled. Save a file named <code>&lt;slot-id&gt;.jpg</code> (or{" "}
          <code>.mp4</code> for video slots) in <code>src/school/assets/slots/</code> and it appears
          everywhere that slot is used.
        </p>
        <div style={{ margin: "2rem 0" }}>
          <Notice>
            This page is not linked from the site and is marked noindex. Remove the route before
            launch if you prefer.
          </Notice>
        </div>
        <button
          type="button"
          className="sc-chip"
          aria-pressed={onlyMissing}
          onClick={() => setOnlyMissing((v) => !v)}
        >
          Show only missing
        </button>
        {groups.map((g) => {
          const rows = g.rows.filter((r) => !onlyMissing || (!r.filled && !r.supplied));
          if (!rows.length) return null;
          return (
            <div key={g.title} style={{ marginTop: "4rem" }}>
              <h2 className="sc-h3" style={{ marginBottom: "1.5rem" }}>
                {g.title} <span className="sc-small">({rows.length})</span>
              </h2>
              <div className="sc-guide">
                {rows.map((r) => {
                  const [w, h] = ratioSize(r.ratio);
                  return (
                    <article key={r.id} className="sc-guide__item">
                      <img src={r.src} alt="" loading="lazy" />
                      <div>
                        <code>
                          {r.id}.{r.video ? "mp4 (+ .jpg poster)" : "jpg"}
                        </code>
                        <b>{r.title}</b>
                        <span>{r.brief}</span>
                        <span className="sc-small">
                          {r.ratio} · {w}×{h}px · {r.where}
                        </span>
                        <span
                          className={`sc-status ${r.filled || r.supplied ? "sc-status--verified" : ""}`}
                        >
                          {r.filled ? "Filled" : r.supplied ? "Supplied photo" : "Missing"}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
