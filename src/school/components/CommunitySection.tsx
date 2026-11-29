import { ArrowRight } from "lucide-react";
import { slotImage } from "../content/slots";
import { Reveal, SLink } from "./primitives";
import { ImageStrip } from "./Visuals";
import { STRIPS } from "../content/visual";

/**
 * Homepage "Student community" — a bento of the community formats planned for
 * the first intakes. Each tile reads `community-<id>.jpg` from the slots
 * folder when present, otherwise falls back to an existing OrbitIQ photo.
 */
const RITUALS = [
  {
    id: "pods",
    fallback: "story-home-3",
    kicker: "Every week",
    title: "Cohort pods",
    body: "Small groups who start together, meet weekly and keep each other going through the hard modules.",
    pos: "50% 50%",
  },
  {
    id: "paper-circles",
    fallback: "sc2",
    kicker: "Read, then argue",
    title: "Paper circles",
    body: "Pick a paper, pull it apart together, and decide whether you believe it.",
    pos: "50% 55%",
  },
  {
    id: "demo-days",
    fallback: "strip-community-6",
    kicker: "Show the work",
    title: "Demo days",
    body: "Present what you built to peers and practitioners, and take the hard questions.",
    pos: "50% 45%",
  },
  {
    id: "mentor-hours",
    fallback: "story-home-2",
    kicker: "Ask a builder",
    title: "Mentor hours",
    body: "Open time with people who ship AI at OrbitIQ Labs.",
    pos: "60% 40%",
  },
  {
    id: "build-nights",
    fallback: "strip-community-5",
    kicker: "Make something",
    title: "Build nights",
    body: "Evenings for side projects, with mentors on hand when you get stuck.",
    pos: "30% 55%",
  },
  {
    id: "coffee-chats",
    fallback: "strip-community-4",
    kicker: "Find your people",
    title: "Coffee chats",
    body: "Unhurried conversations with peers and mentors, where a lot of good ideas start.",
    pos: "50% 35%",
  },
];

export function CommunitySection() {
  return (
    <section className="sc-section sc-light sc-cm-sec" id="community">
      <div className="sc-container">
        <div className="sc-cm__head">
          <Reveal>
            <span className="sc-rrsec__tag">Student community</span>
            <h2 className="sc-cm__title">
              Your cohort is <em>your campus.</em>
            </h2>
          </Reveal>
          <Reveal delay={120} className="sc-cm__lead">
            <p>
              Online first doesn’t mean learning alone. Every learner joins a cohort, a project team
              and the circles that match what they care about, with mentors close by.
            </p>
            <SLink href="/school/student-life" className="sc-btn sc-btn--dark">
              Explore student life <ArrowRight aria-hidden />
            </SLink>
          </Reveal>
        </div>

        <ul className="sc-cm">
          {RITUALS.map((r, i) => {
            const src = slotImage(`community-${r.id}`) ?? slotImage(r.fallback);
            return (
              <Reveal as="li" key={r.id} delay={(i % 3) * 90} className={`sc-cm__tile is-${i}`}>
                {src ? (
                  <img src={src} alt="" loading="lazy" style={{ objectPosition: r.pos }} />
                ) : null}
                <span className="sc-cm__shade" aria-hidden />
                <div className="sc-cm__text">
                  <span className="sc-cm__kicker">{r.kicker}</span>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
        <p className="sc-cm__note">
          Community formats run with every cohort, online and across cities.
        </p>
      </div>
      <div className="sc-cm__strips">
        <ImageStrip tiles={STRIPS.community} />
      </div>
    </section>
  );
}
