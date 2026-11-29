import { useEffect, useState } from "react";
import { PageFeedback, ReadingProgress } from "../Engage";
import { capstoneSlot, programmeSlot } from "../../content/visual";
import type { RoadmapStage } from "../../content/research";
import { RibbonRoadmap } from "../RibbonRoadmap";
import { SakugaHint } from "../Sakuga";
import {
  CareerPath,
  GlanceStrip,
  MixBars,
  ModuleExplorer,
  OutcomesGrid,
  SignatureCards,
  ToolsMarquee,
} from "../ProgrammeVisuals";
import { divisionBySlug } from "../../content/divisions";
import {
  ADMISSION_LABEL,
  BACKGROUNDS,
  PROGRAMMES,
  STAGES,
  formatsFor,
  programmeBySlug,
} from "../../content/programmes";
import { DISCLOSURE } from "../../content/institution";
import { FEES } from "../../content/admissions";
import { ArrowLink, Btn, Eyebrow, Notice, Slot, Reveal, SLink, StatusTag, Price } from "../primitives";
import { FAQ } from "../Interactive";
import { ProgrammeCard } from "../Cards";
import { AdmissionsEnquiryForm } from "../Forms";

/**
 * The original programme page, kept as the fallback for programmes whose
 * dedicated page has not been built yet. Remove once all 13 are rebuilt.
 */
const SECTIONS = [
  ["overview", "Overview"],
  ["who", "Who should apply"],
  ["explore", "What you’ll explore"],
  ["curriculum", "Curriculum"],
  ["structure", "Roadmap"],
  ["applied", "Applied learning"],
  ["projects", "Capstone"],
  ["assessment", "Assessment"],
  ["outcomes", "Outcomes"],
  ["careers", "Careers"],
  ["eligibility", "Eligibility"],
  ["duration", "Duration"],
  ["faq", "FAQs"],
  ["apply", "Apply"],
] as const;

function useActiveSection() {
  const [active, setActive] = useState<string>("overview");
  useEffect(() => {
    const els = SECTIONS.map(([id]) => document.getElementById(id)).filter(
      Boolean,
    ) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return active;
}

export function LegacyProgrammePage({ slug }: { slug: string }) {
  const p = programmeBySlug(slug)!;
  const d = divisionBySlug(p.division)!;
  const formats = formatsFor(p);
  const active = useActiveSection();
  const related = PROGRAMMES.filter(
    (x) =>
      x.slug !== p.slug &&
      (x.division === p.division || x.interests.some((i) => p.interests.includes(i))),
  ).slice(0, 6);

  const faqs = [
    {
      q: "Is this a degree?",
      a: "No. It is a professional educational programme leading to an institution-issued programme certificate. It is not a university degree and does not imply degree equivalence.",
    },
    { q: "What do I need before I start?", a: p.prerequisites },
    { q: "How is the programme delivered?", a: d.delivery },
    { q: "What does it cost?", a: FEES.text },
    ...d.faqs,
  ].filter((f, i, arr) => arr.findIndex((x) => x.q === f.q) === i);

  const half = Math.ceil(p.modules.length / 2);
  const ph = (i: number) => d.structure[i]?.phase ?? `Stage ${i + 1}`;
  const roadmap: RoadmapStage[] = [
    {
      label: "Stage 1",
      goal: ph(0),
      groups: p.modules.slice(0, half).map((m) => ({ title: m.title, items: m.topics })),
    },
    {
      label: "Stage 2",
      goal: ph(1),
      groups: p.modules.slice(half).map((m) => ({ title: m.title, items: m.topics })),
    },
    {
      label: "Stage 3",
      goal: ph(2),
      groups: [
        { title: "Projects", items: p.projects },
        { title: "Signature experiences", items: p.signature.map((x) => x.title) },
      ],
    },
    {
      label: "Stage 4",
      goal: ph(3),
      paragraphs: [
        `${p.capstone.title}: ${p.capstone.body}`,
        `Assessed through ${d.assessment.map((x) => x.method.toLowerCase()).join(", ")}.`,
        "Every learner leaves with an Applied Intelligence Portfolio and an institution-issued programme certificate.",
      ],
    },
  ];

  return (
    <>
      <section className="sc-pghero" style={{ ["--accent" as string]: d.accent }}>
        <div className="sc-pghero__media" aria-hidden>
          <Slot def={programmeSlot(p)} eager alt="" />
        </div>
        <div className="sc-container sc-pghero__inner">
          <nav aria-label="Breadcrumb" className="sc-fade-up" style={{ ["--d" as string]: "0.1s" }}>
            <ol className="sc-crumbs">
              <li>
                <SLink href="/school">School</SLink>
              </li>
              <li>
                <SLink href="/school/academics">Academics</SLink>
              </li>
              <li>
                <SLink href={`/school/academics/${d.slug}`}>{d.shortName}</SLink>
              </li>
            </ol>
          </nav>
          <div className="sc-pghero__tags sc-fade-up" style={{ ["--d" as string]: "0.2s" }}>
            <span className="sc-tag">{d.name}</span>
            <StatusTag status="verified" label={ADMISSION_LABEL[p.admission]} />
          </div>
          <h1 className="sc-h1 sc-fade-up" style={{ ["--d" as string]: "0.3s", maxWidth: "20ch" }}>
            {p.title}
          </h1>
          <p className="sc-pghero__tagline sc-fade-up" style={{ ["--d" as string]: "0.42s" }}>
            {p.tagline}
          </p>
          <p className="sc-lead sc-fade-up" style={{ ["--d" as string]: "0.52s" }}>
            {p.short}
          </p>
          <div
            className="sc-btns sc-fade-up"
            style={{ ["--d" as string]: "0.62s", marginTop: "2rem" }}
          >
            <Btn href="#apply" variant="primary">
              Apply now
            </Btn>
            <Btn href="#curriculum">Explore the curriculum</Btn>
          </div>
        </div>
        <div className="sc-pghero__glance sc-fade-up" style={{ ["--d" as string]: "0.8s" }}>
          <div className="sc-container">
            <GlanceStrip
              items={[
                { value: p.modules.length, label: "Modules" },
                {
                  value: p.modules.reduce((n, m) => n + m.topics.length, 0),
                  suffix: "+",
                  label: "Topics",
                },
                { value: p.projects.length + 1, label: "Projects incl. capstone" },
                { value: p.tools.length, label: "Tools & technologies" },
                {
                  value:
                    formats.length > 1
                      ? `${formats[0].duration.replace(/ months?/, "")}–${formats[formats.length - 1].duration}`
                      : formats[0].duration,
                  label:
                    formats.length > 1
                      ? `${formats.length} formats`
                      : "Duration",
                },
                { value: "Live online", label: "Cohort-based delivery" },
              ]}
            />
          </div>
        </div>
      </section>

      <nav className="sc-pd-nav" aria-label="Programme sections">
        <div className="sc-container">
          <ul>
            {SECTIONS.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className={active === id ? "is-active" : ""}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section className="sc-section sc-light" id="overview">
        <div className="sc-container">
          <div className="sc-split">
            <Reveal>
              <Eyebrow>Overview</Eyebrow>
              <h2 className="sc-h2" style={{ marginTop: "1.25rem" }}>
                About the <em>programme.</em>
              </h2>
            </Reveal>
            <Reveal delay={100} className="sc-stack-lg">
              {p.overview.map((o, i) => (
                <p
                  key={i}
                  className={i === 0 ? "sc-statement sc-dropcap" : "sc-body"}
                  style={i === 0 ? { fontSize: "clamp(1.3rem, 1rem + 1vw, 1.9rem)" } : undefined}
                >
                  {o}
                </p>
              ))}
            </Reveal>
          </div>
          <Reveal className="sc-whynow">
            <span className="sc-whynow__k">Why now</span>
            <p>{p.whyNow}</p>
            <span className="sc-whynow__tag">Built for India’s applied-intelligence future</span>
          </Reveal>
          <div className="sc-split" style={{ marginTop: "6rem" }} id="who">
            <Reveal>
              <Eyebrow>Who should apply</Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <p className="sc-h3">{p.whoShouldApply}</p>
              <div className="sc-tags" style={{ marginTop: "2rem" }}>
                {p.backgrounds.map((b) => (
                  <span key={b} className="sc-tag">
                    {BACKGROUNDS[b]}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sc-section sc-dark" id="explore">
        <div className="sc-container">
          <Reveal>
            <Eyebrow amber>What you will explore</Eyebrow>
          </Reveal>
          <div
            style={{ marginTop: "2.5rem", display: "flex", flexWrap: "wrap", gap: "0.4rem 2.2rem" }}
          >
            {p.areas.map((a, i) => (
              <Reveal
                key={a}
                delay={i * 50}
                as="span"
                className="sc-h2"
                style={{ fontWeight: 400 }}
              >
                {i % 2 ? <em>{a}</em> : a}
                <span style={{ color: "var(--sc-amber)" }}>
                  {i < p.areas.length - 1 ? " /" : ""}
                </span>
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: "4rem" }}>
            <p className="sc-eyebrow">Tools & technologies you will use</p>
            <div style={{ marginTop: "1.25rem" }}>
              <ToolsMarquee tools={p.tools} />
            </div>
          </div>
        </div>
      </section>

      <section className="sc-section sc-light" id="curriculum">
        <div className="sc-container">
          <div className="sc-section-head sc-section-head--split">
            <Reveal>
              <Eyebrow>Curriculum</Eyebrow>
              <h2 className="sc-h2" style={{ marginTop: "1.25rem" }}>
                {p.modules.length} modules, <em>each with a capability you can show.</em>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="sc-lead">
                Select a module to see what you will be able to do and the topics behind it.
              </p>
              <p
                style={{ marginTop: "1rem", display: "flex", alignItems: "center", gap: "0.75rem" }}
              >
                <StatusTag status="verified" label="Curriculum" />
                <SakugaHint text="Module content and sequencing will be finalised with faculty before the first intake." />
              </p>
            </Reveal>
          </div>
          <ModuleExplorer modules={p.modules} />
        </div>
      </section>

      <section className="sc-rrsec" id="structure">
        <div className="sc-container">
          <Reveal className="sc-rrsec__head">
            <span className="sc-rrsec__tag">Programme roadmap</span>
            <h2 className="sc-rrsec__title">
              From foundations to{" "}
              <b>
                <em>demonstration</em>
              </b>
            </h2>
            <p>
              How the programme unfolds, stage by stage, from first principles to a defended
              capstone.
            </p>
          </Reveal>
          <RibbonRoadmap stages={roadmap} palette={["#c9a35f", "#e8553a", "#6e2a1f"]} />
        </div>
      </section>

      <section className="sc-section sc-midnight" id="applied">
        <div className="sc-container">
          <div className="sc-section-head sc-section-head--split">
            <Reveal>
              <Eyebrow amber>Applied learning</Eyebrow>
              <h2 className="sc-h2" style={{ marginTop: "1.25rem" }}>
                Signature <em>experiences.</em>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="sc-lead">{d.appliedLearning}</p>
            </Reveal>
          </div>
          <SignatureCards items={p.signature} />
          <div className="sc-grid sc-grid--2" style={{ gap: "4rem", marginTop: "5rem" }}>
            <Reveal>
              <Eyebrow amber>Technical mentorship</Eyebrow>
              <p className="sc-h3" style={{ marginTop: "1.25rem", fontWeight: 400 }}>
                {d.mentorship}
              </p>
            </Reveal>
            <Reveal delay={100}>
              <Eyebrow amber>Learning mix</Eyebrow>
              <div style={{ marginTop: "1.5rem" }}>
                <MixBars mix={p.mix} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sc-capband" id="projects">
        <div className="sc-capband__media" aria-hidden>
          <Slot def={capstoneSlot(p)} alt="" />
        </div>
        <div className="sc-container sc-capband__inner">
          <Reveal className="sc-capband__card">
            <Eyebrow amber>Capstone</Eyebrow>
            <h2 className="sc-h2" style={{ margin: "1rem 0" }}>
              {p.capstone.title}
            </h2>
            <p className="sc-body">{p.capstone.body}</p>
            <p className="sc-eyebrow" style={{ marginTop: "2rem" }}>
              Project experience
            </p>
            <ol className="sc-numlist" style={{ marginTop: "1rem" }}>
              {p.projects.map((x) => (
                <li key={x}>
                  <div>
                    <p style={{ color: "inherit", fontSize: "1rem" }}>{x}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="sc-small" style={{ marginTop: "1rem" }}>
              Example projects. Briefs vary by cohort.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sc-section sc-light" id="assessment">
        <div className="sc-container">
          <div className="sc-grid sc-grid--2" style={{ gap: "5rem" }}>
            <Reveal>
              <Eyebrow>Assessment</Eyebrow>
              <ol className="sc-numlist" style={{ marginTop: "2rem" }}>
                {d.assessment.map((x) => (
                  <li key={x.method}>
                    <div>
                      <h3>{x.method}</h3>
                      <p>{x.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={100} id="outcomes">
              <Eyebrow>Learning outcomes</Eyebrow>
              <p className="sc-small" style={{ margin: "1rem 0 1.5rem" }}>
                On completion, learners should be able to:
              </p>
              <OutcomesGrid outcomes={p.outcomes} />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sc-section sc-dark" id="careers">
        <div className="sc-container">
          <div className="sc-section-head sc-section-head--split">
            <Reveal>
              <Eyebrow amber>Career & application relevance</Eyebrow>
              <h2 className="sc-h2" style={{ marginTop: "1.25rem" }}>
                Where this <em>can lead.</em>
              </h2>
            </Reveal>
            <p className="sc-small">
              Career outcomes are not guaranteed and depend on skills, performance, market
              requirements and available opportunities.
            </p>
          </div>
          <CareerPath careers={p.careers} />
        </div>
      </section>

      <section className="sc-section sc-ivory" id="eligibility">
        <div className="sc-container">
          <div className="sc-grid sc-grid--2" style={{ gap: "5rem" }}>
            <Reveal>
              <Eyebrow>Eligibility</Eyebrow>
              <dl className="sc-kv" style={{ marginTop: "2rem" }}>
                <div>
                  <dt>Stage</dt>
                  <dd>{p.stages.map((s) => STAGES[s]).join(", ")}</dd>
                </div>
                <div>
                  <dt>Prerequisites</dt>
                  <dd>{p.prerequisites}</dd>
                </div>
                <div>
                  <dt>Division requirements</dt>
                  <dd className="sc-body">{d.eligibility}</dd>
                </div>
              </dl>
            </Reveal>
            <Reveal delay={100} id="duration">
              <Eyebrow>Programme duration</Eyebrow>
              <div style={{ marginTop: "2rem", display: "grid", gap: "1rem" }}>
                {formats.map((f) => (
                  <div
                    key={f.id}
                    className="sc-tile"
                    style={{ border: "1px solid var(--sc-line)", minHeight: 0 }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        gap: "1rem",
                      }}
                    >
                      <h3>{f.name}</h3>
                      <span className="sc-serif" style={{ fontSize: "2rem", color: "#8a6420" }}>
                        {f.duration}
                      </span>
                    </div>
                    <p>{f.description}</p>
                    <Price fee={f.fee} founding={f.founding} />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
          <div style={{ marginTop: "4rem" }}>
            <Notice>{DISCLOSURE.short}</Notice>
          </div>
        </div>
      </section>

      <section className="sc-section sc-light" id="faq">
        <div className="sc-container">
          <div className="sc-split">
            <Reveal>
              <Eyebrow>Frequently asked questions</Eyebrow>
            </Reveal>
            <FAQ items={faqs} />
          </div>
        </div>
      </section>

      <section className="sc-section sc-midnight" id="apply">
        <div className="sc-container">
          <div className="sc-split">
            <Reveal>
              <Eyebrow amber>Application</Eyebrow>
              <h2 className="sc-h1" style={{ margin: "1.25rem 0" }}>
                Apply to the <em>founding cohort.</em>
              </h2>
              <p className="sc-lead">
                Applications are open. Founding-cohort fees: ₹2,850 for 4 months, ₹7,500 for 12
                months.
              </p>
              <div style={{ marginTop: "2rem" }}>
                <ArrowLink href="/school/admissions">How admissions work</ArrowLink>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <AdmissionsEnquiryForm programme={p.slug} />
            </Reveal>
          </div>
        </div>
      </section>

      <ReadingProgress label="Programme" />
      <section className="sc-section sc-light sc-section--tight">
        <div className="sc-container">
          <PageFeedback id={`programme:${p.slug}`} />
        </div>
      </section>

      <section className="sc-section sc-dark" style={{ paddingBottom: "4rem" }}>
        <div className="sc-container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "end",
              gap: "1rem",
              flexWrap: "wrap",
              marginBottom: "3rem",
            }}
          >
            <h2 className="sc-h2">
              Related <em>programmes.</em>
            </h2>
            <Btn href="/school/academics#finder" small>
              Programme finder
            </Btn>
          </div>
          <div className="sc-grid sc-grid--3">
            {related.slice(0, 3).map((r) => (
              <ProgrammeCard key={r.slug} p={r} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
