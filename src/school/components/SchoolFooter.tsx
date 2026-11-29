import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { LOGO } from "../content/media";
import { FOOTER_COLUMNS } from "../content/navigation";
import { DISCLOSURE, SCHOOL } from "../content/institution";
import { Eyebrow, SLink } from "./primitives";
import { NewsletterForm } from "./Forms";

export function SchoolFooter() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 1200);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <footer className="sc-footer">
      <div className="sc-container">
        <div className="sc-footer__top">
          <div className="sc-footer__brand">
            <img
              src={LOGO.src}
              alt={LOGO.alt}
              width={LOGO.width}
              height={LOGO.height}
              loading="lazy"
            />
            <p>
              An educational initiative of OrbitIQ Labs — {SCHOOL.parentPositioning} Learn deeply,
              build practically, research continuously and apply knowledge meaningfully.
            </p>
            <p style={{ margin: 0 }}>
              <a className="sc-link" href={`mailto:${SCHOOL.email}`}>
                {SCHOOL.email}
              </a>
            </p>
          </div>
          <div className="sc-footer__cols">
            {FOOTER_COLUMNS.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <h3>{c.title}</h3>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <SLink href={l.href}>{l.label}</SLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="sc-footer__news">
          <div>
            <Eyebrow amber>Frontier Signals · Newsletter</Eyebrow>
            <p className="sc-h3" style={{ marginTop: "1rem" }}>
              Significant developments across AI, science and research, <em>once a month.</em>
            </p>
          </div>
          <NewsletterForm compact />
        </div>

        <div className="sc-footer__word" aria-hidden>
          Learn. Build. <em>Discover.</em> Apply.
        </div>

        <div className="sc-footer__legal">
          <p>
            © {new Date().getFullYear()} OrbitIQ Labs. {DISCLOSURE.short}
          </p>
          <nav aria-label="Legal">
            <SLink href="/school/disclosures">Disclosures</SLink>
            <SLink href="/school/disclosures#privacy">Privacy</SLink>
            <SLink href="/school/disclosures#terms">Terms</SLink>
            <SLink href="/">OrbitIQ Labs ↗</SLink>
          </nav>
        </div>
      </div>
      <button
        type="button"
        className={`sc-totop ${showTop ? "is-visible" : ""}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp aria-hidden />
      </button>
    </footer>
  );
}
