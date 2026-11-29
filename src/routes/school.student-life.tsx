import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { seo } from "@/school/lib/seo";
import { STORIES } from "@/school/content/visual";
import { StoryStack } from "@/school/components/Visuals";
import {
  COLLABORATION,
  COMMUNITY_DAY,
  RECOGNITION,
  SOCIETIES,
  STUDENT_EVENTS,
  STUDENT_PUBLICATIONS,
} from "@/school/content/studentLife";
import { activeInitiatives } from "@/school/content/initiatives";
import { CTABand, SLink } from "@/school/components/primitives";
import { img, Label } from "@/school/components/about/AboutParts";
import { Head } from "@/school/components/academics/AcadParts";
import {
  EventDrum,
  LifeHero,
  Noticeboard,
  PhotoRiver,
  SocietyPatches,
  TeamForm,
  WeekBoard,
} from "@/school/components/studentlife/LifeParts";

export const Route = createFileRoute("/school/student-life")({
  head: () =>
    seo(
      "Student Life",
      "A digital student community: cohorts, six technical societies, events, collaboration, publications and recognition at OrbitIQ School.",
      "/student-life",
    ),
  component: StudentLife,
});

const MOMENTS = [
  "strip-community-1",
  "strip-community-2",
  "strip-community-3",
  "strip-community-4",
  "strip-community-5",
  "strip-community-6",
  "strip-community-7",
  "strip-community-8",
  "learn",
  "build",
  "apply",
  "story-home-1",
  "story-home-2",
  "sc2",
  "closing",
];

function StudentLife() {
  return (
    <div className="ab sl sc-noar">
      <LifeHero />

      <div className="ab-marquee" aria-hidden>
        <div>
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={i}>
              Log in <i>✦</i> <em>Show up</em> <i>✦</i> Build together <i>✦</i> <em>Present</em>{" "}
              <i>✦</i> Find your people <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      <section className="ab-paper" id="community">
        <span id="online" />
        <WeekBoard items={COMMUNITY_DAY} />
      </section>

      <section className="ab-paper" style={{ paddingBottom: "clamp(4rem, 6vw, 7rem)" }}>
        <div className="sc-container">
          <StoryStack group={STORIES.studentLife} />
        </div>
      </section>

      <section className="sl-denim ab-pad" id="societies">
        <div className="sc-container">
          <Head
            light
            label="Technical societies"
            title={
              <>
                Six societies. <em>Shared obsessions.</em>
              </>
            }
            aside="Learner-led societies organised around technical interests, open to learners from every division. Pick a patch."
          />
          <SocietyPatches items={SOCIETIES} />
        </div>
      </section>

      <section className="ab-ivory ab-pad" id="events">
        <div className="sc-container sl-events">
          <div className="sl-events__copy">
            <Label>Student events</Label>
            <h2 className="ab-h2">
              Something to <em>show up for.</em>
            </h2>
            <p className="ac-muted">
              Seminars, masterclasses, talks, workshops, hackathons and demonstrations, held online
              and open across divisions. Scroll to turn the drum.
            </p>
            <div id="challenges">
              <SLink href="/school/events" className="sc-btn sc-btn--dark">
                Frontier Forum & events <ArrowRight aria-hidden />
              </SLink>
            </div>
          </div>
          <EventDrum items={STUDENT_EVENTS} />
          <figure className="sl-events__ph">
            <img src={img("Research-presentation")} alt="A learner giving a research presentation to an audience" />
            <figcaption>Research presentation</figcaption>
          </figure>
        </div>
      </section>

      <section className="ab-dark ab-pad" id="collaboration">
        <div className="sc-container">
          <Head
            light
            label="Peer collaboration"
            title={
              <>
                Better work, <em>together.</em>
              </>
            }
            aside="Teams are formed across disciplines, so the same problem gets a biologist’s question, an engineer’s build and a designer’s eye."
          />
          <TeamForm items={COLLABORATION} />
        </div>
      </section>

      <section className="ab-paper ab-pad" id="showcase">
        <div className="sc-container">
          <Head
            label="Publications & recognition"
            title={
              <>
                Work worth <em>pinning up.</em>
              </>
            }
            aside="Where learners publish, present and get recognised for what they make."
          />
          <Noticeboard notes={STUDENT_PUBLICATIONS} ribbons={RECOGNITION} />
        </div>
      </section>

      <section className="ab-ivory ab-pad" id="initiatives">
        <div className="sc-container">
          <Head
            label="Community initiatives"
            title={
              <>
                Built by learners, <em>and growing.</em>
              </>
            }
            aside="Initiatives learners can join alongside their programme."
          />
          <div className="ab-inits">
            {activeInitiatives("community")
              .concat(activeInitiatives("innovation").slice(0, 2))
              .map((it, i) => (
                <article key={it.id} className="ab-init">
                  <span className="ab-init__n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="ab-init__s">Open to learners</span>
                  <h3>{it.title}</h3>
                  <p>{it.body}</p>
                </article>
              ))}
          </div>
          <p className="sl-fine">
            Student life runs live online, so societies, partner squads and showcases bring together learners from every city.
          </p>
        </div>
      </section>


      <section className="ab-dark sl-moments" id="moments">
        <div className="sc-container sl-moments__grid">
          <div className="sl-moments__copy">
            <Label light>Moments</Label>
            <h2 className="ab-h2 is-light">
              Life in <em>the cohort.</em>
            </h2>
            <p className="ac-muted is-light">
              Snapshots from the OrbitIQ Labs office and the people around the school. Learner
              moments will join them once cohorts begin.
            </p>
            <SLink href="/school/admissions#enquire" className="sc-btn sc-btn--primary">
              Apply now <ArrowRight aria-hidden />
            </SLink>
          </div>
          <PhotoRiver photos={MOMENTS} />
        </div>
      </section>

      <CTABand
        image="closing"
        tone="photo"
        eyebrow="Student life"
        title={
          <>
            Find your <em>people.</em>
          </>
        }
        primary={{ label: "Apply now", href: "/school/admissions#enquire" }}
        secondary={{ label: "Learning experience", href: "/school/learning" }}
      />
    </div>
  );
}
