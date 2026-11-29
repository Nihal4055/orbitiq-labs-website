import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/school/lib/seo";
import { CTABand, SLink } from "@/school/components/primitives";
import { Head } from "@/school/components/academics/AcadParts";
import {
  LibraryBoard,
  MagazineRack,
  PublishedStrip,
  ReportsHero,
  StatusMeter,
} from "@/school/components/reports/ReportsParts";

export const Route = createFileRoute("/school/reports")({
  head: () =>
    seo(
      "Reports, Policies & Publications",
      "Institutional reports, programme brochures, academic policies, admissions documents and terms.",
      "/reports",
    ),
  component: Reports,
});

function Reports() {
  return (
    <div className="ab rp sc-noar">
      <ReportsHero />

      <section className="ab-paper ab-pad" id="library">
        <div className="sc-container">
          <Head
            label="The library"
            title={
              <>
                Every document, <em>and where it stands.</em>
              </>
            }
            aside="Institutional documents, policies and publications. Read online, or request a copy. Pick a category to find it on the board."
          />
          <StatusMeter />
          <LibraryBoard />
        </div>
      </section>

      <section className="ab-ivory ab-pad" id="publications">
        <div className="sc-container">
          <Head
            label="Publications"
            title={
              <>
                Four mastheads, <em>one editorial desk.</em>
              </>
            }
            aside={
              <p>
                Editorial outlets for essays, research notes, monthly signals and student work.{" "}
                <SLink href="/school/publications">All publications</SLink>
              </p>
            }
          />
          <MagazineRack />
        </div>
      </section>

      <section className="ab-dark ab-pad" id="published">
        <div className="sc-container">
          <PublishedStrip />
        </div>
      </section>

      <CTABand
        image="closing"
        tone="photo"
        eyebrow="Documents"
        title={
          <>
            Need a document <em>we haven’t published?</em>
          </>
        }
        lead="Tell us which document you are looking for."
        primary={{ label: "Contact us", href: "/school/contact" }}
        secondary={{ label: "Disclosures", href: "/school/disclosures" }}
      />
    </div>
  );
}
