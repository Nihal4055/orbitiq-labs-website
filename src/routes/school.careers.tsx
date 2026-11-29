import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { seo } from "@/school/lib/seo";
import { PartnerEngine } from "@/school/components/PartnerEngine";
import { STORIES, programmeSlot } from "@/school/content/visual";
import { resolveSlot } from "@/school/content/slots";
import { StoryStack } from "@/school/components/Visuals";
import { CAREER_DISCLAIMERS, CAREER_PILLARS, OPPORTUNITIES } from "@/school/content/initiatives";
import { DIVISIONS } from "@/school/content/divisions";
import { programmesByDivision } from "@/school/content/programmes";
import { DEEPTECH_CONDITIONS } from "@/school/content/research";
import { CTABand, SLink } from "@/school/components/primitives";
import { img, Label } from "@/school/components/about/AboutParts";
import { Head, nice } from "@/school/components/academics/AcadParts";
import {
  CareersHero,
  ExposureScroll,
  FlapBoard,
  PillarCircuit,
  PortfolioFolder,
  RoleStickers,
} from "@/school/components/careers/CareersParts";

export const Route = createFileRoute("/school/careers")({
  head: () =>
    seo(
      "Careers & Professional Development",
      "Career development at OrbitIQ School: technical capability, portfolios, interview preparation, industry exposure and entrepreneurship, without placement guarantees.",
      "/careers",
    ),
  component: Careers,
});

function Careers() {
  const pillar = (id: string) => CAREER_PILLARS.find((p) => p.id === id)!;
  return (
    <div className="ab cr sc-noar">
      <CareersHero disclaimers={CAREER_DISCLAIMERS} />

      <section className="ab-paper">
        <PillarCircuit items={CAREER_PILLARS} />
      </section>

      <section className="ab-paper" style={{ paddingBottom: "clamp(4rem, 6vw, 7rem)" }}>
        <div className="sc-container">
          <StoryStack group={STORIES.careers} />
        </div>
      </section>

      <section className="ab-dark ab-pad" id="portfolio">
        <div className="sc-container cr-port">
          <div>
            <Label light>Technical portfolios</Label>
            <h2 className="ab-h2 is-light">
              The Applied Intelligence <em>Portfolio.</em>
            </h2>
            <p className="ac-muted is-light">{pillar("portfolio").body}</p>
            <ul className="cr-ticks">
              <li>Capstone and studio projects with source code</li>
              <li>Analyses, models and technical reports</li>
              <li>Recorded presentations and defences</li>
              <li>Mentor commentary on each entry</li>
            </ul>
            <div id="projects">
              <SLink href="/school/learning#portfolio" className="sc-btn sc-btn--primary">
                How the portfolio works <ArrowRight aria-hidden />
              </SLink>
            </div>
          </div>
          <PortfolioFolder />
        </div>
      </section>

      <PartnerEngine tone="light" />
      <section className="ab-ivory ab-pad" id="directions">
        <div className="sc-container">
          <Head
            label="Career directions"
            title={
              <>
                Where each division <em>can lead.</em>
              </>
            }
            aside="Potential directions drawn from programme content. They are not outcome statistics. Pick a division to see its directions land."
          />
          <RoleStickers
            groups={DIVISIONS.map((d) => ({
              id: d.slug,
              n: d.n,
              title: nice(d.shortName),
              audience: d.audience,
              image: resolveSlot(programmeSlot(programmesByDivision(d.slug)[0])),
              roles: Array.from(new Set(programmesByDivision(d.slug).flatMap((p) => p.careers))),
            }))}
          />
        </div>
      </section>

      <section className="ab-dark ab-pad" id="exposure">
        <div className="sc-container">
          <Head
            light
            label="Beyond the classroom"
            title={
              <>
                Practitioners, mentors <em>and real teams.</em>
              </>
            }
            aside="Four ways learners meet the professional world while they study, starting with live partner projects."
          />
          <ExposureScroll
            items={[
              {
                id: "industry",
                k: "Industry exposure",
                title: (
                  <>
                    Learn how the work <em>is really done.</em>
                  </>
                ),
                body: <p>{pillar("exposure").body}</p>,
                image: img("career1"),
              },
              {
                id: "mentorship",
                k: "Professional mentorship",
                title: (
                  <>
                    Guidance from people <em>who practise.</em>
                  </>
                ),
                body: <p>{pillar("guidance").body}</p>,
                image: img("career2"),
              },
              {
                id: "entrepreneurship",
                k: "Entrepreneurship",
                title: (
                  <>
                    From a project <em>to a venture.</em>
                  </>
                ),
                body: (
                  <>
                    <p>
                      {pillar("entrepreneurship").body} Venture development, prototype
                      demonstrations and innovation mentorship run alongside partner projects.
                    </p>
                    <SLink href="/school/research#innovation" className="sc-link">
                      Innovation initiatives <ArrowRight aria-hidden />
                    </SLink>
                  </>
                ),
                image: img("career3"),
              },
              {
                id: "orbitiq",
                k: "Opportunities at OrbitIQ Labs",
                title: (
                  <>
                    Supervised work <em>inside the lab.</em>
                  </>
                ),
                body: (
                  <>
                    <p>
                      Selected learners may be considered for supervised work at OrbitIQ Labs.
                      Consideration depends on:
                    </p>
                    <ul className="cr-ticks">
                      {DEEPTECH_CONDITIONS.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </>
                ),
                image: img("career4"),
              },
            ]}
          />
        </div>
      </section>

      <section className="ab-paper ab-pad" id="opportunities">
        <div className="sc-container cr-opps">
          <div>
            <Label>Internships & opportunities</Label>
            <h2 className="ab-h2">
              Current <em>opportunities.</em>
            </h2>
            <p className="ac-muted">
              Roles at OrbitIQ Labs or elsewhere will be listed here when they are available.
              Internships are subject to selection and availability.
            </p>
            <SLink href="/school/contact" className="sc-btn sc-btn--dark">
              Contact the school <ArrowRight aria-hidden />
            </SLink>
          </div>
          {OPPORTUNITIES.length ? (
            <ul className="cr-jobs">
              {OPPORTUNITIES.map((o) => (
                <li key={o.id}>
                  <small>
                    {o.type} · {o.team}
                  </small>
                  <b>{o.title}</b>
                  <p>{o.summary}</p>
                  {o.applyHref && o.status === "open" ? (
                    <SLink href={o.applyHref} className="sc-btn sc-btn--dark sc-btn--sm">
                      Apply <ArrowRight aria-hidden />
                    </SLink>
                  ) : (
                    <span>Closed</span>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <FlapBoard
              label="Partner roles and project openings are shared with enrolled learners first. Get in touch to hear about them."
              rows={[
                "NO OPEN ROLES      ·  TBA",
                "INTERNSHIPS        ·  SOON",
                "RESEARCH PROJECTS  ·  SOON",
              ]}
            />
          )}
        </div>
        <div className="sc-container">
          <ul className="cr-fine">
            <li>
              <b>No placement guarantees.</b>
            </li>
            {CAREER_DISCLAIMERS.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </section>

      <CTABand
        image="closing"
        tone="photo"
        eyebrow="Careers"
        title={
          <>
            Build the work <em>that speaks for you.</em>
          </>
        }
        primary={{ label: "Explore programmes", href: "/school/academics" }}
        secondary={{ label: "Apply now", href: "/school/admissions#enquire" }}
      />
    </div>
  );
}
