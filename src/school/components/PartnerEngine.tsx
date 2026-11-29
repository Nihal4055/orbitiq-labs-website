import { useState } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { PARTNER_CONTRAST, PARTNER_EXAMPLE, PARTNER_LOOP, SQUADS } from "../content/partnerModel";
import { programmeBySlug } from "../content/programmes";
import { useSeen } from "./about/AboutParts";
import { SLink } from "./primitives";

/**
 * Industry Partner Studio: how every learner works on live growth briefs for
 * OrbitIQ's partner businesses. Prefix .pe-. Styles in styles/partner.css.
 */
const pad = (n: number) => String(n).padStart(2, "0");

function GrowthBoard({ i }: { i: number }) {
  const s = SQUADS[i];
  const max = Math.max(...s.curve);
  const pts = s.curve.map((v, k) => [
    Math.round((k / (s.curve.length - 1)) * 300),
    Math.round(110 - (v / max) * 92),
  ]);
  const line = pts.map((p) => p.join(",")).join(" ");
  const area = `0,120 ${line} 300,120`;
  const down = s.curve[s.curve.length - 1] < s.curve[0];
  const change = Math.round(
    (Math.abs(s.curve[s.curve.length - 1] - s.curve[0]) / s.curve[0]) * 100,
  );
  return (
    <div className="pe-board" style={{ ["--c" as string]: s.colour }} aria-live="polite">
      <header>
        <span className="pe-board__dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <b>{PARTNER_EXAMPLE.name} · growth board</b>
        <span>example</span>
      </header>
      <div className="pe-board__body" key={s.id}>
        <div className="pe-board__top">
          <div>
            <small>Squad</small>
            <h3>{s.name}</h3>
          </div>
          <span className="pe-board__delta">
            {down ? "▼" : "▲"} {change}%<small>{down ? "lower cost" : "over 8 weeks"}</small>
          </span>
        </div>
        <svg viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden>
          {[30, 60, 90].map((y) => (
            <line key={y} x1="0" x2="300" y1={y} y2={y} className="g" />
          ))}
          <polygon points={area} className="a" />
          <polyline points={line} className="l" pathLength={1} />
          {pts.map(([x, y], k) => (
            <circle key={k} cx={x} cy={y} r="4" style={{ ["--k" as string]: k }} />
          ))}
        </svg>
        <p className="pe-board__metric">{s.metric}</p>
        <ul className="pe-board__ships">
          {s.ships.map((x, k) => (
            <li key={x} style={{ ["--k" as string]: k }}>
              <Check aria-hidden /> {x}
            </li>
          ))}
        </ul>
        <div className="pe-board__from">
          <small>Usually led by learners from</small>
          {s.from.map((slug) => {
            const p = programmeBySlug(slug);
            return p ? (
              <SLink key={slug} href={`/school/programmes/${slug}`}>
                {p.title.replace(/^(Undergraduate |Professional |Executive )?Programme in /, "")}
              </SLink>
            ) : null;
          })}
        </div>
      </div>
    </div>
  );
}

export function PartnerEngine({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [i, setI] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <section className={`pe is-${tone}`} id="industry-partners" aria-labelledby="pe-h">
      <div ref={ref} className={`sc-container pe-in${seen ? " is-in" : ""}`}>
        <div className="pe-head">
          <div>
            <span className="pe-k">Industry Partner Studio</span>
            <h2 id="pe-h" className="pe-h2">
              Your first client arrives <em>in month one.</em>
            </h2>
          </div>
          <p>
            OrbitIQ works with industry partners who need to grow. From your first month, you join a
            squad that builds their website, shapes their brand and portfolio, runs their social
            media, ads and marketing, analyses their data and develops their products and AI. The
            partner grows with your work, and in return supports the school through sponsorship,
            investment and new projects.
          </p>
        </div>

        <div className="pe-grid">
          <div className="pe-left">
            <article className="pe-brief">
              <span className="pe-brief__stk">Example brief</span>
              <small>{PARTNER_EXAMPLE.sector}</small>
              <h3>{PARTNER_EXAMPLE.name}</h3>
              <p>{PARTNER_EXAMPLE.brief}</p>
              <ul>
                {PARTNER_EXAMPLE.goals.map((g) => (
                  <li key={g}>
                    <span aria-hidden>◎</span>
                    {g}
                  </li>
                ))}
              </ul>
            </article>
            <div className="pe-squads" role="tablist" aria-label="Squads">
              {SQUADS.map((s, k) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={k === i}
                  className={k === i ? "is-on" : undefined}
                  style={{ ["--c" as string]: s.colour, ["--k" as string]: k }}
                  onClick={() => setI(k)}
                  onMouseEnter={() => setI(k)}
                >
                  <span>{pad(k + 1)}</span>
                  {s.name}
                </button>
              ))}
            </div>
          </div>
          <GrowthBoard i={i} />
        </div>

        <ol className="pe-loop">
          {PARTNER_LOOP.map((s, k) => (
            <li key={s.k} style={{ ["--k" as string]: k }}>
              <span className="pe-loop__n">{pad(k + 1)}</span>
              <b>{s.k}</b>
              <p>{s.body}</p>
            </li>
          ))}
          <span className="pe-loop__ret" aria-hidden>
            ↺ the next cohort starts with more briefs
          </span>
        </ol>

        <div className="pe-vs">
          {PARTNER_CONTRAST.map((c, k) => (
            <div key={c.k} className={k ? "is-us" : "is-them"}>
              <b>{c.k}</b>
              <ul>
                {c.v.map((x) => (
                  <li key={x}>
                    {k ? <Check aria-hidden /> : <X aria-hidden />}
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="pe-vs__cta">
            <p>
              Every 4-month and 12-month programme includes partner work. Businesses can also
              bring a brief.
            </p>
            <SLink href="/school/admissions#apply" className="sc-btn sc-btn--primary">
              Apply now <ArrowRight aria-hidden />
            </SLink>
            <SLink href="/school/enterprise#enquire" className="sc-btn sc-btn--ghost">
              Become a partner <ArrowRight aria-hidden />
            </SLink>
          </div>
        </div>
      </div>
    </section>
  );
}
