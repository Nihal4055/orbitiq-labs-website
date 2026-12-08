import { useState } from "react";
import { Folder } from "../components/bits";
import { PROJECTS } from "../data/projects";
import { Icon } from "../motion/kit";
import { LeadForm } from "../ui/LeadForm";

/** One folder per project: renders, plans and the brochure. Pulling out the brochure asks for a number. */
export function Brochures() {
  const [want, setWant] = useState<string | null>(null);
  return (
    <section className="sec br" id="brochures" data-arjun="Want a brochure on WhatsApp instead? Just ask me.">
      <div className="container br__head">
        <span className="tag">
          <i>ix.</i> Take it home
        </span>
        <h2 className="h2">
          Every plan, <em>in its folder.</em>
        </h2>
      </div>
      <div className="br__grid">
        {PROJECTS.map((p, i) => (
          <div key={p.slug} className="br__cell" style={{ ["--d" as string]: `${i * 90}ms` }} data-r="up">
            <Folder
              color={p.accent}
              label={p.short}
              theme="light"
              size={1}
              items={[
                { image: p.image, title: `${p.name} · render` },
                ...p.plans.slice(0, 2).map((pl) => ({ image: pl.src, title: `${pl.title} · ${pl.note}` })),
                { title: `${p.name} brochure`, description: "Plans, specifications, pricing" },
              ].slice(0, 4)}
              onItemClick={(item: { title?: string }) => item.title?.includes("brochure") && setWant(p.name)}
            />
            <span className="br__n serif">{["i", "ii", "iii", "iv", "v"][i]}.</span>
            <b>{p.name}</b>
            <button type="button" className="ln" onClick={() => setWant(p.name)}>
              Get the brochure <Icon name="down" />
            </button>
          </div>
        ))}
      </div>
      {want ? (
        <div className="modal" role="dialog" aria-modal="true" aria-label={`${want} brochure`} onClick={() => setWant(null)}>
          <div className="modal__in" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal__x" aria-label="Close" onClick={() => setWant(null)}>
              <Icon name="close" />
            </button>
            <span className="tag">
              <i>✦</i> Brochure
            </span>
            <h3>{want}</h3>
            <p>Leave a number and the brochure comes to you on WhatsApp.</p>
            <LeadForm kind="Brochure request" project={want} cta="Send me the brochure" />
          </div>
        </div>
      ) : null}
    </section>
  );
}
