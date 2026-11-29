import { createFileRoute } from "@tanstack/react-router";
import { LiveClass } from "@/school/components/PageFx";
import { seo } from "@/school/lib/seo";
import { PartnerEngine } from "@/school/components/PartnerEngine";
import { JOURNEY, ONLINE_MODEL } from "@/school/content/institution";
import type { MediaKey } from "@/school/content/media";
import {
  ArrowLink,
  CTABand,
  Notice,
  PageHero,
  Pic,
  Reveal,
  SectionHead,
} from "@/school/components/primitives";
import { Timeline } from "@/school/components/Interactive";

export const Route = createFileRoute("/school/learning")({
  head: () =>
    seo(
      "Learning Experience",
      "How learning works at OrbitIQ School: live online sessions, applied laboratories, project-based education, research discussions, mentorship, DeepTech exposure and capstone demonstrations.",
      "/learning",
    ),
  component: Learning,
});

const PILLARS: {
  id: string;
  title: string;
  lead: string;
  body: string;
  points: string[];
  image: MediaKey;
}[] = [
  {
    id: "sessions",
    title: "Online Academic Sessions",
    lead: "Structured live and guided sessions.",
    body: "Instructors teach live to a cohort, with time for questions and worked examples. Sessions are recorded and paired with readings and guided notes so learners can revisit them.",
    points: [
      "Live instructor-led teaching",
      "Recorded sessions for revision",
      "Guided readings and notes",
    ],
    image: "chalkboard",
  },
  {
    id: "labs",
    title: "Applied Learning Laboratories",
    lead: "Guided exercises, coding, experimentation and technical problem-solving.",
    body: "Each concept is followed by a laboratory in which learners write code, run analyses or simulations, and record what they observe. Laboratories are designed so that mistakes are informative.",
    points: ["Notebook-based laboratories", "Simulations and datasets", "Written lab reflections"],
    image: "reasoningLoop",
  },
  {
    id: "projects",
    title: "Project-Based Education",
    lead: "Build real artefacts and complete substantial technical projects.",
    body: "Studio projects run through every programme. Learners scope a problem, design a solution, build it with version control and documentation, and submit it for review.",
    points: [
      "Team and individual projects",
      "Design and code reviews",
      "Documented, runnable artefacts",
    ],
    image: "moe",
  },
  {
    id: "research",
    title: "Research Discussions",
    lead: "Paper reviews, critical thinking, research presentations and evidence evaluation.",
    body: "Learners read and critique research, present papers to peers and practise separating strong evidence from weak claims.",
    points: ["Paper reading groups", "Evidence evaluation", "Short research talks"],
    image: "athenaeum",
  },
  {
    id: "mentors",
    title: "Mentor Interaction",
    lead: "Technical feedback, project guidance and developmental mentorship.",
    body: "Mentors review work at planned checkpoints and give specific, written feedback. They also help learners think about the next step in their development.",
    points: ["Checkpoint reviews", "Written technical feedback", "Development conversations"],
    image: "mentors",
  },
  {
    id: "deeptech",
    title: "DeepTech Exposure",
    lead: "Selected learners can progress into supervised OrbitIQ Labs environments.",
    body: "Learners who demonstrate strong capability may be considered for supervised engineering, research or product-development work at OrbitIQ Labs. This is selective and depends on project availability, supervision and confidentiality.",
    points: [
      "Selective and supervised",
      "Engineering, research or product work",
      "Subject to confidentiality terms",
    ],
    image: "workspace1",
  },
  {
    id: "capstone",
    title: "Capstone Demonstrations",
    lead: "Students present and defend completed work.",
    body: "Programmes end with a capstone that the learner demonstrates live and defends in response to questions from mentors and peers.",
    points: ["Live demonstration", "Technical questioning", "Written capstone report"],
    image: "founderLecture",
  },
  {
    id: "portfolio",
    title: "Applied Intelligence Portfolio",
    lead: "A structured record of demonstrated work.",
    body: "Every learner is encouraged to maintain a portfolio of projects, code, analyses and presentations with mentor commentary. It shows what they can do, not just what they studied.",
    points: ["Projects and code", "Mentor commentary", "Presentations and reports"],
    image: "publications",
  },
];

function Learning() {
  return (
    <>
      <PageHero
        image="workspace2"
        crumbs={[{ label: "Learning Experience" }]}
        eyebrow="Curriculum & pedagogy"
        title={
          <>
            How learning <em>actually works.</em>
          </>
        }
        lead="A premium online academic experience built around live teaching, applied laboratories, projects, research and honest feedback."
      />

      <section className="sc-section sc-light">
        <div className="sc-container">
          <SectionHead
            split
            eyebrow="The learning arc"
            title={
              <>
                Learn, experiment, build, <em>apply, present.</em>
              </>
            }
            lead="Every programme moves through the same five stages, so that understanding is always tested by making and explaining."
          />
          <Timeline
            steps={JOURNEY.map((j) => ({
              kicker: j.step,
              title: j.title,
              body: j.body,
              detail: j.detail,
              image: j.image as MediaKey,
            }))}
          />
        </div>
      </section>

      {PILLARS.map((p, i) => {
        const tone = ["sc-dark", "sc-ivory", "sc-midnight", "sc-light"][i % 4];
        const flip = i % 2 === 1;
        return (
          <section key={p.id} id={p.id} className={`sc-section ${tone}`}>
            <div className="sc-container">
              <div className={`sc-split sc-split--center ${flip ? "" : "sc-split--rev"}`}>
                {flip ? (
                  <Reveal>
                    <figure className="sc-figure sc-ar-landscape">
                      <Pic k={p.image} />
                    </figure>
                  </Reveal>
                ) : null}
                <Reveal delay={100}>
                  <span className="sc-num">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="sc-h2" style={{ margin: "1rem 0" }}>
                    {p.title}
                  </h2>
                  <p
                    className="sc-h4"
                    style={{
                      fontWeight: 400,
                      fontFamily: "var(--sc-serif)",
                      fontStyle: "italic",
                      fontSize: "1.5rem",
                    }}
                  >
                    {p.lead}
                  </p>
                  <p className="sc-body" style={{ marginTop: "1.25rem" }}>
                    {p.body}
                  </p>
                  <div className="sc-tags" style={{ marginTop: "1.5rem" }}>
                    {p.points.map((x) => (
                      <span key={x} className="sc-tag">
                        {x}
                      </span>
                    ))}
                  </div>
                  {p.id === "deeptech" ? (
                    <div style={{ marginTop: "2rem" }}>
                      <ArrowLink href="/school/research#deeptech">DeepTech integration</ArrowLink>
                    </div>
                  ) : null}
                </Reveal>
                {!flip ? (
                  <Reveal>
                    <figure className="sc-figure sc-ar-landscape">
                      <Pic k={p.image} />
                    </figure>
                  </Reveal>
                ) : null}
              </div>
            </div>
          </section>
        );
      })}

      <PartnerEngine tone="light" />
      <section className="sc-section sc-dark" id="online">
        <div className="sc-container">
          <SectionHead
            split
            eyebrow="The online model"
            title={
              <>
                Everything a cohort <em>needs, online.</em>
              </>
            }
          />
          <LiveClass />
          <div className="sc-tiles">
            {ONLINE_MODEL.map((o, i) => (
              <Reveal
                key={o.title}
                delay={(i % 4) * 50}
                className="sc-tile"
                style={{ minHeight: 180 }}
              >
                <span className="sc-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{o.title}</h3>
                <p>{o.body}</p>
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: "3rem" }}>
            <Notice>
              Every programme is delivered live online, with mentor reviews and live work for
              OrbitIQ’s industry partners. Session times are shared with your cohort calendar.
            </Notice>
          </div>
        </div>
      </section>

      <CTABand
        image="moe"
        title={
          <>
            See it in <em>a programme.</em>
          </>
        }
        primary={{ label: "Explore programmes", href: "/school/academics" }}
        secondary={{ label: "Student life", href: "/school/student-life" }}
      />
    </>
  );
}
