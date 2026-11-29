import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/school/lib/seo";
import { ContactForm } from "@/school/components/Forms";
import { Label } from "@/school/components/about/AboutParts";
import { Head } from "@/school/components/academics/AcadParts";
import {
  ContactHero,
  CopyEmail,
  NextSteps,
  OfficeWall,
  RouteFinder,
} from "@/school/components/contact/ContactParts";

export const Route = createFileRoute("/school/contact")({
  head: () =>
    seo("Contact", "Contact OrbitIQ Labs School of Applied Intelligence & Research.", "/contact"),
  component: Contact,
});

function Contact() {
  return (
    <div className="ab ct sc-noar">
      <ContactHero />

      <section className="ab-paper ab-pad" id="route">
        <div className="sc-container">
          <Head
            label="Who to write to"
            title={
              <>
                Pick what it’s about, <em>we’ll show you the door.</em>
              </>
            }
            aside="Most enquiries have a dedicated form that reaches the right team directly. Choose a subject to see where to go and what to include."
          />
          <RouteFinder />
        </div>
      </section>

      <section className="ab-dark ab-pad" id="message">
        <div className="sc-container ct-msg">
          <div>
            <Label light>Send a message</Label>
            <h2 className="ab-h2 is-light">
              Or just <em>write to us.</em>
            </h2>
            <p className="ac-muted is-light">
              Use this form for anything else, or if you are not sure where your question belongs.
            </p>
            <NextSteps />
            <CopyEmail light />
          </div>
          <div className="fa-sheet ad-sheet ct-sheet">
            <span className="fa-sheet__stamp" aria-hidden>
              Message
            </span>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="ab-ivory ab-pad" id="office">
        <div className="sc-container">
          <Head
            label="Online first"
            title={
              <>
                An online school, <em>with a lab behind it.</em>
              </>
            }
            aside="The school currently operates online. These photographs are of the OrbitIQ Labs office, where the organisation behind the school works. It is not a campus."
          />
          <OfficeWall />
        </div>
      </section>
    </div>
  );
}
