import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/school/lib/seo";
import { STORIES } from "@/school/content/visual";
import { divisionSlot } from "@/school/content/visual";
import { resolveSlot } from "@/school/content/slots";
import { StoryStack } from "@/school/components/Visuals";
import { BookSection } from "@/school/components/FlipBook";
import { prospectusPages } from "@/school/components/Books";
import { RibbonRoadmap } from "@/school/components/RibbonRoadmap";
import {
  MISSION,
  ONLINE_MODEL,
  PARENT_AREAS,
  PARENT_SYSTEMS,
  PRINCIPLES,
  SCHOOL,
  VISION,
} from "@/school/content/institution";
import { DIVISIONS } from "@/school/content/divisions";
import { FOUNDER, LEADERSHIP_NOTE } from "@/school/content/leadership";
import { MILESTONES } from "@/school/content/partnerships";
import { INITIATIVES } from "@/school/content/initiatives";
import { DOCUMENTS } from "@/school/content/publications";
import { CTABand, SLink } from "@/school/components/primitives";
import { DocCard } from "@/school/components/Cards";
import {
  AboutHero,
  DivisionStairs,
  FounderBlock,
  img,
  Label,
  MilestoneThread,
  ModelCollage,
  PrincipleFan,
  StoryChapters,
  SystemStack,
  VisionMission,
} from "@/school/components/about/AboutParts";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/school/about")({
  head: () =>
    seo(
      "About Us",
      "The story, vision, mission and educational philosophy of OrbitIQ Labs School of Applied Intelligence & Research, an educational initiative of OrbitIQ Labs.",
      "/about",
    ),
  component: About,
});

const WHY = [
  {
    t: "Connected to real technical work",
    b: "The school is part of an organisation that builds AI systems for science. Curriculum, mentors and standards draw on that practice.",
  },
  {
    t: "Multidisciplinary by design",
    b: "Commerce, biology, engineering, design, psychology and the Earth sciences each have programmes that build on what learners already know.",
  },
  {
    t: "Every stage of learning",
    b: "Five divisions serve school learners, pre-university students, undergraduates and professionals, researchers and organisations.",
  },
  {
    t: "Assessed on demonstrated work",
    b: "Learners build, present and defend. Their Applied Intelligence Portfolio records what they can actually do.",
  },
  {
    t: "Honest about what we are",
    b: "Professional programmes and institution-issued certificates, with no invented recognition, outcomes or guarantees.",
  },
];

const CHAPTERS = [
  {
    k: "What we build",
    title: (
      <>
        Infrastructure for <em>autonomous science.</em>
      </>
    ),
    body: "OrbitIQ Labs builds AI systems that help researchers move from literature to hypothesis to verified result.",
    image: img("workspace1"),
  },
  {
    k: "What building taught us",
    title: (
      <>
        The scarcest resource <em>is people.</em>
      </>
    ),
    body: "Not compute, not data. People who combine conceptual depth with the ability to build, test and explain, and who can work across the boundaries between disciplines.",
    image: img("strip-community-3"),
  },
  {
    k: "The gap",
    title: (
      <>
        Education keeps knowing <em>apart from making.</em>
      </>
    ),
    body: "Students learn about technology without building it, and learn about research without doing it. The school is designed to close that gap, for every stage and every discipline.",
    image: img("story-home-2"),
  },
  {
    k: "The school",
    title: (
      <>
        The company develops technology. <em>The school develops people.</em>
      </>
    ),
    body: "The school inherits the ambition and technical character of OrbitIQ Labs, as a distinct educational initiative with its own academic identity.",
    image: img("closing"),
    quote: true,
  },
];

const ART: Record<string, { art: string; logo: string; area: string }> = {
  Morbius: {
    art: "",
    logo: "/school/systems/morbius.png",
    area: "Autonomous scientific discovery",
  },
  Prometheus: {
    art: "",
    logo: "/school/systems/prometheus.png",
    area: "Agentic AI for life sciences",
  },
  Parallax: {
    art: "",
    logo: "/school/systems/parallax.png",
    area: "Quantitative research",
  },
  Aethel: {
    art: "",
    logo: "/school/systems/aethel.png",
    area: "Scientific foundation model",
  },
};

function About() {
  return (
    <div className="ab sc-noar">
      <AboutHero
        lead={`${SCHOOL.name} is the educational initiative of OrbitIQ Labs. ${SCHOOL.promise}`}
      />

      <div className="ab-marquee" aria-hidden>
        <div>
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={i}>
              Learn <i>✦</i> <em>Build</em> <i>✦</i> Discover <i>✦</i> <em>Apply</em> <i>✦</i>{" "}
              Defend the work <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      <section className="ab-paper" id="story">
        <StoryChapters chapters={CHAPTERS} />
        <div className="sc-container ab-reel">
          <StoryStack group={STORIES.about} />
        </div>
      </section>

      <VisionMission vision={VISION.text} mission={MISSION.text} />

      <section className="ab-ivory">
        <PrincipleFan items={PRINCIPLES} />
      </section>

      <section className="ab-paper ab-pad" id="why">
        <div className="sc-container">
          <div className="ab-head">
            <div>
              <Label>Why OrbitIQ</Label>
              <h2 className="ab-h2">
                Five things that make <em>this school different.</em>
              </h2>
            </div>
            <p>Follow the ribbon. Each turn is a promise about how the school is built.</p>
          </div>
          <RibbonRoadmap
            palette={["#c9a35f", "#e8553a", "#6e2a1f"]}
            stages={WHY.map((w, i) => ({
              label: `0${i + 1}`,
              goal: w.t,
              paragraphs: [w.b],
            }))}
          />
        </div>
      </section>

      <section className="ab-dark ab-pad" id="model">
        <div className="sc-container">
          <div className="ab-head">
            <div>
              <Label light>Institutional model</Label>
              <h2 className="ab-h2 is-light">
                Online first, <em>deliberately.</em>
              </h2>
            </div>
            <p className="is-light">
              Starting online lets the school bring together learners from many cities and
              disciplines, and invest in teaching, mentors and live projects with our industry
              partners.
            </p>
          </div>
          <ModelCollage items={ONLINE_MODEL} />
        </div>
      </section>

      <section className="ab-ivory ab-pad" id="divisions">
        <div className="sc-container">
          <div className="ab-head">
            <div>
              <Label>Five divisions</Label>
              <h2 className="ab-h2">
                One school, <em>every stage of a life in learning.</em>
              </h2>
            </div>
            <p>
              From a first program at school to a boardroom adopting AI. Each step is a division.
            </p>
          </div>
          <DivisionStairs
            items={DIVISIONS.map((d) => ({
              slug: d.slug,
              n: d.n,
              name: d.name,
              audience: d.audience,
              image: resolveSlot(divisionSlot(d)),
            }))}
          />
        </div>
      </section>

      <section className="ab-ink-sec" id="ecosystem">
        <div className="sc-container ab-pad-top">
          <div className="ab-head">
            <div>
              <Label light>The OrbitIQ ecosystem</Label>
              <h2 className="ab-h2 is-light ab-h2--xl">
                The infrastructure of <em>autonomous science.</em>
              </h2>
            </div>
            <div className="ab-areas">
              <p className="is-light">
                The systems and research areas of OrbitIQ Labs form the technical environment the
                school draws on. Maturity labels are as published on orbitiqlabs.space.
              </p>
              <ol>
                {PARENT_AREAS.map((a, i) => (
                  <li key={a}>
                    <b>{String(i + 1).padStart(2, "0")}</b> {a}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
        <div className="sc-container">
          <SystemStack systems={PARENT_SYSTEMS.map((s) => ({ ...s, ...ART[s.name] }))} />
        </div>
      </section>

      <FounderBlock
        name={FOUNDER.name}
        title={FOUNDER.title}
        lead={FOUNDER.message.lead}
        note={LEADERSHIP_NOTE.text}
      />

      <BookSection
        title={
          <>
            The School, <em>In Print</em>
          </>
        }
        lead="Turn through the prospectus: story, vision, principles, divisions, ecosystem and the founder."
        pages={prospectusPages()}
        label="School prospectus"
        note="OrbitIQ Labs School of Applied Intelligence & Research · Prospectus"
      />

      <section className="ab-paper ab-pad" id="initiatives">
        <div className="sc-container">
          <div className="ab-head">
            <div>
              <Label>New initiatives</Label>
              <h2 className="ab-h2">
                New initiatives, <em>open to every learner.</em>
              </h2>
            </div>
            <p>
              Programmes, forums and publications that learners can join alongside their studies.
            </p>
          </div>
          <div className="ab-inits">
            {INITIATIVES.filter((i) => i.active).map((it, i) => (
              <article key={it.id} className="ab-init" style={{ ["--i" as string]: i }}>
                <span className="ab-init__n">{String(i + 1).padStart(2, "0")}</span>
                <span className="ab-init__s">Open to learners</span>
                <h3>{it.title}</h3>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ab-ivory ab-pad" id="milestones">
        <div className="sc-container ab-split">
          <div className="ab-split__sticky">
            {" "}
            <Label>Recognition & milestones</Label>
            <h2 className="ab-h2">
              Backed by the platforms <em>building the frontier.</em>
            </h2>
            <SLink href="/school/recognition" className="sc-btn sc-btn--dark sc-btn--sm">
              Recognition & milestones <ArrowRight aria-hidden />
            </SLink>
          </div>
          <MilestoneThread items={MILESTONES} />
        </div>
        <div className="sc-container" id="reports" style={{ marginTop: "6rem" }}>
          <div className="ab-head">
            <div>
              <Label>Reports & publications</Label>
              <h2 className="ab-h2">
                Institutional <em>documents.</em>
              </h2>
            </div>
            <SLink href="/school/reports" className="sc-btn sc-btn--dark sc-btn--sm">
              All documents <ArrowRight aria-hidden />
            </SLink>
          </div>
          <div className="ab-docs">
            {DOCUMENTS.slice(0, 3).map((d) => (
              <DocCard key={d.id} doc={d} />
            ))}
          </div>
        </div>
      </section>

      <CTABand
        image="workspace1"
        tone="photo"
        eyebrow="Get involved"
        title={
          <>
            Learn with us, teach with us, <em>build with us.</em>
          </>
        }
        primary={{ label: "Explore programmes", href: "/school/academics" }}
        secondary={{ label: "Contact the school", href: "/school/contact" }}
      />
    </div>
  );
}
