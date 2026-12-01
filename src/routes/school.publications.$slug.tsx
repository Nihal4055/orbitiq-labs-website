import { createFileRoute, notFound } from "@tanstack/react-router";
import { seo } from "@/school/lib/seo";
import { PageFeedback, ReadingProgress } from "@/school/components/Engage";
import { EDITORIAL, editorialBySlug } from "@/school/content/publications";
import {
  ArrowLink,
  Eyebrow,
  Notice,
  PageHero,
  Reveal,
  StatusTag,
} from "@/school/components/primitives";
import { PublicationCard } from "@/school/components/Cards";
import { NewsletterForm } from "@/school/components/Forms";

export const Route = createFileRoute("/school/publications/$slug")({
  loader: ({ params }) => {
    const e = editorialBySlug(params.slug);
    if (!e) throw notFound();
    return { slug: e.slug };
  },
  head: ({ loaderData }) => {
    const e = loaderData ? editorialBySlug(loaderData.slug) : undefined;
    return e ? seo(e.title, e.description, `/publications/${e.slug}`) : seo("Publication", "");
  },
  component: PublicationPage,
});

function PublicationPage() {
  const { slug } = Route.useLoaderData();
  const e = editorialBySlug(slug)!;
  return (
    <>
      <PageHero
        short
        image={e.image}
        crumbs={[{ label: "Publications", href: "/school/publications" }, { label: e.title }]}
        eyebrow={e.kind}
        title={e.title}
        lead={e.description}
      />
      <section className="sc-section sc-light">
        <div className="sc-container">
          <div className="sc-split">
            <Reveal className="sc-sticky" style={{ maxWidth: 360 }}>
              <PublicationCard e={e} />
            </Reveal>
            <div>
              <StatusTag status={e.status} />
              <dl className="sc-kv" style={{ marginTop: "1.5rem" }}>
                <div>
                  <dt>Format</dt>
                  <dd>{e.kind}</dd>
                </div>
                <div>
                  <dt>Cadence</dt>
                  <dd>{e.cadence}</dd>
                </div>
              </dl>
              <div style={{ marginTop: "3rem" }}>
                <Eyebrow>Sections</Eyebrow>
                <ol className="sc-numlist" style={{ marginTop: "1rem" }}>
                  {e.sections.map((s) => (
                    <li key={s}>
                      <div>
                        <h3>{s}</h3>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div style={{ marginTop: "3rem" }} id="archive">
                <Eyebrow>Issue archive</Eyebrow>
                {e.issues.length ? (
                  <ul className="sc-numlist" style={{ marginTop: "1rem" }}>
                    {e.issues.map((i) => (
                      <li key={i.title}>
                        <div>
                          <h3>{i.title}</h3>
                          <p>{i.date}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="sc-empty" style={{ marginTop: "1rem" }}>
                    <p style={{ margin: 0 }}>Issues are published through the cohort season.</p>
                  </div>
                )}
              </div>
              {e.slug === "frontier-signals" ? (
                <div style={{ marginTop: "3rem" }}>
                  <Eyebrow>Subscribe</Eyebrow>
                  <div style={{ marginTop: "1rem" }}>
                    <NewsletterForm />
                  </div>
                </div>
              ) : null}
              <div style={{ marginTop: "3rem" }}>
                <Notice>
                  {e.slug === "student-edition"
                    ? "Learners contribute through editorial review, from the founding cohort onwards."
                    : "Contributor guidelines are shared with learners and mentors on request."}
                </Notice>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ReadingProgress label="Reading" />
      <section className="sc-section sc-light sc-section--tight">
        <div className="sc-container">
          <PageFeedback id={`publication:${e.slug}`} />
        </div>
      </section>

      <section className="sc-section sc-ivory">
        <div className="sc-container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1rem",
              marginBottom: "3rem",
            }}
          >
            <h2 className="sc-h2">
              Other <em>publications.</em>
            </h2>
            <ArrowLink href="/school/publications">All publications</ArrowLink>
          </div>
          <div className="sc-grid sc-grid--3">
            {EDITORIAL.filter((x) => x.slug !== e.slug).map((x) => (
              <PublicationCard key={x.slug} e={x} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
