import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { seo } from "@/school/lib/seo";
import { PageFeedback } from "@/school/components/Engage";
import { programmeSlot } from "@/school/content/visual";
import { resolveSlot } from "@/school/content/slots";
import { PanelAccordion } from "@/school/components/PageFx";
import { RibbonRoadmap } from "@/school/components/RibbonRoadmap";
import { DIVISIONS, divisionBySlug } from "@/school/content/divisions";
import { LEGACY_DIVISION_SLUGS, programmesByDivision } from "@/school/content/programmes";
import { DISCLOSURE } from "@/school/content/institution";
import { CTABand, SLink } from "@/school/components/primitives";
import { FAQ } from "@/school/components/Interactive";
import { img } from "@/school/components/about/AboutParts";
import {
  AssessPop,
  DivisionHero,
  FactCards,
  FormatGauges,
  Head,
  InkIntro,
  NextDivision,
  PracticePanels,
  nice,
} from "@/school/components/academics/AcadParts";

export const Route = createFileRoute("/school/academics/$division")({
  loader: ({ params }) => {
    const division = divisionBySlug(params.division);
    if (!division) {
      const moved = LEGACY_DIVISION_SLUGS[params.division];
      if (moved) throw redirect({ to: "/school/academics/$division", params: { division: moved } });
      throw notFound();
    }
    return { slug: division.slug };
  },
  head: ({ loaderData }) => {
    const d = loaderData ? divisionBySlug(loaderData.slug) : undefined;
    return d
      ? seo(d.name, `${d.purpose} ${d.audience}.`, `/academics/${d.slug}`)
      : seo("Academics", "Academic divisions");
  },
  component: DivisionPage,
});

const PRACTICE_IMG: Record<string, [string, string]> = {
  futurelab: ["build", "experiment"],
  "frontier-launchpad": ["experiment", "story-home-2"],
  "undergraduate-professional": ["learn", "strip-community-3"],
  "research-discovery": ["research_methodology", "story-home-4"],
  "executive-enterprise": ["apply", "closing"],
};

function DivisionPage() {
  const { slug } = Route.useLoaderData();
  const d = divisionBySlug(slug)!;
  const programmes = programmesByDivision(d.slug);
  const idx = DIVISIONS.findIndex((x) => x.slug === d.slug);
  const next = DIVISIONS[(idx + 1) % DIVISIONS.length];
  const [imA, imB] = PRACTICE_IMG[d.slug] ?? ["learn", "build"];

  return (
    <div className="ab dv sc-noar" key={d.slug}>
      <DivisionHero d={d} count={programmes.length} programmes={programmes} all={DIVISIONS} />

      <div className="ab-marquee" aria-hidden>
        <div>
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={i}>
              {programmes
                .map((p) =>
                  p.title.replace(
                    /^(Undergraduate|Graduate|Executive|Professional) Programme in |^Programme in /,
                    "",
                  ),
                )
                .join("  ✦  ")}
              {"  ✦  "}
            </span>
          ))}
        </div>
      </div>

      <section className="ab-paper ab-pad" id="who">
        <div className="sc-container">
          <span className="ab-label">Who it is for</span>
          <InkIntro text={d.intro[0]} detail={d.audienceDetail} />
          {d.intro[1] ? <p className="dv-ink__more">{d.intro[1]}</p> : null}
          <FactCards
            items={[
              { k: "Delivery", v: d.delivery },
              { k: "Eligibility", v: d.eligibility },
              {
                k: "Certificate",
                v: "Institution-issued programme certificate. Not a university degree.",
              },
            ]}
          />
        </div>
      </section>

      <section className="ab-dark ab-pad" id="programmes">
        <div className="sc-container">
          <Head
            light
            label={`${programmes.length} programmes`}
            title={
              <>
                Programmes in <em>{nice(d.shortName)}.</em>
              </>
            }
            aside="Every programme runs in a 4-month and a 12-month format with a live industry-partner project. Hover a panel to open it."
          />
          <PanelAccordion
            panels={programmes.map((p) => ({
              id: p.slug,
              title: p.title,
              short: p.short,
              tag: p.areas.slice(0, 2).join(" · "),
              image: resolveSlot(programmeSlot(p)),
              href: `/school/programmes/${p.slug}`,
            }))}
          />
        </div>
      </section>

      <section className="ab-ivory ab-pad" id="structure">
        <div className="sc-container">
          <Head
            label="Programme structure"
            title={
              <>
                {d.structure
                  .slice(0, -1)
                  .map((s) => s.phase)
                  .join(" → ")}{" "}
                → <em>{d.structure[d.structure.length - 1].phase}.</em>
              </>
            }
            aside="Follow the ribbon through the phases every programme in this division moves through."
          />
          <RibbonRoadmap
            palette={["#c9a35f", "#e8553a", "#6e2a1f"]}
            stages={d.structure.map((s, i) => ({
              label: `Phase ${i + 1}`,
              goal: s.phase,
              paragraphs: [s.body],
            }))}
          />
        </div>
      </section>

      <section className="ab-dark ab-pad" id="formats">
        <div className="sc-container">
          <Head
            light
            label="Formats & duration"
            title={
              <>
                How the programme <em>is shaped.</em>
              </>
            }
            aside="Each ring is drawn against 12 months. Founding-cohort fees are shown on every format."
          />
          <FormatGauges formats={d.formats} />
        </div>
      </section>

      <section className="ab-paper ab-pad" id="practice">
        <div className="sc-container">
          <Head
            label="Applied learning & mentorship"
            title={
              <>
                Made by hand, <em>reviewed by people who practise.</em>
              </>
            }
          />
          <PracticePanels
            items={[
              { k: "Applied learning", text: d.appliedLearning, image: img(imA) },
              { k: "Mentorship", text: d.mentorship, image: img(imB) },
            ]}
          />
        </div>
      </section>

      <section className="ab-ivory ab-pad" id="assessment">
        <div className="sc-container">
          <Head
            label="Assessment"
            title={
              <>
                How learners <em>are assessed.</em>
              </>
            }
          />
          <AssessPop items={d.assessment} />
          {d.slug === "executive-enterprise" ? (
            <p className="dv-note">
              Organisations can commission customised programmes.{" "}
              <SLink href="/school/enterprise#enquire" className="sc-link">
                Enterprise enquiries
              </SLink>
            </p>
          ) : null}
          {d.slug === "research-discovery" || d.slug === "undergraduate-professional" ? (
            <p className="dv-note">{DISCLOSURE.short}</p>
          ) : null}
        </div>
      </section>

      <section className="ab-dark ab-pad" id="faq">
        <div className="sc-container ab-split">
          <div className="ab-split__sticky">
            <span className="ab-label is-light">Questions</span>
            <h2 className="ab-h2 is-light">
              About <em>{nice(d.shortName)}.</em>
            </h2>
            <SLink href="/school/academics" className="sc-btn sc-btn--ghost sc-btn--sm">
              All divisions <ArrowRight aria-hidden />
            </SLink>
          </div>
          <div className="ac-faq is-dark">
            <FAQ items={d.faqs} />
          </div>
        </div>
        <div className="sc-container" style={{ marginTop: "5rem" }}>
          <NextDivision d={next} />
        </div>
      </section>

      <section className="ab-paper" style={{ paddingBlock: "3rem" }}>
        <div className="sc-container">
          <PageFeedback id={`division:${d.slug}`} />
        </div>
      </section>

      <CTABand
        image="closing"
        tone="photo"
        eyebrow={nice(d.shortName)}
        title={
          <>
            Apply to <em>{nice(d.shortName)}.</em>
          </>
        }
        lead="Founding-cohort applications are open: ₹4,999 for 4 months or ₹14,999 for 12 months."
        primary={{ label: "Apply now", href: "/school/admissions#enquire" }}
        secondary={{ label: "Programme finder", href: "/school/academics#finder" }}
      />
    </div>
  );
}
