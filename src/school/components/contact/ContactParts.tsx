import { useEffect, useState } from "react";
import { ArrowRight, Check, Copy, Mail } from "lucide-react";
import { SCHOOL } from "../../content/institution";
import { sakugaToast } from "../../lib/sakuga";
import { SLink } from "../primitives";
import { img, Label, useSeen } from "../about/AboutParts";

/**
 * Contact (/school/contact) — dedicated sections. Prefix .ct-.
 * The only verified contact detail is SCHOOL.email; no address or phone is shown.
 */
const pad = (n: number) => String(n).padStart(2, "0");

export interface ContactRoute {
  id: string;
  t: string;
  b: string;
  href: string;
  cta: string;
  bring: string[];
}
export const ROUTES: ContactRoute[] = [
  {
    id: "admissions",
    t: "Admissions",
    b: "Programmes, eligibility, fees and applications.",
    href: "/school/admissions#enquire",
    cta: "Apply now",
    bring: ["The programme or division you are considering", "Your current stage of study or work"],
  },
  {
    id: "enterprise",
    t: "Organisations",
    b: "Executive programmes and customised enterprise learning.",
    href: "/school/enterprise#enquire",
    cta: "Enterprise enquiry",
    bring: [
      "Your organisation and the teams involved",
      "What you would like them to be able to do",
    ],
  },
  {
    id: "mentor",
    t: "Teaching & mentoring",
    b: "Faculty, mentor and visiting-expert interest.",
    href: "/school/faculty#become-mentor",
    cta: "Mentor interest form",
    bring: ["Your area of expertise", "A profile link: LinkedIn, Google Scholar or a website"],
  },
  {
    id: "media",
    t: "News & media",
    b: "Media enquiries about the school.",
    href: `mailto:${SCHOOL.email}?subject=Media%20enquiry`,
    cta: "Email a media enquiry",
    bring: ["Your publication and deadline", "The questions you would like answered"],
  },
  {
    id: "other",
    t: "Something else",
    b: "Research, conferences or anything not listed here.",
    href: "#message",
    cta: "Send a message",
    bring: ["A short description of what you need"],
  },
];

function useReady(ms = 80) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);
  return ready;
}

function CopyEmail({ light }: { light?: boolean }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SCHOOL.email);
      setDone(true);
      sakugaToast("Email address copied.");
      window.setTimeout(() => setDone(false), 2200);
    } catch {
      window.location.href = `mailto:${SCHOOL.email}`;
    }
  };
  return (
    <div className={`ct-mail${light ? " is-light" : ""}`}>
      <a href={`mailto:${SCHOOL.email}`} className="ct-mail__addr">
        <Mail aria-hidden />
        {SCHOOL.email}
      </a>
      <button
        type="button"
        className="ct-mail__copy"
        onClick={copy}
        aria-label="Copy email address"
      >
        {done ? <Check aria-hidden /> : <Copy aria-hidden />}
        <span>{done ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}

/* ═════════ 1 · Hero: a switchboard, every enquiry patched into one inbox ═════════ */
export function ContactHero() {
  const ready = useReady();
  const H = 420;
  const step = H / (ROUTES.length + 1);
  return (
    <section className={`ct-hero${ready ? " is-ready" : ""}`} aria-labelledby="ct-hero-h">
      <div className="sc-container ct-hero__grid">
        <div>
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <span aria-current="page">Contact</span>
          </nav>
          <Label light>Contact</Label>
          <h1 id="ct-hero-h" className="ct-hero__title">
            <span className="ln">
              <span>Talk to</span>
            </span>
            <span className="ln">
              <em>the school.</em>
            </span>
          </h1>
          <p className="ct-hero__lead">
            The school currently operates online. Write to us and the right team will respond.
          </p>
          <CopyEmail light />
          <div className="ct-hero__btns">
            <SLink href="#route" className="sc-btn sc-btn--primary">
              Find the right team <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#message" className="sc-btn sc-btn--ghost">
              Send a message <ArrowRight aria-hidden />
            </SLink>
          </div>
        </div>

        <div className="ct-board" aria-hidden>
          <svg viewBox={`0 0 600 ${H}`} preserveAspectRatio="none">
            {ROUTES.map((r, i) => {
              const y = Math.round(step * (i + 1));
              const d = `M150 ${y} C 330 ${y}, 330 ${H / 2}, 470 ${H / 2}`;
              return (
                <g key={r.id} style={{ ["--i" as string]: i }}>
                  <path className="ct-cable" d={d} pathLength={1} />
                  <path className="ct-spark" d={d} pathLength={1} />
                </g>
              );
            })}
          </svg>
          {ROUTES.map((r, i) => (
            <span
              key={r.id}
              className="ct-jack"
              style={{ top: `${((step * (i + 1)) / H) * 100}%`, ["--i" as string]: i }}
            >
              <b>{r.t}</b>
              <i />
            </span>
          ))}
          <span className="ct-inbox">
            <i />
            <b>One inbox</b>
            <small>{SCHOOL.email}</small>
          </span>
        </div>
      </div>
    </section>
  );
}

/* ═════════ 2 · Router: pick what it's about, get the right door ═════════ */
export function RouteFinder() {
  const [active, setActive] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const r = ROUTES[active];
  const external = r.href.startsWith("mailto:");
  return (
    <div ref={ref} className={`ct-route${seen ? " is-in" : ""}`}>
      <ol className="ct-route__list" role="tablist" aria-label="What is it about?">
        {ROUTES.map((x, i) => (
          <li key={x.id} style={{ ["--i" as string]: i }}>
            <button
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls="ct-route-card"
              className={i === active ? "is-on" : undefined}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
            >
              <span className="ct-route__n">{pad(i + 1)}</span>
              <b>{x.t}</b>
              <span>{x.b}</span>
            </button>
          </li>
        ))}
      </ol>
      <article id="ct-route-card" className="ct-card" role="tabpanel" key={r.id}>
        <span className="ct-card__k">Best way in</span>
        <h3>{r.t}</h3>
        <p>{r.b}</p>
        <span className="ab-label">Helpful to include</span>
        <ul className="ct-card__bring">
          {r.bring.map((b, i) => (
            <li key={b} style={{ ["--i" as string]: i }}>
              <Check aria-hidden /> {b}
            </li>
          ))}
        </ul>
        {external ? (
          <a href={r.href} className="sc-btn sc-btn--primary">
            {r.cta} <ArrowRight aria-hidden />
          </a>
        ) : (
          <SLink href={r.href} className="sc-btn sc-btn--primary">
            {r.cta} <ArrowRight aria-hidden />
          </SLink>
        )}
        <span className="ct-card__stamp" aria-hidden>
          {pad(active + 1)}
        </span>
      </article>
    </div>
  );
}

/* ═════════ 3 · What happens next ═════════ */
export function NextSteps() {
  const [ref, seen] = useSeen<HTMLOListElement>();
  const steps = [
    { t: "You write", b: "Through a form on this site or by email." },
    { t: "We route it", b: "Your message goes to the team that handles that subject." },
    { t: "We reply", b: "By email, from the team that can answer you." },
  ];
  return (
    <ol ref={ref} className={`ct-next${seen ? " is-in" : ""}`}>
      {steps.map((s, i) => (
        <li key={s.t} style={{ ["--i" as string]: i }}>
          <span>{pad(i + 1)}</span>
          <b>{s.t}</b>
          <p>{s.b}</p>
        </li>
      ))}
    </ol>
  );
}

/* ═════════ 4 · The office behind the school: pinned polaroids ═════════ */
export function OfficeWall() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const shots = [
    { k: "logoWall", cap: "OrbitIQ Labs" },
    { k: "workspace1", cap: "Engineering floor" },
    { k: "cafe", cap: "Office café" },
    { k: "ceoCabin", cap: "Executive cabin" },
    { k: "workspace2", cap: "Research workstations" },
  ];
  return (
    <div ref={ref} className={`ct-wall${seen ? " is-in" : ""}`}>
      {shots.map((s, i) => (
        <figure key={s.k} className="ct-pol" style={{ ["--i" as string]: i }}>
          <span className="ct-pol__pin" aria-hidden />
          <img src={img(s.k)} alt={`OrbitIQ Labs office: ${s.cap.toLowerCase()}`} loading="lazy" />
          <figcaption>{s.cap}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export { CopyEmail };
