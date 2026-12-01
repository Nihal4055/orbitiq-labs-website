import { createFileRoute, redirect } from "@tanstack/react-router";
import { SHOW_FACULTY } from "@/school/content/navigation";
import { seo } from "@/school/lib/seo";
import { CTABand } from "@/school/components/primitives";
import { MentorInterestForm } from "@/school/components/Forms";
import { Label } from "@/school/components/about/AboutParts";
import { Head } from "@/school/components/academics/AcadParts";
import {
  AppointmentBoard,
  ContributeTickets,
  ExpertiseReel,
  FacultyHero,
  FacultyResearch,
  FacultyStage,
} from "@/school/components/faculty/FacultyParts";

export const Route = createFileRoute("/school/faculty")({
  beforeLoad: () => {
    if (!SHOW_FACULTY) throw redirect({ to: "/school/about", hash: "leadership" });
  },
  head: () =>
    seo(
      "Faculty & Mentors",
      "Academic faculty, research scientists, technical mentors, industry practitioners and visiting experts at OrbitIQ School. Only verified profiles are published.",
      "/faculty",
    ),
  component: Faculty,
});

function Faculty() {
  return (
    <div className="ab fa sc-noar">
      <FacultyHero />

      <section className="ab-paper ab-pad" id="faculty">
        <div className="sc-container">
          <Head
            label="Meet the faculty"
            title={
              <>
                The people <em>at the front of the room.</em>
              </>
            }
            aside="Confirmed faculty and mentors, each still working in research, engineering or academic leadership. Pick a person to open their profile."
          />
          <FacultyStage />
        </div>
      </section>

      <section className="ab-ivory ab-pad" id="appointments">
        <div className="sc-container">
          <Head
            label="Seven kinds of teacher"
            title={
              <>
                Every seat, <em>filled or still open.</em>
              </>
            }
            aside="The school teaches through seven roles. This board shows who is confirmed in each and which fields we are still appointing for."
          />
          <AppointmentBoard />
        </div>
      </section>

      <ExpertiseReel />

      <section className="ab-dark ab-pad" id="research">
        <div className="sc-container">
          <Head
            light
            label="Faculty research"
            title={
              <>
                Research by the people <em>who teach it.</em>
              </>
            }
            aside="Papers by school faculty, as listed in the OrbitIQ Labs research record. Further highlights will be added as faculty are appointed."
          />
          <FacultyResearch />
        </div>
      </section>

      <section className="ab-paper ab-pad" id="become-mentor">
        <div className="sc-container fa-join">
          <div id="opportunities">
            <Label>Become a mentor · Academic opportunities</Label>
            <h2 className="ab-h2">
              Teach, mentor <em>or supervise.</em>
            </h2>
            <p className="ac-muted">
              We are interested in hearing from researchers, engineers, educators and practitioners
              who would like to teach, mentor projects, supervise research or deliver masterclasses.
            </p>
            <ContributeTickets />
          </div>
          <div className="fa-sheet">
            <span className="fa-sheet__stamp" aria-hidden>
              Mentor interest
            </span>
            <MentorInterestForm />
          </div>
        </div>
      </section>

      <CTABand
        image="closing"
        tone="photo"
        eyebrow="Faculty"
        title={
          <>
            Learn from <em>practice.</em>
          </>
        }
        primary={{ label: "Explore programmes", href: "/school/academics" }}
        secondary={{ label: "Contact", href: "/school/contact" }}
      />
    </div>
  );
}
