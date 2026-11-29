import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/school/lib/seo";
import { SCHOOL, JOURNEY } from "@/school/content/institution";
import { DIVISIONS } from "@/school/content/divisions";
import { FEATURED_PROGRAMME_SLUGS, PROGRAMMES, programmeBySlug } from "@/school/content/programmes";
import {
  CONFERENCE_PATHWAY,
  CONFERENCE_WORDING,
  RESEARCH_ROADMAP,
  ROADMAP_COLLABORATORS,
} from "@/school/content/research";
import { RibbonRoadmap } from "@/school/components/RibbonRoadmap";
import { activeInitiatives } from "@/school/content/initiatives";
import { EVENTS } from "@/school/content/events";
import { PROFILES } from "@/school/content/faculty";
import {
  ArrowLink,
  Btn,
  CTABand,
  Eyebrow,
  Notice,
  Pic,
  Reveal,
  SectionHead,
  SLink,
  StatusTag,
} from "@/school/components/primitives";
import { ParallaxBand } from "@/school/components/Interactive";
import { DivisionList, FounderFeature, DeepTechWork } from "@/school/components/Sections";
import type { MediaKey } from "@/school/content/media";
import { STORIES } from "@/school/content/visual";
import { PartnerEngine } from "@/school/components/PartnerEngine";
import { HomeHero } from "@/school/components/HomeHero";
import { EventReel } from "@/school/components/EventReel";
import { Newsroom } from "@/school/components/Newsroom";
import { IntroSection } from "@/school/components/IntroSection";
import { JourneyArc } from "@/school/components/JourneyArc";
import { FacultyWall } from "@/school/components/FacultyWall";
import { CommunitySection } from "@/school/components/CommunitySection";
import { ProgrammeShowcase } from "@/school/components/ProgrammeShowcase";
import { LoopVideo } from "@/school/components/LoopVideo";
import { slotVideo } from "@/school/content/slots";
import { mediaSrc } from "@/school/content/media";
import { SocialWall, StoryStack } from "@/school/components/Visuals";
import { BookSection } from "@/school/components/FlipBook";
import { PrinciplesCarousel } from "@/school/components/PrinciplesCarousel";
import { InnovationLab } from "@/school/components/InnovationLab";
import { frontierReviewPages } from "@/school/components/Books";

export const Route = createFileRoute("/school/")({
  head: () =>
    seo(
      SCHOOL.name,
      "A multidisciplinary educational initiative of OrbitIQ Labs. Five academic divisions and 13 professional programmes connecting learning, building, research and real-world application.",
    ),
  component: Home,
});

function Home() {
  const featured = FEATURED_PROGRAMME_SLUGS.map((s) => programmeBySlug(s)!).filter(Boolean);
  return (
    <>
      <HomeHero />

      {/* ── Philosophy marquee ── */}
      <div className="sc-dark" aria-label="Learn. Build. Discover. Apply.">
        <div className="sc-marquee" aria-hidden>
          <div className="sc-marquee__track">
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i}>
                Learn. <em>Build.</em> Discover. <em>Apply.</em> ✦ {SCHOOL.tagline} ✦
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Institutional introduction ── */}
      <IntroSection />

      {/* ── Six principles (pinned carousel) ── */}
      <PrinciplesCarousel />

      {/* ── Academic divisions ── */}
      <section className="sc-rrsec sc-rrsec--warm" id="divisions">
        <div className="sc-container">
          <Reveal className="sc-rrsec__head">
            <span className="sc-rrsec__tag">Academic divisions</span>
            <h2 className="sc-rrsec__title">
              Five divisions.{" "}
              <b>
                <em>One journey</em>
              </b>
              through every stage of learning
            </h2>
            <p>
              From a school learner writing a first program to a research director adopting AI in a
              laboratory. Follow the ribbon to find where you begin.
            </p>
          </Reveal>
          <DivisionList />
        </div>
      </section>

      {/* ── Featured programmes ── */}
      <section className="sc-section sc-lab-sec sc-fp-sec" id="programmes">
        <div className="sc-container">
          <SectionHead
            split
            eyebrow="Featured programmes"
            title={
              <>
                Find your discipline <em>at the frontier.</em>
              </>
            }
            lead="A commerce student, a biologist, a geographer and an engineer should each find a programme that builds on what they already know."
          >
            <div className="sc-btns">
              <Btn href="/school/academics#finder" variant="light" small>
                Open the programme finder
              </Btn>
              <Btn href="/school/academics#catalogue" small>
                All {PROGRAMMES.length} programmes
              </Btn>
            </div>
          </SectionHead>
          <Reveal>
            <ProgrammeShowcase items={featured} />
          </Reveal>
        </div>
      </section>

      {/* ── Industry partner studio ── */}
      <PartnerEngine />

      {/* ── Story reels ── */}
      <section className="sc-section sc-light" id="stories">
        <div className="sc-container">
          <Reveal>
            <StoryStack group={STORIES.home} />
          </Reveal>
        </div>
      </section>

      {/* ── Experiential learning ── */}
      <section className="sc-section sc-light" id="journey">
        <div className="sc-container">
          <Reveal className="sc-arc-head">
            <span className="sc-rrsec__tag">Experiential learning</span>
            <p>
              Every programme follows the same arc. Understanding is established, tested, turned
              into something real, connected to a genuine problem and then defended in front of
              others. Scroll to walk through it.
            </p>
          </Reveal>
          <JourneyArc steps={JOURNEY.map((j) => ({ ...j, image: j.image as MediaKey }))} />
        </div>
      </section>

      {/* ── DeepTech integration ── */}
      <section className="sc-section sc-dark" id="deeptech">
        <div className="sc-orbit-bg" />
        <div className="sc-container" style={{ position: "relative" }}>
          <div className="sc-split">
            <Reveal className="sc-sticky">
              <Eyebrow amber>DeepTech integration</Eyebrow>
              <h2 className="sc-h2" style={{ margin: "1.5rem 0" }}>
                Learn inside the workflow <em>where frontier AI gets built.</em>
              </h2>
              <p className="sc-body">
                The school sits inside a working DeepTech organisation. Curriculum, mentors and
                standards of evidence come from the same pipeline used to build AI for scientific
                discovery: framing hard questions, structuring evidence, engineering models and
                agents, verifying them and shipping them. The company builds technology; the school
                develops the people who can.
              </p>
              <div style={{ marginTop: "2rem" }}>
                <Notice>
                  Learners work on live briefs for OrbitIQ’s industry partners, and selected
                  learners join supervised work inside OrbitIQ Labs’ own research and product teams.
                </Notice>
              </div>
            </Reveal>
            <div>
              <Reveal className="sc-layered" style={{ marginBottom: "4rem" }}>
                <figure className="sc-figure sc-ar-landscape sc-dt-wall">
                  <Pic k="deeptechPreview" />
                </figure>
                <figure className="sc-figure sc-ar-portrait sc-dt-pov">
                  <LoopVideo
                    src={slotVideo("insidepov")}
                    poster={mediaSrc("workspace2")}
                    label="Walking through the OrbitIQ Labs office"
                  />
                </figure>
              </Reveal>
              <Eyebrow>How learners plug into the work</Eyebrow>
              <div style={{ marginTop: "1.75rem" }}>
                <DeepTechWork />
              </div>
              <div style={{ marginTop: "2rem" }}>
                <ArrowLink href="/school/research#deeptech">
                  How DeepTech integration works
                </ArrowLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Research roadmap (ribbon) ── */}
      <section className="sc-rrsec" id="research">
        <div className="sc-container">
          <Reveal className="sc-rrsec__head">
            <span className="sc-rrsec__tag">Research curriculum</span>
            <h2 className="sc-rrsec__title">
              Build Your Research{" "}
              <b>
                <em>Future</em>
              </b>
              with Applied Intelligence
            </h2>
            <p>
              From first principles to the conference stage: a research pathway that runs through
              the school’s programmes, built for the next generation of Indian researchers.
            </p>
          </Reveal>
          <RibbonRoadmap
            stages={RESEARCH_ROADMAP}
            aside={
              <div className="sc-rr__collab">
                <b>Designed in collaboration with</b>
                {ROADMAP_COLLABORATORS.length ? (
                  <ul>
                    {ROADMAP_COLLABORATORS.map((c) => (
                      <li key={c.name}>
                        <img src={c.logo} alt={c.name} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ margin: "0.75rem 0 0" }}>
                    Experts from Deloitte, Amazon Web Services, Wipfli and Illinois Tech, with
                    OrbitIQ Labs’ research team.
                  </p>
                )}
              </div>
            }
          />
          <div style={{ marginTop: "3rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Btn href="/school/research" variant="dark">
              Research & Innovation
            </Btn>
            <Btn href="/school/academics/research-discovery">Research & Discovery Programmes</Btn>
          </div>
        </div>
      </section>

      {/* ── Conference opportunities ── */}
      <ParallaxBand image="founderLecture">
        <div className="sc-split sc-split--center">
          <Reveal>
            <Eyebrow amber>National & international conferences</Eyebrow>
            <h2 className="sc-h1" style={{ margin: "1.5rem 0" }}>
              Take Your Research <em>Beyond the Classroom.</em>
            </h2>
            <p className="sc-lead">{CONFERENCE_WORDING.support}</p>
            <p className="sc-small" style={{ marginTop: "1rem", maxWidth: "60ch" }}>
              {CONFERENCE_WORDING.conditions}
            </p>
            <div style={{ marginTop: "2rem" }}>
              <Btn href="/school/conferences" variant="light">
                The conference pathway
              </Btn>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <ol className="sc-numlist">
              {CONFERENCE_PATHWAY.map((s) => (
                <li key={s.step}>
                  <div>
                    <h3>{s.step}</h3>
                    <p>{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </ParallaxBand>

      {/* ── Faculty & mentorship ── */}
      <FounderFeature />
      <section className="sc-section sc-midnight" id="faculty" style={{ paddingTop: 0 }}>
        <div className="sc-container">
          <SectionHead
            split
            eyebrow="Faculty & mentorship"
            title={
              <>
                Taught by people <em>who practise.</em>
              </>
            }
            lead="Academic leaders, research scientists and engineers from industry who teach from their own work and mentor every partner project."
          >
            <ArrowLink href="/school/faculty">Faculty & mentors</ArrowLink>
          </SectionHead>
          <FacultyWall five people={PROFILES.filter((p) => p.status === "verified")} />
        </div>
      </section>

      {/* ── Student innovation ── */}
      <section className="sc-section sc-lab-sec" id="innovation">
        <div className="sc-container">
          <SectionHead
            split
            eyebrow="Student innovation lab"
            title={
              <>
                From project <em>to prototype.</em>
              </>
            }
            lead="Innovation challenges, venture development and interdisciplinary build projects give learners room to take their work further than the syllabus requires."
          />
          <InnovationLab />
        </div>
      </section>

      {/* ── Student community ── */}
      <CommunitySection />

      {/* ── Social wall ── */}
      <SocialWall
        eyebrow="On social"
        title={
          <>
            What It’s Really Like at <em>OrbitIQ</em>
          </>
        }
        body={
          <p style={{ margin: 0 }}>
            Moments from the OrbitIQ Labs office, research updates and announcements from the
            school, as they happen.
          </p>
        }
      />

      {/* ── Magazine flipbook ── */}
      <BookSection
        id="publications"
        title={
          <>
            Ideas Worth Reading, <em>Not Just Course Notes</em>
          </>
        }
        lead="The Frontier Review, our institutional magazine on technology, science and interdisciplinary ideas. Turn the pages of the current issue."
        action={
          <>
            <Btn href="/school/publications" variant="dark">
              Explore publications
            </Btn>
            <Btn href="/school/reports">Reports & policies</Btn>
          </>
        }
        pages={frontierReviewPages()}
        label="The Frontier Review"
        note="The Frontier Review · OrbitIQ Labs School of Applied Intelligence & Research"
      />

      {/* ── Publications & news ── */}
      <Newsroom />

      {/* ── Events (horizontal film reel) ── */}
      <section className="sc-dark sc-reel-sec" id="events">
        <EventReel
          events={EVENTS.slice(0, 4)}
          head={
            <div className="sc-reel__title">
              <span className="sc-reel__tag">Frontier Forum & events</span>
              <h2>
                Ideas worth <em>gathering around.</em>
              </h2>
              <p>
                Talks, masterclasses, showcases and challenges for learners and the public.{" "}
                <SLink href="/school/events">All events →</SLink>
              </p>
            </div>
          }
        />
      </section>

      <CTABand
        image="closing"
        tone="photo"
        eyebrow="Admissions"
        title={
          <>
            Begin building <em>what comes next.</em>
          </>
        }
        lead="Founding-cohort applications are open: ₹2,850 for 4 months or ₹7,500 for 12 months, with a live industry-partner project in every programme."
        primary={{ label: "Apply now", href: "/school/admissions#apply" }}
        secondary={{ label: "Explore programmes", href: "/school/academics" }}
      />
    </>
  );
}
