import { Link } from "@tanstack/react-router";
import { ArrowRight, Info } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
  type CSSProperties,
} from "react";
import { backdropKey, media, mediaSrc, type MediaKey } from "../content/media";
import { resolveSlot, slotFilled, type SlotDef } from "../content/slots";
import { STATUS_LABEL, type Status } from "../content/types";

/* ───────────────────────── SLink: internal links from data strings ───────────────────────── */
type SLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onFocus?: () => void;
  "aria-label"?: string;
  style?: CSSProperties;
};

/** Accepts plain hrefs from content files. External links render <a>. */
export function SLink({ href, children, ...rest }: SLinkProps) {
  if (href.startsWith("#")) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        {...rest}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  const [path, hash] = href.split("#");
  return (
    // Data-driven paths are validated by the route tree at runtime.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Link to={path as any} hash={hash} {...(rest as any)}>
      {children}
    </Link>
  );
}

/* ───────────────────────── Images ───────────────────────── */
export function Pic({
  k,
  className,
  eager,
  sizes,
  style,
  alt,
}: {
  k: MediaKey;
  className?: string;
  eager?: boolean;
  sizes?: string;
  style?: CSSProperties;
  alt?: string;
}) {
  const m = media[k];
  return (
    <img
      src={mediaSrc(k)}
      alt={alt ?? m.alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      sizes={sizes}
      style={{ objectPosition: m.position, ...style }}
      {...(eager ? { fetchPriority: "high" as const } : {})}
    />
  );
}

/** Ad-hoc slot (programme, story, post, magazine page…). */
export function Slot({
  def,
  className,
  alt,
  eager,
  style,
}: {
  def: SlotDef;
  className?: string;
  alt?: string;
  eager?: boolean;
  style?: CSSProperties;
}) {
  return (
    <img
      src={resolveSlot(def)}
      alt={alt ?? def.title}
      className={className}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      style={style}
    />
  );
}

/* ───────────────────────── Reveal on scroll ───────────────────────── */
export function useInView<T extends Element>(
  opts: IntersectionObserverInit = { rootMargin: "0px 0px -12% 0px" },
) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, opts);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return [ref, inView] as const;
}

export function Reveal({
  as: Tag = "div",
  delay = 0,
  className = "",
  children,
  id,
  style,
}: {
  as?: ElementType;
  delay?: number;
  className?: string;
  children: ReactNode;
  id?: string;
  style?: CSSProperties;
}) {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      id={id}
      className={`sc-reveal ${inView ? "is-in" : ""} ${className}`}
      style={{ ["--d" as string]: `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  );
}

/* ───────────────────────── Text bits ───────────────────────── */
export function Eyebrow({
  children,
  amber,
  plain,
}: {
  children: ReactNode;
  amber?: boolean;
  plain?: boolean;
}) {
  return (
    <p
      className={`sc-eyebrow ${amber ? "sc-eyebrow--amber" : ""} ${plain ? "sc-eyebrow--plain" : ""}`}
    >
      {children}
    </p>
  );
}

/** Split a headline into words for the staggered entrance. */
export function SplitWords({ text, em }: { text: string; em?: string[] }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i} className="sc-split-word" style={{ ["--i" as string]: i }}>
          <span>{em?.includes(w.replace(/[.,]/g, "")) ? <em>{w}</em> : w}</span>
          {i < words.length - 1 ? "\u00a0" : null}
        </span>
      ))}
    </>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  split,
  center,
  children,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  split?: boolean;
  center?: boolean;
  children?: ReactNode;
}) {
  return (
    <Reveal
      className={`sc-section-head ${split ? "sc-section-head--split" : ""} ${center ? "sc-section-head--center" : ""}`}
    >
      <div className="sc-stack">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h2 className="sc-h2">{title}</h2>
      </div>
      {lead || children ? (
        <div className="sc-stack">
          {lead ? <p className="sc-lead">{lead}</p> : null}
          {children}
        </div>
      ) : null}
    </Reveal>
  );
}

export function StatusTag({ status, label }: { status: Status; label?: string }) {
  return <span className={`sc-status sc-status--${status}`}>{label ?? STATUS_LABEL[status]}</span>;
}

/** Both programme formats with their founding-cohort price. */
export function FormatFees({
  formats,
  className,
}: {
  formats: { id: string; name: string; duration: string; description: string; fee: number; founding: number }[];
  className?: string;
}) {
  return (
    <div className={`sc-fmtfees${className ? ` ${className}` : ""}`}>
      {formats.map((f, i) => (
        <div key={f.id} className="sc-fmtfees__c" style={{ ["--i" as string]: i }}>
          <small>{f.duration}</small>
          <b>{f.name}</b>
          <p>{f.description}</p>
          <Price fee={f.fee} founding={f.founding} />
        </div>
      ))}
    </div>
  );
}

/** Founding-cohort price: regular fee struck through, inaugural fee highlighted. */
export function Price({
  fee,
  founding,
  className,
}: {
  fee: number;
  founding: number;
  className?: string;
}) {
  const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
  return (
    <span className={`sc-price${className ? ` ${className}` : ""}`}>
      <s aria-label={`Regular fee ${inr(fee)}`}>{inr(fee)}</s>
      <b>{inr(founding)}</b>
      <small>Founding cohort</small>
    </span>
  );
}

export function Notice({ children }: { children: ReactNode }) {
  return (
    <div className="sc-notice" role="note">
      <Info aria-hidden />
      <div>{children}</div>
    </div>
  );
}

export function ArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <SLink href={href} className={`sc-link ${className}`}>
      {children}
      <ArrowRight aria-hidden />
    </SLink>
  );
}

export function Btn({
  href,
  children,
  variant = "ghost",
  small,
  arrow = true,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "light" | "dark";
  small?: boolean;
  arrow?: boolean;
}) {
  return (
    <SLink href={href} className={`sc-btn sc-btn--${variant} ${small ? "sc-btn--sm" : ""}`}>
      {children}
      {arrow ? <ArrowRight aria-hidden /> : null}
    </SLink>
  );
}

/* ───────────────────────── Page hero ───────────────────────── */
/**
 * Inner-page hero: photo with Ken Burns + scroll parallax, drifting grid,
 * orbit rings that draw in, masked title reveal, an auto-built index of the
 * page's sections (from section[id] + its eyebrow) and a scroll cue.
 */
export function PageHero({
  image,
  slot,
  eyebrow,
  title,
  lead,
  crumbs,
  short,
  children,
  index = true,
}: {
  image: MediaKey;
  slot?: SlotDef;
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  crumbs?: { label: string; href?: string }[];
  short?: boolean;
  children?: ReactNode;
  /** Show the "on this page" chips. */
  index?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const [toc, setToc] = useState<{ id: string; label: string }[]>([]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // parallax
    let raf = 0;
    const on = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
        el.style.setProperty("--hero-p", p.toFixed(3));
        el.style.setProperty("--hero-y", `${(p * 120).toFixed(1)}px`);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    // section index
    if (index) {
      const main = el.closest("main") ?? document;
      const items: { id: string; label: string }[] = [];
      main.querySelectorAll<HTMLElement>("section[id]").forEach((sec) => {
        if (sec === el || items.length >= 6) return;
        const lab =
          sec.querySelector(".sc-eyebrow, .sc-rrsec__tag, .sc-reel__tag")?.textContent ??
          sec.querySelector("h2")?.textContent ??
          "";
        const label = lab.replace(/\s*·.*$/, "").trim();
        if (label && label.length < 48 && !items.some((i) => i.label === label))
          items.push({ id: sec.id, label });
      });
      setToc(items);
    }
    return () => {
      window.removeEventListener("scroll", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [index]);

  return (
    <section ref={ref} className={`sc-phero ${short ? "sc-phero--short" : ""}`}>
      <div className="sc-phero__media">
        {slot && slotFilled(slot.id) ? (
          <Slot def={slot} eager alt="" />
        ) : (
          <Pic k={backdropKey(image)} eager alt="" />
        )}
      </div>
      <span className="sc-phero__grid" aria-hidden />
      <svg className="sc-phero__orbit" viewBox="0 0 400 400" aria-hidden>
        <circle className="ring" cx="200" cy="200" r="190" pathLength={1} />
        <ellipse
          className="ring2"
          cx="200"
          cy="200"
          rx="160"
          ry="70"
          pathLength={1}
          transform="rotate(-24 200 200)"
        />
        <ellipse
          className="ring3"
          cx="200"
          cy="200"
          rx="120"
          ry="150"
          pathLength={1}
          transform="rotate(30 200 200)"
        />
        <g className="spin">
          <circle className="sat" cx="390" cy="200" r="4" />
        </g>
        <g className="spin rev">
          <circle className="sat sat2" cx="200" cy="10" r="3" />
          <circle className="sat" cx="10" cy="200" r="2.5" />
        </g>
      </svg>
      <div className="sc-container sc-phero__content">
        {crumbs ? (
          <nav aria-label="Breadcrumb" className="sc-fade-up" style={{ ["--d" as string]: "0.1s" }}>
            <ol className="sc-crumbs">
              <li>
                <SLink href="/school">School</SLink>
              </li>
              {crumbs.map((c) => (
                <li key={c.label}>
                  {c.href ? (
                    <SLink href={c.href}>{c.label}</SLink>
                  ) : (
                    <span aria-current="page">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <div className="sc-fade-up" style={{ ["--d" as string]: "0.2s", marginTop: "1.5rem" }}>
          {eyebrow ? <Eyebrow amber>{eyebrow}</Eyebrow> : null}
        </div>
        <h1 className="sc-h1 sc-fade-up" style={{ ["--d" as string]: "0.3s" }}>
          {title}
        </h1>
        {lead ? (
          <p className="sc-lead sc-fade-up" style={{ ["--d" as string]: "0.45s" }}>
            {lead}
          </p>
        ) : null}
        {children ? (
          <div className="sc-fade-up" style={{ ["--d" as string]: "0.6s", marginTop: "2rem" }}>
            {children}
          </div>
        ) : null}
        {toc.length > 1 ? (
          <nav aria-label="On this page">
            <ul className="sc-phero__index">
              {toc.map((t, i) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} style={{ ["--i" as string]: i }}>
                    <b>{String(i + 1).padStart(2, "0")}</b> {t.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
      <span className="sc-phero__cue" aria-hidden>
        Scroll
      </span>
    </section>
  );
}

/* ───────────────────────── CTA band ───────────────────────── */
export function CTABand({
  image = "logoWall",
  eyebrow,
  title,
  lead,
  primary,
  secondary,
  tone,
}: {
  image?: MediaKey;
  /** "photo": lighter overlay so the photograph reads. */
  tone?: "photo";
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className={`sc-cta${tone ? ` sc-cta--${tone}` : ""}`}>
      <Pic k={backdropKey(image)} alt="" />
      <div className="sc-container">
        <Reveal>
          {eyebrow ? <Eyebrow amber>{eyebrow}</Eyebrow> : null}
          <h2 className="sc-h1">{title}</h2>
          {lead ? <p className="sc-lead">{lead}</p> : null}
          <div className="sc-btns">
            <Btn href={primary.href} variant="primary">
              {primary.label}
            </Btn>
            {secondary ? (
              <Btn href={secondary.href} variant="ghost">
                {secondary.label}
              </Btn>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── Small helpers ───────────────────────── */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

export function formatDate(iso?: string, fallback = "Founding-cohort season") {
  if (!iso) return fallback;
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
