import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/school/lib/seo";
import { NewsletterForm } from "@/school/components/Forms";
import { Label } from "@/school/components/about/AboutParts";
import { Head } from "@/school/components/academics/AcadParts";
import { DraftDesk, LabNewsroom, NewsHero, SectionIndex } from "@/school/components/news/NewsParts";

export const Route = createFileRoute("/school/news/")({
  head: () =>
    seo(
      "News & Media",
      "Institutional news, academic announcements, research news and press from OrbitIQ School.",
      "/news",
    ),
  component: News,
});

function News() {
  return (
    <div className="ab nw sc-noar">
      <NewsHero />

      <section className="ab-paper ab-pad" id="desk">
        <div className="sc-container">
          <Head
            label="The news desk"
            title={
              <>
                Stories <em>from the school.</em>
              </>
            }
            aside="Announcements and explainers from the school: divisions, programmes, fees and the founding cohort."
          />
          <DraftDesk />
        </div>
      </section>

      <section className="ab-dark ab-pad" id="lab-news">
        <div className="sc-container">
          <Head
            light
            label="From the OrbitIQ Labs newsroom"
            title={
              <>
                Published briefings <em>from the lab.</em>
              </>
            }
            aside="Research briefings published by OrbitIQ Labs on the company website, on the fields the school teaches."
          />
          <LabNewsroom />
        </div>
      </section>

      <section className="ab-ivory ab-pad" id="sections">
        <div className="sc-container nw-two">
          <div>
            <Label>Sections</Label>
            <h2 className="ab-h2">
              What we will <em>report on.</em>
            </h2>
            <p className="ac-muted">
              Announcements, research news, student achievements, faculty highlights and industry
              stories, published through every cohort.
            </p>
            <div className="nw-press" id="press">
              <span className="ab-label">Media & press enquiries</span>
              <p>
                Journalists and editors can write to{" "}
                <a href="mailto:admissions@orbitiqlabs.space">admissions@orbitiqlabs.space</a>.
              </p>
            </div>
          </div>
          <SectionIndex />
        </div>
      </section>

      <section className="ab-dark ab-pad" id="newsletter">
        <div className="sc-container">
          <div className="nw-slip">
            <div>
              <Label light>Frontier Signals · newsletter</Label>
              <h2 className="ab-h2 is-light">
                Frontier Signals, <em>in your inbox.</em>
              </h2>
              <p className="ac-muted is-light">
                Significant developments across AI, science and research, once a month.
              </p>
            </div>
            <div className="nw-slip__form">
              <span className="nw-slip__perf" aria-hidden />
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
