import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { seo } from "@/school/lib/seo";
import { CTABand, SLink } from "@/school/components/primitives";
import { EnterpriseEnquiryForm } from "@/school/components/Forms";
import { Label } from "@/school/components/about/AboutParts";
import { Head } from "@/school/components/academics/AcadParts";
import { programmesByDivision } from "@/school/content/programmes";
import {
  Blueprint,
  EnterpriseHero,
  FormatSpec,
  IndustryGrid,
  OfferingDeck,
  ProgrammePanels,
} from "@/school/components/enterprise/EnterpriseParts";

export const Route = createFileRoute("/school/enterprise")({
  head: () =>
    seo(
      "Executive & Enterprise Academy",
      "AI leadership, AI for business, technical team development, scientific AI for R&D, responsible AI and customised programmes for organisations.",
      "/enterprise",
    ),
  component: Enterprise,
});

const PROCESS = [
  { t: "Conversation", b: "We learn what your teams need to be able to do, and why." },
  { t: "Capability assessment", b: "We map current skills against your objectives." },
  {
    t: "Programme design",
    b: "We propose a programme, format and schedule, using representative data where confidentiality requires.",
  },
  { t: "Delivery", b: "Live online sessions, workshops and a team capability project." },
  { t: "Review", b: "Teams present their project and we review what changed." },
];

const WORDS = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

function Enterprise() {
  const progs = programmesByDivision("executive-enterprise").length;
  return (
    <div className="ab en sc-noar">
      <EnterpriseHero />

      <section className="ab-paper ab-pad" id="offerings">
        <div className="sc-container">
          <Head
            label="Enterprise learning"
            title={
              <>
                Ten ways <em>we work with organisations.</em>
              </>
            }
            aside="From a two-day workshop to a programme designed around your own teams and data. Press a key to see what each one is and who in the organisation it is for."
          />
          <OfferingDeck />
        </div>
      </section>

      <section className="ab-dark ab-pad" id="programmes">
        <div className="sc-container">
          <Head
            light
            label="Open-enrolment programmes"
            title={
              <>
                {WORDS[progs] ?? progs} executive & <em>professional programmes.</em>
              </>
            }
            aside={
              <div className="en-aside">
                <p className="is-light">
                  Open-enrolment cohorts for leaders and professionals. Hover a programme to open
                  it.
                </p>
                <SLink
                  href="/school/academics/executive-enterprise"
                  className="sc-btn sc-btn--ghost"
                >
                  About the Academy <ArrowRight aria-hidden />
                </SLink>
              </div>
            }
          />
          <ProgrammePanels />
        </div>
      </section>

      <section className="ab-ivory ab-pad" id="custom">
        <div className="sc-container">
          <Head
            label="Customised programmes · Enterprise L&D"
            title={
              <>
                Designed around <em>your teams.</em>
              </>
            }
            aside="Customised corporate and institutional programmes follow a simple process, from a first conversation to a review of what changed."
          />
          <Blueprint steps={PROCESS} />
          <div className="en-custom2">
            <div>
              <Label>Formats & standards</Label>
              <h2 className="ab-h2">
                Two ways <em>to engage.</em>
              </h2>
            </div>
            <FormatSpec />
          </div>
        </div>
      </section>

      <section className="ab-dark ab-pad" id="industries">
        <div className="sc-container">
          <Head
            light
            label="Industries served"
            title={
              <>
                Sectors we <em>design programmes for.</em>
              </>
            }
            aside="Industries we design programmes for. These are not existing customers or partners."
          />
          <IndustryGrid />
        </div>
      </section>

      <section className="ab-paper ab-pad" id="enquire">
        <div className="sc-container en-enq">
          <div>
            <Label>Enterprise enquiry</Label>
            <h2 className="ab-h2 ab-h2--xl">
              Start a <em>conversation.</em>
            </h2>
            <p className="ac-muted">
              Tell us what your teams need to be able to do. We will respond with a programme designed for your organisation.
            </p>
            <div className="en-note" id="institutional">
              <span className="ab-label">Institutional partnerships</span>
              <p>
                Institutional partnerships are subject to formal agreement. None are listed until
                they are established.
              </p>
            </div>
          </div>
          <div className="fa-sheet en-sheet">
            <span className="fa-sheet__stamp" aria-hidden>
              Enterprise enquiry
            </span>
            <EnterpriseEnquiryForm />
          </div>
        </div>
      </section>

      <CTABand
        image="closing"
        tone="photo"
        eyebrow="Executive & Enterprise Academy"
        title={
          <>
            Build the capability <em>to adopt AI well.</em>
          </>
        }
        primary={{ label: "Executive programmes", href: "/school/academics/executive-enterprise" }}
        secondary={{ label: "Contact", href: "/school/contact" }}
      />
    </div>
  );
}
