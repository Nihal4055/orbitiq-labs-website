import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/school/lib/seo";
import { FOUNDER } from "@/school/content/leadership";
import { PARENT_SYSTEMS } from "@/school/content/institution";
import {
  ArrowLink,
  CTABand,
  Eyebrow,
  Notice,
  Pic,
  Reveal,
  SLink,
} from "@/school/components/primitives";

export const Route = createFileRoute("/school/founder")({
  head: () =>
    seo(
      "Founder & Leadership",
      "Shetty Nihal Naveen, Founder & Chief Scientist of OrbitIQ Labs, on why OrbitIQ Labs is building a School of Applied Intelligence & Research.",
      "/founder",
    ),
  component: Founder,
});

function Founder() {
  const m = FOUNDER.message;
  return (
    <>
      <section className="sc-founder sc-midnight" style={{ minHeight: "100vh" }}>
        <div className="sc-founder__media">
          <Pic k={FOUNDER.image} eager />
        </div>
        <div className="sc-founder__text" style={{ paddingTop: "calc(var(--sc-header-h) + 3rem)" }}>
          <nav aria-label="Breadcrumb">
            <ol className="sc-crumbs">
              <li>
                <SLink href="/school">School</SLink>
              </li>
              <li>
                <SLink href="/school/about">About</SLink>
              </li>
              <li>
                <span aria-current="page">Founder</span>
              </li>
            </ol>
          </nav>
          <div style={{ marginTop: "2rem" }}>
            <Eyebrow amber>{m.eyebrow}</Eyebrow>
          </div>
          <h1 className="sc-h1 sc-fade-up" style={{ margin: "1.5rem 0 2rem" }}>
            Building a Different Future for <em>Applied Education.</em>
          </h1>
          <p className="sc-h4" style={{ fontWeight: 600 }}>
            {FOUNDER.name}
          </p>
          <p className="sc-small">{FOUNDER.title}</p>
        </div>
      </section>

      <section className="sc-section sc-light">
        <div className="sc-container sc-container--narrow">
          
          <Reveal className="sc-article" style={{ marginTop: "3rem" }}>
            <p className="sc-quote" style={{ color: "var(--sc-text-dark)" }}>
              {m.lead}
            </p>
            <div style={{ marginTop: "3rem" }}>
              {m.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="sc-founder__sig" style={{ marginTop: "3rem" }}>
              <Pic k={FOUNDER.portrait} alt="" />
              <div>
                <b style={{ color: "var(--sc-text-dark)" }}>{FOUNDER.name}</b>
                <span style={{ color: "var(--sc-text-muted-dark)" }}>{FOUNDER.title}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sc-section sc-dark" id="profile">
        <div className="sc-container">
          <div className="sc-split sc-split--center">
            <Reveal>
              <figure className="sc-figure sc-ar-portrait">
                <Pic k={FOUNDER.portrait} />
              </figure>
            </Reveal>
            <Reveal delay={100}>
              <Eyebrow amber>Founder profile</Eyebrow>
              <h2 className="sc-h2" style={{ margin: "1.25rem 0" }}>
                {FOUNDER.name}
              </h2>
              <p className="sc-lead">{FOUNDER.title}</p>
              <ul className="sc-checks" style={{ margin: "2rem 0" }}>
                {FOUNDER.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className="sc-tags" style={{ marginBottom: "2rem" }}>
                {PARENT_SYSTEMS.map((s) => (
                  <span key={s.name} className="sc-tag">
                    {s.name} · {s.status}
                  </span>
                ))}
              </div>
              <ArrowLink href="https://www.orbitiqlabs.space/">OrbitIQ Labs</ArrowLink>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sc-section sc-midnight">
        <div className="sc-container">
          <Reveal>
            <figure className="sc-figure sc-ar-cinema">
              <Pic k={FOUNDER.stage} />
              <figcaption>Presenting research at an academic conference</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <CTABand
        image="ceoCabin"
        eyebrow="Leadership"
        title={
          <>
            The people behind <em>the school.</em>
          </>
        }
        lead="The leadership team brings together research, academia and industry."
        primary={{ label: "Explore programmes", href: "/school/academics" }}
        secondary={{ label: "About the school", href: "/school/about" }}
      />
    </>
  );
}
