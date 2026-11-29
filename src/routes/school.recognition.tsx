import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/school/lib/seo";
import {
  AFFILIATIONS,
  AWARDS,
  MILESTONES,
  PARTNERSHIPS,
  PROGRAMME_RECOGNITION,
  type Recognition,
} from "@/school/content/partnerships";
import { DISCLOSURE } from "@/school/content/institution";
import {
  CTABand,
  Eyebrow,
  Notice,
  PageHero,
  Reveal,
  SectionHead,
  StatusTag,
  formatDate,
} from "@/school/components/primitives";

export const Route = createFileRoute("/school/recognition")({
  head: () =>
    seo(
      "Recognition & Milestones",
      "Technology partnerships, grants, research results and milestones of OrbitIQ Labs and its school.",
      "/recognition",
    ),
  component: RecognitionPage,
});

const GROUPS: { id: string; title: string; items: Recognition[]; empty: string }[] = [
  {
    id: "partnerships",
    title: "Technology partnerships & grants",
    items: PARTNERSHIPS,
    empty: "",
  },
  { id: "awards", title: "Achievements", items: AWARDS, empty: "" },
  {
    id: "affiliations",
    title: "Expert collaboration",
    items: AFFILIATIONS,
    empty: "",
  },
  {
    id: "programme-recognition",
    title: "Programme recognition",
    items: PROGRAMME_RECOGNITION,
    empty: "",
  },
].filter((g) => g.items.length);

function RecognitionPage() {
  return (
    <>
      <PageHero
        short
        image="aegis"
        crumbs={[{ label: "About", href: "/school/about" }, { label: "Recognition & Milestones" }]}
        eyebrow="Recognition & milestones"
        title={
          <>            Partners, grants <em>and milestones.</em>
          </>
        }
        lead="The technology partnerships, grants, research results and milestones behind OrbitIQ Labs and its school."
      />
      <section className="sc-section sc-light" id="milestones">
        <div className="sc-container">
          <SectionHead
            split
            eyebrow="Institutional journey"
            title={
              <>
                Milestones, <em>so far.</em>
              </>
            }
          />
          <ol className="sc-phases" style={{ listStyle: "none", padding: 0 }}>
            {MILESTONES.map((m, i) => (
              <Reveal as="li" key={m.title} delay={i * 90} className="sc-phase">                <StatusTag status="verified" label={m.label} />
                <h3>{m.title}</h3>
                <p>{m.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <section className="sc-section sc-ivory">
        <div className="sc-container">
          <div className="sc-grid sc-grid--2" style={{ gap: "3rem 5rem" }}>
            {GROUPS.map((g) => (
              <Reveal key={g.id} id={g.id}>
                <Eyebrow>{g.title}</Eyebrow>
                <div style={{ marginTop: "1.5rem" }}>
                  {g.items.length ? (                    <ul className="sc-numlist sc-reclist">
                      {g.items.map((it) => (
                        <li key={it.id}>
                          {it.logo ? (                            <span
                              className={`sc-reclist__logo${it.logo.includes("/systems/") ? " is-dark" : ""}`}
                            >
                              <img src={it.logo} alt="" />
                            </span>
                          ) : null}
                          <div>
                            <h3>{it.title}</h3>
                            <p>
                              {it.organisation}
                              {it.date ? ` · ${formatDate(it.date)}` : ""}
                            </p>
                            <p>{it.description}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="sc-empty" style={{ textAlign: "left", padding: "2rem" }}>
                      <p style={{ margin: 0 }}>{g.empty}</p>
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: "4rem" }}>
            <Notice>{DISCLOSURE.points[3]}</Notice>
          </div>
        </div>
      </section>
      <CTABand
        image="hall"
        title={
          <>
            Read the school’s <em>disclosure statement.</em>
          </>
        }
        primary={{ label: "Disclosures", href: "/school/disclosures" }}
        secondary={{ label: "About the school", href: "/school/about" }}
      />
    </>
  );
}
