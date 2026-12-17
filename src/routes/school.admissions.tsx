import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { seo } from "@/school/lib/seo";
import { BookSection } from "@/school/components/FlipBook";
import { admissionsGuidePages } from "@/school/components/Books";
import { ADMISSIONS_FAQ, SCHOLARSHIPS } from "@/school/content/admissions";
import { DISCLOSURE } from "@/school/content/institution";
import { SLink } from "@/school/components/primitives";
import { FAQ } from "@/school/components/Interactive";
import { AdmissionsEnquiryForm } from "@/school/components/Forms";
import { Label } from "@/school/components/about/AboutParts";
import { Head } from "@/school/components/academics/AcadParts";
import {
  AdmissionsHero,
  AssessmentGates,
  DivisionPicker,
  FeesCalendar,
  PrepareClipboard,
  ProcessRoad,
  ScholarshipFan,
} from "@/school/components/admissions/AdmissionsParts";

export const Route = createFileRoute("/school/admissions")({
  head: () =>
    seo(
      "Admissions",
      "How to apply to OrbitIQ School: programmes, divisions, eligibility, application and assessment process, fees, scholarships and enquiries.",
      "/admissions",
    ),
  component: Admissions,
});

function Admissions() {
  return (
    <div className="ab ad sc-noar">
      <AdmissionsHero />

      <section className="ab-paper ad-apply" id="apply">
        <div className="sc-container ab-pad-top">
          <Head
            label="Apply to OrbitIQ"
            title={
              <>
                Six steps <em>to admission.</em>
              </>
            }
            aside="The process is the same across divisions. Assessment steps vary by programme. Scroll to walk the route."
          />
        </div>
        <div className="sc-container">
          <ProcessRoad />
        </div>
      </section>

      <section className="ab-dark ab-pad" id="eligibility">
        <div className="sc-container">
          <Head
            light
            label="Choose a division · eligibility · duration"
            title={
              <>
                Who each division <em>is for.</em>
              </>
            }
            aside="Pick the description closest to you. Each division lists its eligibility, its formats and how long they run."
          />
          <DivisionPicker />
        </div>
      </section>

      <BookSection
        tone="ivory"
        title={
          <>
            The Admissions Guide, <em>Page by Page</em>
          </>
        }
        lead="Everything about choosing, applying and beginning, in one guide."
        pages={admissionsGuidePages()}
        label="Admissions guide"
        note="Founding-cohort fees: ₹4,999 (4 months) and ₹14,999 (12 months)."
      />

      <section className="ab-paper ab-pad" id="guidelines">
        <div className="sc-container ad-prep">
          <div>
            <Label>Application guidelines</Label>
            <h2 className="ab-h2">
              What to <em>prepare.</em>
            </h2>
            <PrepareClipboard />
          </div>
          <div id="assessment">
            <Label>Assessment process</Label>
            <h2 className="ab-h2">
              Four stages, <em>never a speed test.</em>
            </h2>
            <AssessmentGates />
          </div>
        </div>
      </section>

      <section className="ab-ivory ab-pad">
        <div className="sc-container">
          <Head
            label="Fees & calendar"
            title={
              <>
                Founding-cohort fees, <em>and how cohorts run.</em>
              </>
            }
            aside="One fee structure for every programme. The inaugural cohort pays the founding rate."
          />
          <FeesCalendar />
        </div>
      </section>

      <section className="ab-dark ab-pad" id="scholarships">
        <div className="sc-container">
          <Head
            light
            label="Scholarships"
            title={
              <>
                Ability should decide, <em>not circumstance.</em>
              </>
            }
            aside={SCHOLARSHIPS.intro}
          />
          <ScholarshipFan />
        </div>
      </section>

      <section className="ab-paper ab-pad" id="faq">
        <div className="sc-container ad-faqwrap">
          <div className="ad-decision">
            <Label>Admission decision</Label>
            <h2 className="ab-h2">
              A clear answer, <em>with next steps.</em>
            </h2>
            <p className="ac-muted">
              You will receive a decision with any conditions and next steps for enrolment. Offers
              are for a specific programme and intake.
            </p>
            <div className="ad-disc">
              <span className="ab-label">Please note</span>
              <p>{DISCLOSURE.short}</p>
              <SLink href="/school/disclosures">
                Full disclosure statement <ArrowRight aria-hidden />
              </SLink>
            </div>
          </div>
          <div className="ad-faq">
            <Label>Frequently asked questions</Label>
            <FAQ items={ADMISSIONS_FAQ} />
          </div>
        </div>
      </section>

      <section className="ab-dark ab-pad" id="enquire">
        <div className="sc-container ad-enq">
          <div>
            <Label light>Enquire now</Label>
            <h2 className="ab-h2 is-light ab-h2--xl">              Apply to the <em>founding cohort.</em>
            </h2>
            <p className="ac-muted is-light">
              Tell us which programme you want to join. The founding cohort starts on 1 January 2027,
              and admissions replies to every application.
            </p>
            <p className="ad-enq__mail">
              Or write to <a href="mailto:admissions@orbitiqlabs.space">admissions@orbitiqlabs.space</a>
            </p>
          </div>
          <div className="fa-sheet ad-sheet">
            <span className="fa-sheet__stamp" aria-hidden>              Apply now
            </span>
            <AdmissionsEnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
