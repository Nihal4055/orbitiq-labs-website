import { createFileRoute } from "@tanstack/react-router";
import { EventReel } from "@/school/components/EventReel";
import { seo } from "@/school/lib/seo";
import { EVENTS } from "@/school/content/events";
import { CTABand } from "@/school/components/primitives";
import { EventRow } from "@/school/components/Cards";
import { Head } from "@/school/components/academics/AcadParts";
import {
  EventsHero,
  FilmArchive,
  FormatBars,
  RunOfShow,
  TicketProgramme,
} from "@/school/components/events/EventsParts";

export const Route = createFileRoute("/school/events/")({
  head: () =>
    seo(
      "Frontier Forum & Events",
      "The Frontier Forum, masterclasses, research seminars, workshops and student demonstrations at OrbitIQ School.",
      "/events",
    ),
  component: Events,
});

function Events() {
  const past = EVENTS.filter((e) => e.past);
  return (
    <div className="ab ev sc-noar">
      <EventsHero />

      <section className="sc-dark sc-reel-sec" id="frontier-forum">
        <EventReel
          events={EVENTS.filter((e) => e.video)}
          head={
            <div className="sc-reel__title">
              <span className="sc-reel__tag">The Frontier Forum · featured</span>
              <h2>
                Four ideas <em>worth a whole evening.</em>
              </h2>
              <p>Talks, masterclasses, showcases and challenges for the founding cohort and the public.</p>
            </div>
          }
        />
      </section>

      <section className="ab-paper ab-pad" id="upcoming">
        <div className="sc-container">
          <Head
            label="Upcoming"
            title={
              <>
                The event <em>programme.</em>
              </>
            }
            aside="Every event has its theme and audience set. Filter by format, then open a ticket for the full description."
          />
          <TicketProgramme />
        </div>
      </section>

      <section className="ab-dark ab-pad" id="formats">
        <div className="sc-container ev-two">
          <div>
            <Head
              light
              label="Event formats"
              title={
                <>
                  Nine formats, <em>one programme.</em>
                </>
              }
            />
            <FormatBars />
          </div>
          <div id="run-of-show">
            <RunOfShow />
          </div>
        </div>
      </section>

      <section className="ab-ivory ab-pad" id="archive">
        <div className="sc-container">
          <Head
            label="Past event archive"
            title={
              <>
                Moments <em>from the archive.</em>
              </>
            }
          />
          {past.length ? past.map((e) => <EventRow key={e.slug} e={e} />) : <FilmArchive />}
        </div>
      </section>

      <CTABand
        image="closing"
        tone="photo"
        eyebrow="Frontier Forum"
        title={
          <>
            Be in the room <em>when it opens.</em>
          </>
        }
        lead="Get in touch to hear about new sessions and speakers first."
        primary={{ label: "Contact us", href: "/school/contact" }}
        secondary={{ label: "News & media", href: "/school/news" }}
      />
    </div>
  );
}
