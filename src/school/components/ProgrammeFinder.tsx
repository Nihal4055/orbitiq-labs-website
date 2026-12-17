import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { DIVISIONS, type DurationBucket } from "../content/divisions";
import {
  ADMISSION_LABEL,
  BACKGROUNDS,
  INTERESTS,
  OBJECTIVES,
  PROGRAMMES,
  STAGES,
  formatsFor,
  type AdmissionStatus,
  type Background,
  type Interest,
  type Objective,
  type Stage,
} from "../content/programmes";
import { ProgrammeRow } from "./Cards";
import { SakugaRadio, SakugaSlider } from "./Sakuga";

/** Shortest duration of a format, in months ("12 weeks" → 3, "6–10 weeks" → 1.5). */
function minMonths(d: string) {
  const m = d.match(/(\d+(?:\.\d+)?)/);
  if (!m) return 99;
  const n = parseFloat(m[1]);
  return /week/i.test(d) ? n / 4.345 : n;
}

const DURATIONS: Record<DurationBucket, string> = {
  short: "4 months",
  medium: "12 months",
  long: "12 months",
};

const ALL_FORMATS = Array.from(
  new Map(DIVISIONS.flatMap((d) => d.formats).map((f) => [f.id, f])).values(),
);

type Filters = {
  q: string;
  stage: Stage | "";
  background: Background | "";
  interest: Interest | "";
  maxMonths: number;
  objective: Objective | "";
  format: string;
  admission: AdmissionStatus | "";
};
const EMPTY: Filters = {
  q: "",
  stage: "",
  background: "",
  interest: "",
  maxMonths: 12,
  objective: "",
  format: "",
  admission: "",
};

/** Plain-language aliases so "BCom" or "biology" find the right programmes. */
const ALIASES: Record<string, string[]> = {
  bcom: ["commerce", "business-finance"],
  commerce: ["commerce"],
  bba: ["business"],
  ba: ["arts", "psychology", "business-finance"],
  bsc: ["science"],
  biology: ["biology", "life-sciences"],
  btech: ["engineering"],
  be: ["engineering"],
  bca: ["computing"],
  bpharm: ["pharmacy-medicine", "life-sciences"],
  phd: ["doctoral", "research"],
  doctoral: ["doctoral", "research"],
  geography: ["geography-earth"],
  psychology: ["psychology"],
  finance: ["business-finance"],
  fintech: ["business-finance"],
};

export function ProgrammeFinder({ initial }: { initial?: Partial<Filters> }) {
  const [f, setF] = useState<Filters>({ ...EMPTY, ...initial });
  const set = <K extends keyof Filters>(k: K, v: Filters[K]) => setF((s) => ({ ...s, [k]: v }));

  const results = useMemo(() => {
    const terms = f.q.toLowerCase().split(/\s+/).filter(Boolean);
    return PROGRAMMES.filter((p) => {
      if (f.stage && !p.stages.includes(f.stage)) return false;
      if (f.background && !(p.backgrounds.includes(f.background) || p.backgrounds.includes("any")))
        return false;
      if (f.interest && !p.interests.includes(f.interest)) return false;
      if (f.objective && !p.objectives.includes(f.objective)) return false;
      if (f.admission && p.admission !== f.admission) return false;
      const fm = formatsFor(p);
      if (f.maxMonths < 12 && !fm.some((x) => minMonths(x.duration) <= f.maxMonths)) return false;
      if (f.format && !fm.some((x) => x.id === f.format)) return false;
      if (terms.length) {
        const hay = [
          p.title,
          p.short,
          p.whoShouldApply,
          p.prerequisites,
          ...p.areas,
          ...p.careers,
          ...p.backgrounds,
          ...p.interests,
          ...p.stages,
        ]
          .join(" ")
          .toLowerCase();
        return terms.every(
          (t) => hay.includes(t) || (ALIASES[t] ?? []).some((a) => hay.includes(a)),
        );
      }
      return true;
    });
  }, [f]);

  const active = (Object.keys(f) as (keyof Filters)[]).filter((k) =>
    k === "maxMonths" ? f.maxMonths < 12 : f[k],
  ).length;
  const grouped = DIVISIONS.map((d) => ({
    d,
    items: results.filter((p) => p.division === d.slug),
  })).filter((g) => g.items.length);

  return (
    <div className="sc-finder">
      <div className="sc-finder__panel" role="search" aria-label="Programme finder filters">
        <div className="sc-search">
          <Search aria-hidden />
          <label htmlFor="sc-finder-q" className="sc-visually-hidden">
            Search programmes
          </label>
          <input
            id="sc-finder-q"
            type="search"
            placeholder="Try “BCom”, “biology”, “robotics”…"
            value={f.q}
            onChange={(e) => set("q", e.target.value)}
          />
        </div>

        <div className="sc-filter sc-filter--sk">
          <span className="sc-filter__lab">Educational stage</span>
          <SakugaRadio
            label="Educational stage"
            value={f.stage || "any"}
            onChange={(v) => set("stage", (v === "any" ? "" : v) as Stage | "")}
            options={[
              { value: "any", label: "Any stage" },
              ...(Object.keys(STAGES) as Stage[]).map((s) => ({ value: s, label: STAGES[s] })),
            ]}
          />
        </div>

        <Select
          id="bg"
          label="Academic background"
          value={f.background}
          onChange={(v) => set("background", v as Background)}
          options={BACKGROUNDS}
        />
        <Select
          id="int"
          label="Subject interest"
          value={f.interest}
          onChange={(v) => set("interest", v as Interest)}
          options={INTERESTS}
        />
        <Select
          id="obj"
          label="Professional objective"
          value={f.objective}
          onChange={(v) => set("objective", v as Objective)}
          options={OBJECTIVES}
        />
        <div className="sc-filter sc-filter--sk">
          <span className="sc-filter__lab">
            Maximum duration · {f.maxMonths >= 12 ? "any" : `${f.maxMonths} months`}
          </span>
          <SakugaSlider
            label="Maximum programme duration"
            min={4}
            max={12}
            unit=" mo"
            value={f.maxMonths}
            onChange={(v) => set("maxMonths", v)}
          />
        </div>
        <Select
          id="fmt"
          label="Programme format"
          value={f.format}
          onChange={(v) => set("format", v)}
          options={Object.fromEntries(ALL_FORMATS.map((x) => [x.id, `${x.name} (${x.duration})`]))}
        />
        <Select
          id="adm"
          label="Admission status"
          value={f.admission}
          onChange={(v) => set("admission", v as AdmissionStatus)}
          options={Object.fromEntries(
            Array.from(new Set(PROGRAMMES.map((p) => p.admission))).map((a) => [
              a,
              ADMISSION_LABEL[a],
            ]),
          )}
        />
        <p className="sc-small" style={{ margin: 0 }}>
          Every programme runs live online in a 4-month (₹4,999) or 12-month (₹14,999) format for the
          founding cohort, with a live industry-partner project.
        </p>
      </div>

      <div>
        <div className="sc-finder__summary" aria-live="polite">
          <span>
            <strong>{results.length}</strong> of {PROGRAMMES.length} programmes
          </span>
          {active ? (
            <button type="button" className="sc-chip" onClick={() => setF(EMPTY)}>
              <X aria-hidden style={{ width: 12, height: 12, display: "inline", marginRight: 4 }} />
              Clear {active} filter{active > 1 ? "s" : ""}
            </button>
          ) : null}
        </div>
        {grouped.length === 0 ? (
          <div className="sc-empty" style={{ marginTop: "2rem" }}>
            <h3 className="sc-h4">No programme matches every filter.</h3>
            <p style={{ margin: 0 }}>
              Try removing a filter. Many programmes welcome learners from any background.
            </p>
          </div>
        ) : (
          grouped.map(({ d, items }) => (
            <div key={d.slug}>
              <p className="sc-finder__group-title">
                <span>{d.n}</span>
                {d.name} · {items.length}
              </p>
              <div>
                {items.map((p) => (
                  <ProgrammeRow key={p.slug} p={p} showDivision={false} />
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function Select({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: Record<string, string>;
}) {
  return (
    <div className="sc-filter">
      <label htmlFor={`sc-f-${id}`}>{label}</label>
      <select
        id={`sc-f-${id}`}
        className="sc-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Any</option>
        {Object.entries(options).map(([k, v]) => (
          <option key={k} value={k}>
            {v}
          </option>
        ))}
      </select>
    </div>
  );
}
