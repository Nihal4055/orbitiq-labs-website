import type { ReactNode } from "react";
import { DIVISIONS } from "../content/divisions";
import { PROGRAMMES, programmesByDivision, formatsFor, STAGES } from "../content/programmes";
import {
  MISSION,
  PRINCIPLES,
  VISION,
  PARENT_SYSTEMS,
  ONLINE_MODEL,
  DISCLOSURE,
} from "../content/institution";
import { FOUNDER } from "../content/leadership";
import {
  APPLICATION_STEPS,
  ASSESSMENT_PROCESS,
  FEES,
  SCHOLARSHIPS,
  ADMISSIONS_FAQ,
} from "../content/admissions";
import { CONFERENCE_PATHWAY, RESEARCH_AREAS, RESEARCH_PHILOSOPHY } from "../content/research";
import { MAG_SLOTS, divisionSlot, programmeSlot } from "../content/visual";
import { Pic, Slot } from "./primitives";
import {
  MPBack,
  MPContents,
  MPCover,
  MPData,
  MPFeature,
  MPImage,
  MPList,
  MPQuote,
  MPage,
} from "./FlipBook";

const DIV_COLORS = ["#c9a35f", "#6bb7c8", "#4f9be8", "#e0897b", "#7ccf9e", "#9a8cff"];

/* ───────────────────────── The Frontier Review (prototype) ───────────────────────── */
export function frontierReviewPages(): ReactNode[] {
  const T = "The Frontier Review";
  return [
    <MPCover
      key="c"
      image={<Slot def={MAG_SLOTS.reviewCover} alt="" />}
      kicker="OrbitIQ Labs School · Magazine"
      masthead="The Frontier Review"
      lines={[
        "Why every discipline needs applied intelligence",
        "Inside the research loop",
        "A conversation on building a different school",
      ]}
      issue="Issue 01"
      note="The Frontier Review"
    />,
    <MPContents
      key="toc"
      title="In this issue"
      intro="Essays, research notes and conversations from the school and OrbitIQ Labs."
      folio={{ n: 2, title: T }}
      items={[
        { k: "Essay", t: "The discipline of building", p: 3 },
        { k: "Explainer", t: "Inside the research loop", p: 5 },
        { k: "Conversation", t: "On building a different school", p: 7 },
        { k: "Photo essay", t: "Seeing the Earth from above", p: 9 },
        { k: "By the numbers", t: "The academic portfolio", p: 10 },
      ]}
    />,
    <MPFeature
      key="f1"
      kicker="Essay"
      title="The discipline of building"
      dek="Understanding a technology and being able to make it are different skills. Education should teach both."
      image={<Slot def={MAG_SLOTS.reviewFeature} alt="" />}
      folio={{ n: 3, title: T }}
      body={[
        "There is a moment in every technical education when a learner discovers that explaining an idea is not the same as making it work. The code does not compile, the model will not converge, the experiment returns noise.",
        "That moment is where real understanding begins. A school of applied intelligence is built around it: every concept is followed by something to build, test and defend.",
      ]}
    />,
    <MPFeature
      key="f1b"
      kicker="Essay, continued"
      title="Across every discipline"
      theme="paper"
      folio={{ n: 4, title: T }}
      body={[
        "A commerce student modelling credit risk, a biologist aligning sequences, a geographer classifying satellite images: each is doing applied intelligence. The tools differ; the habits are the same.",
        "Those habits are precise questions, honest measurement, careful reasoning about evidence and the willingness to show your work to others. They transfer between fields better than any single tool.",
        "That is why the school is organised by stage of learning rather than by department, and why its programmes welcome learners from science, commerce, the arts and design alike.",
      ]}
    />,
    <MPList
      key="loop"
      kicker="Explainer"
      title="Inside the research loop"
      theme="ink"
      folio={{ n: 5, title: T }}
      items={[
        { t: "Ingest", b: "Gather evidence: papers, datasets, protocols." },
        { t: "Remember", b: "Structure it so nothing is lost between steps." },
        { t: "Reason", b: "Connect claims, find gaps, challenge assumptions." },
        { t: "Discover", b: "Form hypotheses and design the test that could break them." },
        { t: "Publish", b: "Report results with every claim traced to its source." },
      ]}
    />,
    <MPQuote
      key="q1"
      quote="We do not shorten the path to discovery. We remove everything that was never the path."
      by="OrbitIQ Labs · The Doctrine"
      folio={{ n: 6, title: T }}
    />,
    <MPImage
      key="int-img"
      image={<Slot def={MAG_SLOTS.reviewInterview} alt="" />}
      kicker="Conversation"
      caption="On building a different school"
    />,
    <MPFeature
      key="int"
      kicker="Conversation"
      title="Building a different future for applied education"
      folio={{ n: 8, title: T }}
      body={[
        FOUNDER.message.lead,
        "In conversation with the founder on why OrbitIQ built a school around live industry and research work.",
      ]}
    />,
    <MPImage
      key="photo"
      image={<Slot def={MAG_SLOTS.reviewPhoto} alt="" />}
      kicker="Photo essay"
      caption="Seeing the Earth from above: how satellite data turns into climate intelligence."
    />,
    <MPData
      key="data"
      kicker="By the numbers"
      title="The academic portfolio"
      folio={{ n: 10, title: T }}
      data={DIVISIONS.map((d, i) => ({
        label: d.shortName,
        value: programmesByDivision(d.slug).length,
        color: DIV_COLORS[i],
      }))}
      note="Programmes per division in the school’s planning catalogue."
    />,
    <MPQuote
      key="q2"
      theme="amber"
      quote="Developing Minds. Defining New Frontiers."
      by="OrbitIQ Labs School of Applied Intelligence & Research"
      folio={{ n: 11, title: T }}
    />,
    <MPBack
      key="b"
      line="The Frontier Review"
      sub="The institutional magazine of OrbitIQ School"
    />,
  ];
}

/* ───────────────────────── Prospectus (About) ───────────────────────── */
export function prospectusPages(): ReactNode[] {
  const T = "Prospectus";
  return [
    <MPCover
      key="c"
      image={<Slot def={MAG_SLOTS.prospectusCover} alt="" />}
      kicker="OrbitIQ Labs"
      masthead="School of Applied Intelligence & Research"
      lines={[
        "Learn. Build. Discover. Apply.",
        "Six divisions · 35 programmes",
        "Online, live, cohort-based",
      ]}
      issue="Prospectus"
    />,
    <MPFeature
      key="story"
      kicker="Our story"
      title="Why a DeepTech organisation is building a school"
      image={<Pic k="logoWall" />}
      folio={{ n: 2, title: T }}
      body={[
        "OrbitIQ Labs builds infrastructure for autonomous science. Doing that work has shown how much depends on people who combine depth with the ability to build, test and explain.",
        "The school exists to develop those people, at every stage and in every discipline.",
      ]}
    />,
    <MPQuote
      key="v"
      theme="navy"
      quote={VISION.text}
      by="Vision"
      folio={{ n: 3, title: T }}
    />,
    <MPQuote
      key="m"
      theme="ink"
      quote={MISSION.text}
      by="Mission"
      folio={{ n: 4, title: T }}
    />,
    <MPList
      key="p"
      kicker="Educational model"
      title="Six principles"
      folio={{ n: 5, title: T }}
      items={PRINCIPLES.map((p) => ({ t: p.title, b: p.body.split(". ")[0] + "." }))}
    />,
    <MPList
      key="d"
      kicker="Academic structure"
      title="Six divisions"
      theme="ink"
      folio={{ n: 6, title: T }}
      items={DIVISIONS.map((d) => ({ t: d.name, b: d.audience }))}
    />,
    <MPImage
      key="office"
      image={<Pic k="workspace1" />}
      kicker="The environment"
      caption="The OrbitIQ Labs office, where the company develops its systems."
    />,
    <MPList
      key="eco"
      kicker="The OrbitIQ ecosystem"
      title="Systems, as published"
      folio={{ n: 8, title: T }}
      items={PARENT_SYSTEMS.map((s) => ({ t: `${s.name} · ${s.status}`, b: s.line }))}
    />,
    <MPList
      key="online"
      kicker="Institutional model"
      title="Online, deliberately"
      theme="paper"
      folio={{ n: 9, title: T }}
      items={ONLINE_MODEL.slice(0, 6).map((o) => ({ t: o.title, b: o.body }))}
    />,
    <MPImage
      key="founder"
      image={<Pic k="founderLecture" />}
      kicker="Founder"
      caption={`${FOUNDER.name} · ${FOUNDER.title}`}
    />,
    <MPFeature
      key="disc"
      kicker="What we are"
      title="An honest institution"
      theme="paper"
      folio={{ n: 11, title: T }}
      body={[DISCLOSURE.short]}
    />,
    <MPBack
      key="b"
      line="Developing Minds. Defining New Frontiers."
      sub="Prospectus"
    />,
  ];
}

/* ───────────────────────── Programme catalogue (Academics) — generated ───────────────────────── */
export function cataloguePages(): ReactNode[] {
  const T = "Programme Catalogue";
  const pages: ReactNode[] = [
    <MPCover
      key="c"
      image={<Slot def={MAG_SLOTS.catalogueCover} alt="" />}
      kicker="OrbitIQ Labs School"
      masthead="Programme Catalogue"
      lines={[
        `${PROGRAMMES.length} professional programmes`,
        `${DIVISIONS.length} academic divisions`,
        "From school learners to the executive suite",
      ]}
      issue="Programme catalogue"
    />,
    <MPContents
      key="toc"
      title="Divisions"
      folio={{ n: 2, title: T }}
      items={DIVISIONS.map((d, i) => ({ k: `Division ${d.n}`, t: d.name, p: 3 + i * 2 }))}
    />,
  ];
  DIVISIONS.forEach((d, i) => {
    const progs = programmesByDivision(d.slug);
    pages.push(
      <div
        key={`${d.slug}-a`}
        className="sc-mp sc-mp--division"
        style={{ ["--acc" as string]: DIV_COLORS[i] }}
      >
        <div className="sc-mp__bleed">
          <Slot def={divisionSlot(d)} alt="" />
        </div>
        <div className="sc-mp__division">
          <span>{d.n}</span>
          <b>{d.name}</b>
          <small>{d.audience}</small>
          <p>{d.purpose}</p>
        </div>
      </div>,
      <MPage key={`${d.slug}-b`} theme="paper" folio={{ n: 4 + i * 2, title: T }}>
        <p className="sc-mp__kicker" style={{ color: DIV_COLORS[i] }}>
          {d.shortName} · {progs.length} programmes
        </p>
        <ol className="sc-mp__progs">
          {progs.map((p) => (
            <li key={p.slug}>
              <div className="sc-mp__progthumb">
                <Slot def={programmeSlot(p)} alt="" />
              </div>
              <div>
                <b>{p.title}</b>
                <small>
                  {formatsFor(p)
                    .map((f) => f.duration)
                    .join(" · ")}{" "}
                  · {p.stages.map((s) => STAGES[s]).join(", ")}
                </small>
              </div>
            </li>
          ))}
        </ol>
      </MPage>,
    );
  });
  pages.push(
    <MPData
      key="data"
      kicker="Overview"
      title="Programmes by division"
      folio={{ n: 15, title: T }}
      data={DIVISIONS.map((d, i) => ({
        label: d.shortName,
        value: programmesByDivision(d.slug).length,
        color: DIV_COLORS[i],
      }))}
      note="Every programme: 4 months (₹2,850) or 12 months (₹7,500) for the founding cohort."
    />,
    <MPBack key="b" line="Find your programme" sub="orbitiqlabs.space/school/academics" />,
  );
  return pages;
}

/* ───────────────────────── Research Notes (Research) ───────────────────────── */
export function researchNotesPages(): ReactNode[] {
  const T = "OrbitIQ Research Notes";
  return [
    <MPCover
      key="c"
      image={<Slot def={MAG_SLOTS.notesCover} alt="" />}
      kicker="Technical-note series"
      masthead="Research Notes"
      lines={["Methods, reproductions and student work", "Evidence before claims"]}
      issue="Series 01"
      note="OrbitIQ Research Notes"
    />,
    <MPList
      key="phil"
      kicker="Editorial standard"
      title="Four commitments"
      folio={{ n: 2, title: T }}
      items={RESEARCH_PHILOSOPHY.map((r) => ({ t: r.title, b: r.body.split(". ")[0] + "." }))}
    />,
    <MPFeature
      key="fig"
      kicker="Note format"
      title="What a note contains"
      image={<Slot def={MAG_SLOTS.notesFigure} alt="" />}
      folio={{ n: 3, title: T }}
      body={[
        "Each note states a question, the method, the result, and what would change the conclusion. Code and data accompany every figure.",
        "Selected student work is published after mentor and editorial review.",
      ]}
    />,
    <MPList
      key="areas"
      kicker="Areas"
      title="Where notes come from"
      theme="ink"
      folio={{ n: 4, title: T }}
      items={RESEARCH_AREAS.map((r) => ({ t: r.title, b: r.tags.join(" · ") }))}
    />,
    <MPList
      key="path"
      kicker="Pathway"
      title="From note to conference"
      folio={{ n: 5, title: T }}
      items={CONFERENCE_PATHWAY.map((s) => ({ t: s.step, b: s.body }))}
    />,
    <MPBack key="b" line="OrbitIQ Research Notes" sub="Research notes from OrbitIQ Labs" />,
  ];
}

/* ───────────────────────── Admissions guide ───────────────────────── */
export function admissionsGuidePages(): ReactNode[] {
  const T = "Admissions Guide";
  return [
    <MPCover
      key="c"
      image={<Slot def={MAG_SLOTS.admissionsCover} alt="" />}
      kicker="OrbitIQ Labs School"
      masthead="Admissions Guide"
      lines={["How to choose, apply and begin", "Founding cohort open now"]}
      issue="Founding cohort"
    />,
    <MPList
      key="steps"
      kicker="Process"
      title="Six steps to admission"
      folio={{ n: 2, title: T }}
      items={APPLICATION_STEPS.map((s) => ({ t: s.title, b: s.body }))}
    />,
    <MPList
      key="div"
      kicker="Eligibility"
      title="Who each division is for"
      theme="ink"
      folio={{ n: 3, title: T }}
      items={DIVISIONS.map((d) => ({ t: d.shortName, b: d.audience }))}
    />,
    <MPList
      key="ass"
      kicker="Assessment"
      title="How decisions are made"
      folio={{ n: 4, title: T }}
      items={ASSESSMENT_PROCESS.map((a) => ({ t: a.title, b: a.body }))}
    />,
    <MPList
      key="sch"
      kicker="Scholarships"
      title="A framework in design"
      theme="navy"
      folio={{ n: 5, title: T }}
      items={SCHOLARSHIPS.concepts.map((c) => ({ t: c.title, b: c.body }))}
    />,
    <MPFeature
      key="fees"
      kicker="Fees & calendar"
      title="To be published"
      folio={{ n: 6, title: T }}
      body={[FEES.text, "Your cohort start date is confirmed when you are admitted."]}
    />,
    <MPList
      key="faq"
      kicker="Questions"
      title="Good to know"
      folio={{ n: 7, title: T }}
      items={ADMISSIONS_FAQ.slice(0, 5).map((f) => ({ t: f.q, b: f.a }))}
    />,
    <MPBack key="b" line="Apply for the founding cohort" sub="orbitiqlabs.space/school/admissions" />,
  ];
}
