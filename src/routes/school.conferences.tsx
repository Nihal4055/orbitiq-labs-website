import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/school/lib/seo";
import { CONFERENCE_WORDING } from "@/school/content/research";
import { ArrowRight } from "lucide-react";
import { SLink } from "@/school/components/primitives";
import { FAQ } from "@/school/components/Interactive";
import {
  AbstractBuilder,
  ConfHero,
  PathwayMorph,
  SupportKit,
  WorldBoard,
} from "@/school/components/conferences/ConferenceParts";
export const Route = createFileRoute("/school/conferences")({
  head: () =>
    seo(
      "National & International Conference Opportunities",
      "Mentorship and institutional support for preparing and presenting research at appropriate national and international conferences.",
      "/conferences",
    ),
  component: Conferences,
});

const FAQS = [
  {
    q: "Who is eligible for conference support?",
    a: "Learners and researchers whose work reaches the standard for external submission, identified with their mentors. Support is selective.",
  },
  {
    q: "Will OrbitIQ pay for my travel or registration?",
    a: CONFERENCE_WORDING.conditions,
  },
  {
    q: "Do you guarantee acceptance?",
    a: "No. Acceptance is decided by each conference’s independent peer-review process.",
  },
  {
    q: "Which conferences?",
    a: "Venues are chosen with your mentor to suit the scope and quality of the work, from national meetings to international conferences.",
  },
];

function Conferences() {
  return (
    <div className="ab cf sc-noar">
      <ConfHero />

      <section className="cf-sec is-paper" id="pathway">
        <div className="sc-container">
          <div className="cf-head">
            <div>
              <span className="cf-k">The conference pathway</span>
              <h2 className="cf-h2">
                Six steps <em>from project to podium.</em>
              </h2>
            </div>
            <p>
              One piece of work, followed from a mentor’s first question to a conference session.
              Watch it change at every step, or pick a step.
            </p>
          </div>
          <PathwayMorph />
        </div>
      </section>

      <section className="cf-sec is-ink" id="support">
        <div className="sc-container">
          <div className="cf-head">
            <div>
              <span className="cf-k is-light">Support available</span>
              <h2 className="cf-h2 is-light">
                The mentor kit <em>behind every submission.</em>
              </h2>
            </div>
            <p className="is-light">
              What selected participants receive while they prepare their work for an external
              venue.
            </p>
          </div>
          <SupportKit />
        </div>
      </section>

      <section className="cf-sec is-night" id="venues">
        <div className="sc-container">
          <div className="cf-head">
            <div>
              <span className="cf-k is-light">From India to the world</span>
              <h2 className="cf-h2 is-light">
                Work good enough <em>to travel.</em>
              </h2>
            </div>
            <p className="is-light">
              Presenting at strong national venues builds confidence, feedback and a first research
              record. For work of sufficient quality, mentors help identify international venues
              whose scope and standards suit it.
            </p>
          </div>
          <WorldBoard />
        </div>
      </section>

      <section className="cf-sec is-sun" id="abstract">
        <div className="sc-container">
          <div className="cf-head">
            <div>
              <span className="cf-k">Try it · the abstract</span>
              <h2 className="cf-h2">
                Every talk starts <em>with 150 words.</em>
              </h2>
            </div>
            <p>
              Reviewers decide in a minute. Tick the parts a strong abstract states and watch an
              example come together.
            </p>
          </div>
          <AbstractBuilder />
        </div>
      </section>

      <section className="cf-sec is-ink" id="faq">
        <div className="sc-container cf-faq">
          <div>
            <span className="cf-k is-light">Questions</span>
            <h2 className="cf-h2 is-light">
              Frequently <em>asked.</em>
            </h2>
          </div>
          <FAQ items={FAQS} />
        </div>
      </section>

      <section className="cf-sec is-night cf-cta" id="contact">
        <div className="sc-container cf-cta__in">
          <span className="cf-k is-light">Your next step</span>
          <h2 className="cf-h2 is-light">
            Have research <em>worth presenting?</em>
          </h2>
          <p>
            Bring the question, the data or a half-finished draft. A mentor will tell you honestly
            how far it is from a conference session, and what to do next.
          </p>
          <div className="cf-cta__btns">
            <SLink href="/school/contact" className="sc-btn sc-btn--primary">
              Contact the research team <ArrowRight aria-hidden />
            </SLink>
            <SLink href="/school/research" className="sc-btn sc-btn--ghost">
              Research & Innovation <ArrowRight aria-hidden />
            </SLink>
          </div>
        </div>
      </section>
    </div>
  );
}
