import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { seo } from "@/school/lib/seo";
import { BookSection } from "@/school/components/FlipBook";
import { cataloguePages } from "@/school/components/Books";
import { DIVISIONS } from "@/school/content/divisions";
import { PROGRAMMES, programmesByDivision } from "@/school/content/programmes";
import { ACADEMIC_CALENDAR } from "@/school/content/admissions";
import { DISCLOSURE } from "@/school/content/institution";
import { Btn, CTABand, SLink } from "@/school/components/primitives";
import { FAQ } from "@/school/components/Interactive";
import { ProgrammeFinder } from "@/school/components/ProgrammeFinder";
import {
  AcadHero,
  AssessDeck,
  EntryTickets,
  FormatRuler,
  Head,
  ProgrammeWall,
  StageLadder,
  TearCalendar,
} from "@/school/components/academics/AcadParts";

export const Route = createFileRoute("/school/academics/")({
  head: () =>
    seo(
      "Academics",
      "Five academic divisions and 15 professional programmes in applied intelligence, from FutureLab for school learners to the Executive & Enterprise Academy.",
      "/academics",
    ),
  component: Academics,
});

const ACADEMIC_FAQ = [
  {
    q: "Are OrbitIQ programmes degrees?",
    a: "No. They are professional educational programmes leading to an institution-issued programme certificate. They are not university degrees and do not imply degree equivalence.",
  },
  {
    q: "How are programmes delivered?",
    a: "Live online, with instructor-led sessions, applied laboratories, mentor reviews and cohort project work.",
  },
  {
    q: "Can I take a programme outside my discipline?",
    a: "Yes, where you meet the stated prerequisites. The programme finder shows which programmes suit each background.",
  },
  {
    q: "How long are programmes?",
    a: "Every programme runs in two formats: 4 months (₹4,999 for the founding cohort, regular ₹9,999) and 12 months (₹14,999, regular ₹29,999).",
  },
  {
    q: "How will I be assessed?",
    a: "Through applied laboratory work, technical evaluations, project reviews and a final presentation or defence. There is an emphasis on what you can build and explain.",
  },
  { q: "When does the academic year start?", a: ACADEMIC_CALENDAR.text },
];

const ASSESSMENT = [
  {
    t: "Applied laboratory work",
    b: "Exercises assessed for correctness, quality and the learner’s explanation of their approach.",
  },
  {
    t: "Technical evaluations",
    b: "Periodic assessments of conceptual understanding and problem-solving.",
  },
  {
    t: "Project reviews",
    b: "Structured reviews at design, implementation and evaluation stages.",
  },
  {
    t: "Presentation and defence",
    b: "A final demonstration with questions from mentors and peers.",
  },
  {
    t: "Applied Intelligence Portfolio",
    b: "A record of demonstrated work with mentor commentary.",
  },
];

function Academics() {
  return (
    <div className="ab ac sc-noar">
      <AcadHero divisions={DIVISIONS} programmes={PROGRAMMES.length} />

      <section className="ab-paper" id="divisions">
        <StageLadder divisions={DIVISIONS} progs={(d) => programmesByDivision(d.slug)} />
      </section>

      <section className="ab-dark ab-pad" id="finder">
        <div className="sc-container">
          <Head
            light
            label="Programme finder"
            title={
              <>
                Start from what <em>you already know.</em>
              </>
            }
            aside="Filter by stage, background, interest, objective, duration and format, or search in plain words. A BCom student will find business analytics and fintech; a biology student, computational life sciences; a doctoral scholar, research programmes."
          />
          <div className="ac-finder">
            <ProgrammeFinder />
          </div>
        </div>
      </section>

      <section className="ab-paper ab-pad" id="catalogue">
        <div className="sc-container">
          <Head
            label={`Programme catalogue · ${PROGRAMMES.length} programmes`}
            title={
              <>
                The complete <em>catalogue.</em>
              </>
            }
            aside="Fifteen programmes, each in a 4-month and a 12-month format. Pick a division to filter; open any programme for its curriculum, projects and entry requirements."
          />
          <ProgrammeWall divisions={DIVISIONS} programmes={PROGRAMMES} />
        </div>
      </section>

      <BookSection
        tone="ivory"
        title={
          <>
            The Programme Catalogue, <em>Turn by Turn</em>
          </>
        }
        lead="All five divisions and 15 programmes, generated from the live catalogue data."
        action={
          <Btn href="#catalogue" variant="dark">
            Browse the full list
          </Btn>
        }
        pages={cataloguePages()}
        label="Programme catalogue"
        note="Every programme: 4 months (₹4,999) or 12 months (₹14,999) for the founding cohort."
      />

      <section className="ab-dark ab-pad" id="formats">
        <div className="sc-container">
          <Head
            light
            label="Programme formats"
            title={
              <>
                Formats, <em>not degrees.</em>
              </>
            }
            aside="Every format drawn to scale against a 12-month rule, with its founding-cohort fee."
          />
          <FormatRuler divisions={DIVISIONS} />
        </div>
      </section>

      <section className="ab-ivory ab-pad" id="eligibility">
        <div className="sc-container">
          <Head
            label="Eligibility"
            title={
              <>
                Clear entry <em>requirements.</em>
              </>
            }
            aside="Every programme states the stage it is designed for and the prior knowledge it assumes. We never suggest a programme without its entry requirements."
          />
          <EntryTickets divisions={DIVISIONS} />
        </div>
      </section>

      <section className="ab-paper ab-pad" id="assessment">
        <div className="sc-container ab-split">
          <div className="ab-split__sticky">
            <span className="ab-label">Assessment</span>
            <h2 className="ab-h2">
              Assessed on <em>what you can do.</em>
            </h2>
            <p className="ac-muted">
              Assessment combines applied work, technical evaluation and presentation. Learners are
              asked to build, explain and defend, not only to recall.
            </p>
          </div>
          <AssessDeck items={ASSESSMENT} />
        </div>
      </section>

      <section className="ab-dark ab-pad" id="calendar">
        <div className="sc-container ac-calband">
          <TearCalendar />
          <div>
            <span className="ab-label is-light">Academic calendar</span>
            <h2 className="ab-h2 is-light">
              Cohorts with <em>defined start dates.</em>
            </h2>
            <p className="ac-muted is-light">{ACADEMIC_CALENDAR.text}</p>
            <SLink href="/school/admissions#enquire" className="sc-btn sc-btn--primary">
              Apply now <ArrowRight aria-hidden />
            </SLink>
          </div>
        </div>
      </section>

      <section className="ab-paper ab-pad" id="faq">
        <div className="sc-container ab-split">
          <div className="ab-split__sticky">
            <span className="ab-label">Frequently asked questions</span>
            <h2 className="ab-h2">
              Questions about <em>academics.</em>
            </h2>
            <p className="ac-muted">{DISCLOSURE.short}</p>
          </div>
          <div className="ac-faq">
            <FAQ items={ACADEMIC_FAQ} />
          </div>
        </div>
      </section>

      <CTABand
        image="closing"
        tone="photo"
        eyebrow="Admissions"
        title={
          <>
            Found a programme? <em>Apply now.</em>
          </>
        }
        primary={{ label: "Apply now", href: "/school/admissions#enquire" }}
        secondary={{ label: "How admissions work", href: "/school/admissions" }}
      />
    </div>
  );
}
