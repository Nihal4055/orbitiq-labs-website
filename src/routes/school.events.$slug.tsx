import { createFileRoute, notFound } from "@tanstack/react-router";
import { seo } from "@/school/lib/seo";
import { EVENTS, EVENT_CATEGORIES, eventBySlug } from "@/school/content/events";
import { STATUS_LABEL } from "@/school/content/types";
import {
  ArrowLink,
  Btn,
  Eyebrow,
  Notice,
  PageHero,
  Pic,
  Reveal,
  formatDate,
} from "@/school/components/primitives";
import { EventRow } from "@/school/components/Cards";

export const Route = createFileRoute("/school/events/$slug")({
  loader: ({ params }) => {
    const e = eventBySlug(params.slug);
    if (!e) throw notFound();
    return { slug: e.slug };
  },
  head: ({ loaderData }) => {
    const e = loaderData ? eventBySlug(loaderData.slug) : undefined;
    return e ? seo(e.title, e.summary, `/events/${e.slug}`) : seo("Event", "");
  },
  component: EventPage,
});

function EventPage() {
  const { slug } = Route.useLoaderData();
  const e = eventBySlug(slug)!;
  const others = EVENTS.filter((x) => x.slug !== e.slug).slice(0, 3);
  return (
    <>
      <PageHero
        short
        image={e.image}
        crumbs={[
          { label: "Events", href: "/school/events" },
          { label: EVENT_CATEGORIES[e.category] },
        ]}
        eyebrow={`${EVENT_CATEGORIES[e.category]} · ${STATUS_LABEL[e.status]}`}
        title={e.title}
        lead={e.summary}
      />
      <section className="sc-section sc-light">
        <div className="sc-container">
          <div className="sc-split">
            <Reveal>
              <dl className="sc-kv">
                <div>
                  <dt>Date</dt>
                  <dd>{formatDate(e.date)}</dd>
                </div>
                <div>
                  <dt>Format</dt>
                  <dd>{e.format}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>{STATUS_LABEL[e.status]}</dd>
                </div>
              </dl>
              <div style={{ marginTop: "2rem" }}>
                <Btn href="/school/contact" variant="dark" small>
                  Ask to be notified
                </Btn>
              </div>
            </Reveal>
            <Reveal delay={100}>
              
              <div className="sc-prose" style={{ marginTop: "2rem" }}>
                {e.body.map((b, i) => (
                  <p key={i}>{b}</p>
                ))}
              </div>
              {e.agenda ? (
                <>
                  <Eyebrow>Outline</Eyebrow>
                  <ol className="sc-numlist" style={{ marginTop: "1rem" }}>
                    {e.agenda.map((x) => (
                      <li key={x}>
                        <div>
                          <h3>{x}</h3>
                        </div>
                      </li>
                    ))}
                  </ol>
                </>
              ) : null}
              <div style={{ marginTop: "3rem" }}>
                <Eyebrow>Speakers</Eyebrow>
                <div className="sc-grid sc-grid--3" style={{ marginTop: "1.5rem" }}>
                  {(e.speakers.length
                    ? e.speakers
                    : [{ name: "OrbitIQ Labs speakers", role: "", status: "verified" as const }]
                  ).map((s, i) => (
                    <div key={i} className="sc-profile">
                      <div className="sc-profile__media" style={{ aspectRatio: "1" }}>
                        <div className="sc-profile__placeholder">
                          <span className="sc-status">{STATUS_LABEL[s.status]}</span>
                        </div>
                      </div>
                      <h3>{s.name}</h3>
                      {s.role ? <p>{s.role}</p> : null}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      {e.gallery?.length ? (
        <section className="sc-section sc-dark sc-section--tight">
          <div className="sc-container">
            <Eyebrow>Event gallery</Eyebrow>
            <p className="sc-small" style={{ margin: "0.75rem 0 2rem" }}>
              Photographs of the OrbitIQ Labs office. Event photographs will be added after the
              event takes place.
            </p>
            <div className="sc-grid sc-grid--2">
              {e.gallery.map((g) => (
                <figure key={g} className="sc-figure sc-ar-wide">
                  <Pic k={g} />
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <section className="sc-section sc-ivory">
        <div className="sc-container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1rem",
              marginBottom: "2rem",
            }}
          >
            <h2 className="sc-h2">
              More <em>events.</em>
            </h2>
            <ArrowLink href="/school/events">All events</ArrowLink>
          </div>
          <div style={{ borderTop: "1px solid var(--sc-line)" }}>
            {others.map((o) => (
              <EventRow key={o.slug} e={o} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
