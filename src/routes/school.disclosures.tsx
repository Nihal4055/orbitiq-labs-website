import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/school/lib/seo";
import { DISCLOSURE, SCHOOL } from "@/school/content/institution";
import { Eyebrow, Notice, PageHero, Reveal } from "@/school/components/primitives";

export const Route = createFileRoute("/school/disclosures")({
  head: () =>
    seo(
      "Disclosures, Privacy & Terms",
      "The educational status of OrbitIQ School, its certificates, privacy and terms.",
      "/disclosures",
    ),
  component: Disclosures,
});

const PRIVACY = [
  "We collect the information you submit in forms (such as name, email, stage and programme interest) to respond to your enquiry.",
  "We do not sell personal data.",
  "Form submissions are not currently stored by this website; online submission will be connected to a secure system before launch.",
  "You may ask us to access, correct or delete your data by emailing " + SCHOOL.email + ".",
  "Data relating to learners under 18 will be handled with parental or guardian consent.",
];

const TERMS = [
  "Curricula are reviewed each cohort so that programmes keep pace with industry and research practice.",
  "Founding-cohort fees are ₹4,999 for the 4-month programme and ₹14,999 for the 12-month programme, and apply to learners admitted to the inaugural cohort.",
  "Programmes lead to an institution-issued programme certificate and do not confer a university degree.",
  "Career, internship, research and conference outcomes are not guaranteed.",
  "Example briefs, sample data and demonstrations on this site are illustrations of how programmes work.",
];

function Disclosures() {
  return (
    <>
      <PageHero
        short
        image="hall"
        crumbs={[{ label: "Disclosures" }]}
        eyebrow="Disclosures, privacy & terms"
        title={
          <>
            What we are, <em>and what we are not.</em>
          </>
        }
      />
      <section className="sc-section sc-light">
        <div className="sc-container sc-container--narrow">
          
          <Reveal style={{ marginTop: "4rem" }} id="status">
            <Eyebrow>Programme disclosure statement</Eyebrow>
            <ol className="sc-numlist" style={{ marginTop: "1.5rem" }}>
              {DISCLOSURE.points.map((p) => (
                <li key={p}>
                  <div>
                    <p style={{ color: "var(--sc-text-dark)", fontSize: "1rem" }}>{p}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal style={{ marginTop: "4rem" }} id="privacy">
            <Eyebrow>Privacy & data</Eyebrow>
            <ul className="sc-checks" style={{ marginTop: "1.5rem" }}>
              {PRIVACY.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal style={{ marginTop: "4rem" }} id="terms">
            <Eyebrow>Terms & conditions</Eyebrow>
            <ul className="sc-checks" style={{ marginTop: "1.5rem" }}>
              {TERMS.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
