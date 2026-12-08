import { COMPANY, tel, wa } from "../data/projects";
import { Arch, Split } from "../motion/kit";
import { LeadForm } from "../ui/LeadForm";
import { openArjun } from "../ui/arjun/bus";

export default function Contact() {
  return (
    <>
      <section className="pgh ct-p">
        <div className="container ct-p__grid">
          <div>
            <span className="tag">
              <i>¶</i> Contact
            </span>
            <Split as="h1" className="h1 pgh__h" text="Next to the *Kadri temple arch.*" />
            <address className="ct-p__addr" data-r="up">
              {COMPANY.address.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
            <div className="ct-p__lines" data-r="up">
              {COMPANY.phones.map((p) => (
                <a key={p} href={tel(p)} className="ln">
                  {p}
                </a>
              ))}
              <a href={`mailto:${COMPANY.email}`} className="ln">
                {COMPANY.email}
              </a>
              <a href={wa("Hello Bhandary Builders")} target="_blank" rel="noreferrer" className="ln">
                WhatsApp
              </a>
              <button type="button" className="ln" onClick={() => openArjun("How do I reach your office?")}>
                Ask Arjun for directions
              </button>
            </div>
          </div>
          <Arch src="/photos/kadri-arch.webp" alt="Kadri temple arch" ratio="3 / 4" className="ct-p__img" />
        </div>
      </section>
      <section className="sec ct-f is-dark">
        <div className="container ct-f__grid">
          <div>
            <span className="tag">
              <i>i.</i> Book a visit
            </span>
            <h2 className="h2">
              Tell us when. <em>We'll be there.</em>
            </h2>
            <p className="lead">Open every day, 9:30 to 6:30. We can pick you up from the office and show you every site in one morning.</p>
          </div>
          <LeadForm dark />
        </div>
      </section>
      <section className="ct-map">
        <iframe title="Bhandary Builders office, Kadri, Mangalore" loading="lazy" src="https://www.google.com/maps?q=Nalapad+Building+Kadri+Mallikatte+Mangalore&output=embed" />
      </section>
    </>
  );
}
