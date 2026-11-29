import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/school/lib/seo";
import { EDITORIAL } from "@/school/content/publications";
import {
  ArrowLink,
  Eyebrow,
  Notice,
  PageHero,
  Reveal,
  SectionHead,
} from "@/school/components/primitives";
import { PublicationCard } from "@/school/components/Cards";
import { NewsletterForm } from "@/school/components/Forms";

export const Route = createFileRoute("/school/publications/")({
  head: () =>
    seo(
      "Magazines, Newsletters & Publications",
      "The Frontier Review, OrbitIQ Research Notes, Frontier Signals and the Student Edition: the editorial properties of OrbitIQ School.",
      "/publications",
    ),
  component: Publications,
});

function Publications() {
  const mag = EDITORIAL[0];
  return (
    <>
      <PageHero
        image="scholar"
        crumbs={[{ label: "Publications" }]}
        eyebrow="Magazines, newsletters & publications"
        title={
          <>
            An editorial voice <em>for applied intelligence.</em>
          </>
        }
        lead="Four editorial properties for ideas, research notes, signals from the frontier and student writing."
      />
      <section className="sc-section sc-ivory">
        <div className="sc-container">
          
          <div className="sc-grid sc-grid--4" style={{ marginTop: "4rem" }}>
            {EDITORIAL.map((e, i) => (
              <Reveal key={e.slug} delay={i * 80}>
                <PublicationCard e={e} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="sc-section sc-dark">
        <div className="sc-container">
          <SectionHead
            split
            eyebrow={`${mag.kind} · ${mag.cadence}`}
            title={
              <>
                The Frontier <em>Review.</em>
              </>
            }
            lead={mag.description}
          >
            <ArrowLink href={`/school/publications/${mag.slug}`}>About the magazine</ArrowLink>
          </SectionHead>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem 2rem" }}>
            {mag.sections.map((s, i) => (
              <span key={s} className="sc-h3" style={{ fontWeight: 400 }}>
                {i % 2 ? <em>{s}</em> : s}
              </span>
            ))}
          </div>
        </div>
      </section>
      <section className="sc-section sc-light" id="newsletter">
        <div className="sc-container">
          <div className="sc-split sc-split--center">
            <div>
              <Eyebrow>Frontier Signals · newsletter</Eyebrow>
              <h2 className="sc-h2" style={{ marginTop: "1.25rem" }}>
                Significant developments, <em>once a month.</em>
              </h2>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
