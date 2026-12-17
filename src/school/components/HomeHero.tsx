import { ArrowRight } from "lucide-react";
import { mediaSrc } from "../content/media";
import { slotImage } from "../content/slots";
import { SUPPORT_PROGRAMMES, EXPERT_COLLABORATORS, type Partner } from "../content/partnerships";
import { SLink } from "./primitives";

/**
 * Homepage hero — Mesa-style layout (message left, founder preview right),
 * in the school's own dark/gold editorial theme. Preview: hero-preview.jpg.
 */
function Logos({ items }: { items: Partner[] }) {
  return (
    <ul className="sc-hh__logos">
      {items.map((p) => (
        <li key={p.name} title={p.name} className={`is-${p.mode}`}>
          <img src={p.logo} alt={p.name} loading="eager" style={{ height: p.h }} />
          {p.note ? <small>{p.note}</small> : null}
        </li>
      ))}
    </ul>
  );
}

export function HomeHero() {
  const thumb = slotImage("hero-preview") ?? mediaSrc("founderStage");

  return (
    <section className="sc-hh" aria-labelledby="sc-hh-title">
      <div className="sc-hh__bg" aria-hidden />
      <div className="sc-container sc-hh__grid">
        {/* ── Left: the message ── */}
        <div className="sc-hh__copy">
          <p className="sc-hh__kicker sc-fade-up" style={{ ["--d" as string]: "0.1s" }}>
            <span /> OrbitIQ Labs School of Applied Intelligence &amp; Research
          </p>
          <h1
            id="sc-hh-title"
            className="sc-hh__title sc-fade-up"
            style={{ ["--d" as string]: "0.2s" }}
          >
            Stop learning <i>about</i> AI.
            <br />
            <em>Start building with it.</em>
          </h1>
          <p className="sc-hh__lead sc-fade-up" style={{ ["--d" as string]: "0.35s" }}>
            Live, project-led programmes from the DeepTech lab building AI for science. You learn
            from the people who ship it, and work on real growth projects for our industry partners
            from the first month.
          </p>
          <div className="sc-btns sc-fade-up" style={{ ["--d" as string]: "0.55s" }}>
            <SLink href="/school/academics" className="sc-btn sc-btn--primary">
              Find your programme <ArrowRight aria-hidden />
            </SLink>
            <SLink href="/school/admissions#enquire" className="sc-btn sc-btn--ghost">
              Apply now <ArrowRight aria-hidden />
            </SLink>
          </div>

          <div className="sc-hh__proof sc-fade-up" style={{ ["--d" as string]: "0.7s" }}>
            <div className="sc-hh__group">
              <p>Building with programme support from</p>
              <Logos items={SUPPORT_PROGRAMMES} />
            </div>
            <div className="sc-hh__group">
              <p>Designed in collaboration with experts from</p>
              <Logos items={EXPERT_COLLABORATORS} />
            </div>
          </div>
        </div>

        {/* ── Right: founder preview (static, no play button) ── */}
        <figure className="sc-hh__film sc-fade-up" style={{ ["--d" as string]: "0.3s" }}>
          <div className="sc-hh__video">
            <img
              src={thumb}
              alt="Shetty Nihal Naveen, Founder & Chief Scientist, at the OrbitIQ Labs office"
              className="sc-hh__thumb"
              fetchPriority="high"
            />
            <span className="sc-hh__shade" aria-hidden />
            <span className="sc-hh__headline" aria-hidden>
              <b>India doesn’t</b>
              <b>need more</b>
              <b>
                spectators <i>of AI.</i>
              </b>
              <b className="is-hi">It needs builders.</b>
            </span>

            <figcaption className="sc-hh__name">
              <span className="sc-hh__name-k">Founder’s note</span>
              <b>Shetty Nihal Naveen</b>
              <small>Founder &amp; Chief Scientist · OrbitIQ Labs</small>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
