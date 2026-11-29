import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { seo } from "@/school/lib/seo";
import { STORIES } from "@/school/content/visual";
import { StoryStack } from "@/school/components/Visuals";
import { BookSection } from "@/school/components/FlipBook";
import { researchNotesPages } from "@/school/components/Books";
import { ResearchLoop } from "@/school/components/PageFx";
import {
  CONFERENCE_WORDING,
  DEEPTECH_CONDITIONS,
  DEEPTECH_WORK,
  RESEARCH_AREAS,
  RESEARCH_PHILOSOPHY,
} from "@/school/content/research";
import { PARENT_NEWS } from "@/school/content/researchRecord";
import { activeInitiatives } from "@/school/content/initiatives";
import { EDITORIAL } from "@/school/content/publications";
import { programmesByDivision } from "@/school/content/programmes";
import { mediaSrc } from "@/school/content/media";
import { CTABand, SLink } from "@/school/components/primitives";
import { img, Label } from "@/school/components/about/AboutParts";
import { Head, photo } from "@/school/components/academics/AcadParts";
import {
  AreaMatrix,
  BookShelf,
  PaperExplorer,
  PaperSheets,
  RecordCharts,
  ResearchHero,
  SystemDash,
} from "@/school/components/research/ResearchParts";

export const Route = createFileRoute("/school/research")({
  head: () =>
    seo(
      "Research & Innovation",
      "Research at OrbitIQ School: the books and papers of the OrbitIQ Labs ecosystem, its research systems, research areas, student research, DeepTech integration and innovation.",
      "/research",
    ),
  component: Research,
});

function Research() {
  const rdp = programmesByDivision("research-discovery");
  return (
    <div className="ab rs sc-noar">
      <ResearchHero />

      <section className="ab-paper ab-pad" id="books">
        <div className="sc-container">
          <Head
            label="Books by the founder"
            title={
              <>
                Four books on <em>how intelligence works.</em>
              </>
            }
            aside="Written by Shetty Nihal Naveen, founder and chief scientist of OrbitIQ Labs: probability, agents, metacognition and complex systems. Pick a book off the shelf to open it."
          />
          <BookShelf />
        </div>
      </section>

      <section className="ab-dark ab-pad" id="record">
        <div className="sc-container">
          <Head
            light
            label="The publication record"
            title={
              <>
                A research record, <em>in numbers.</em>
              </>
            }
            aside="Papers by OrbitIQ Labs Research and by school faculty (Dr Shamantha Rai), as listed on orbitiqlabs.space. Hover a theme to trace it through the years."
          />
          <RecordCharts />
          <div style={{ marginTop: "clamp(3rem, 6vw, 5rem)" }}>
            <PaperExplorer />
          </div>
        </div>
      </section>

      <section className="ab-ivory ab-pad" id="papers">
        <div className="sc-container">
          <Head
            label="From OrbitIQ Labs Research"
            title={
              <>
                Recent papers, <em>in brief.</em>
              </>
            }
            aside="Three papers from the lab’s own research programme, with the summaries published on the company site."
          />
          <PaperSheets />
        </div>
      </section>

      <section className="ab-ink-sec ab-pad" id="orbitiq">
        <div className="sc-container">
          <Head
            light
            label="Research at OrbitIQ Labs"
            title={
              <>
                The systems <em>the school draws on.</em>
              </>
            }
            aside="Four research systems, with capabilities and figures exactly as published on the company website. Pick a system to see its spec."
          />
          <SystemDash />
        </div>
      </section>

      <section className="ab-paper ab-pad" id="philosophy">
        <div className="sc-container">
          <Head
            label="Research philosophy"
            title={
              <>
                Four commitments <em>behind the research culture.</em>
              </>
            }
          />
          <ResearchLoop items={RESEARCH_PHILOSOPHY} />
        </div>
      </section>

      <section className="ab-dark ab-pad" id="areas">
        <div className="sc-container">
          <Head
            light
            label="Research areas"
            title={
              <>
                Four areas, <em>each with work behind it.</em>
              </>
            }
            aside="Each area lists the papers in the record that sit inside it, so you can see the work, not just the label."
          />
          <AreaMatrix areas={RESEARCH_AREAS.map((a) => ({ ...a, image: mediaSrc(a.image) }))} />
        </div>
      </section>

      <section className="ab-ivory ab-pad" id="student-research">
        <div className="sc-container rs-student">
          <div>
            <Label>Student research</Label>
            <h2 className="ab-h2">
              Research at <em>every stage.</em>
            </h2>
            <ol className="rs-ladder">
              <li>
                <b>FutureLab</b> learners run fair tests.
              </li>
              <li>
                <b>Undergraduates</b> complete studies with real data.
              </li>
              <li>
                <b>Doctoral researchers</b> apply new methods to their own questions.
              </li>
            </ol>
            <p className="ac-muted">
              The standard is the same: precise questions, sound method and honest reporting.
            </p>
            <div id="projects">
              <SLink href="/school/conferences" className="sc-btn sc-btn--dark">
                Conference pathway <ArrowRight aria-hidden />
              </SLink>
            </div>
          </div>
          <div className="rs-progs" id="discovery-programmes">
            <span className="ab-label">Research & Discovery Programmes</span>
            {rdp.map((p) => (
              <SLink key={p.slug} href={`/school/programmes/${p.slug}`} className="rs-prog">
                <img src={photo(p)} alt="" loading="lazy" />
                <span>
                  <small>{p.areas.slice(0, 2).join(" · ")}</small>
                  <b>{p.title}</b>
                  <em>{p.short}</em>
                </span>
                <ArrowUpRight aria-hidden />
              </SLink>
            ))}
          </div>
        </div>
      </section>

      <BookSection
        tone="ivory"
        title={
          <>
            Research Notes, <em>Not Just Reports</em>
          </>
        }
        lead="A preview of OrbitIQ Research Notes: the format for methods notes, reproductions and selected student work."
        pages={researchNotesPages()}
        label="OrbitIQ Research Notes"
        note="OrbitIQ Research Notes · OrbitIQ Labs School of Applied Intelligence & Research"
      />

      <section className="ab-dark ab-pad" id="deeptech">
        <div className="sc-container rs-deep">
          <figure className="rs-deep__ph">
            <img src={img("workspace1")} alt="The OrbitIQ Labs engineering floor" />
            <figcaption>OrbitIQ Labs engineering floor</figcaption>
          </figure>
          <div>
            <Label light>DeepTech integration</Label>
            <h2 className="ab-h2 is-light">
              Supervised work <em>inside OrbitIQ Labs.</em>
            </h2>
            <p className="ac-muted is-light">
              Selected learners may participate in supervised OrbitIQ Labs projects. The types of
              work may include:
            </p>
            <ul className="rs-deep__work">
              {DEEPTECH_WORK.map((w, i) => (
                <li key={w} style={{ ["--i" as string]: i }}>
                  {w}
                </li>
              ))}
            </ul>
            <span className="ab-label is-light">Participation depends on</span>
            <ul className="cr-ticks rs-deep__cond">
              {DEEPTECH_CONDITIONS.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p className="rs-fine">
              Not every learner will work on OrbitIQ Labs projects. Participation is selective and
              is never a programme entitlement.
            </p>
          </div>
        </div>
      </section>

      <section className="ab-paper ab-pad" id="innovation">
        <div className="sc-container">
          <Head
            label="Student entrepreneurship & innovation"
            title={
              <>
                From research <em>to application.</em>
              </>
            }
            aside="Challenges, venture tracks and prototype showcases that take learner work beyond the syllabus."
          />
          <div className="ab-inits" id="challenges">
            {activeInitiatives("innovation").map((it, i) => (
              <article key={it.id} className="ab-init">
                <span className="ab-init__n">{String(i + 1).padStart(2, "0")}</span>
                <span className="ab-init__s">Open to learners</span>
                <h3>{it.title}</h3>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ab-dark ab-pad" id="news">
        <div className="sc-container">
          <Head
            light
            label="From the OrbitIQ Labs newsroom"
            title={
              <>
                What the field <em>is talking about.</em>
              </>
            }
            aside="Research briefings published by OrbitIQ Labs on the company site."
          />
          <div className="rs-news">
            {PARENT_NEWS.map((n, i) => (
              <SLink
                key={n.href}
                href={n.href}
                className="rs-newscard"
                style={{ ["--i" as string]: i }}
              >
                <img src={n.image} alt="" loading="lazy" />
                <span className="rs-newscard__veil" aria-hidden />
                <span className="rs-newscard__body">
                  <small>
                    {n.category} · {n.date}
                  </small>
                  <b>{n.title}</b>
                </span>
                <ArrowUpRight className="rs-newscard__go" aria-hidden />
              </SLink>
            ))}
          </div>
        </div>
      </section>

      <section className="ab-ivory ab-pad" id="communication">
        <div className="sc-container">
          <Head
            label="Research communication & publications"
            title={
              <>
                Work is not finished <em>until it is shared.</em>
              </>
            }
            aside="Editorial outlets for research notes, student work and wider writing."
          />
          <div className="rs-outlets">
            {EDITORIAL.map((e, i) => (
              <SLink
                key={e.slug}
                href={`/school/publications/${e.slug}`}
                className="rs-outlet"
                style={{ ["--i" as string]: i }}
              >
                <img src={mediaSrc(e.image)} alt="" loading="lazy" />
                <span>
                  <small>{e.kind}</small>
                  <b>{e.title}</b>
                </span>
              </SLink>
            ))}
          </div>
          <div style={{ marginTop: "clamp(3rem, 6vw, 5rem)" }}>
            <StoryStack group={STORIES.research} />
          </div>
        </div>
      </section>

      <section className="ab-dark ab-pad rs-conf">
        <div className="sc-container">
          <Label light>National & international conferences</Label>
          <h2 className="ab-h2 is-light ab-h2--xl">
            Take your research <em>beyond the classroom.</em>
          </h2>
          <p className="ac-muted is-light">{CONFERENCE_WORDING.support}</p>
          <p className="rs-fine">{CONFERENCE_WORDING.conditions}</p>
          <SLink href="/school/conferences" className="sc-btn sc-btn--primary">
            The conference pathway <ArrowRight aria-hidden />
          </SLink>
        </div>
      </section>

      <CTABand
        image="closing"
        tone="photo"
        eyebrow="Research"
        title={
          <>
            Bring your question. <em>Leave with a method.</em>
          </>
        }
        primary={{
          label: "Research & Discovery Programmes",
          href: "/school/academics/research-discovery",
        }}
        secondary={{ label: "Contact", href: "/school/contact" }}
      />
    </div>
  );
}
