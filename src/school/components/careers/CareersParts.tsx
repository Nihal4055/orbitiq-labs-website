import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SLink } from "../primitives";
import { img, Label, usePassProgress, usePinProgress, useSeen } from "../about/AboutParts";

/**
 * Careers (/school/careers) — dedicated sections. Prefix .cr-.
 * The page is wrapped in .sc-noar so only these motions run.
 */
const pad = (n: number) => String(n).padStart(2, "0");

/* ═════════ Hero: a trajectory that climbs through the work ═════════ */
const TRAJ = [
  { k: "Learn", img: "learn", x: 6, y: 78 },
  { k: "Build", img: "build", x: 30, y: 58 },
  { k: "Portfolio", img: "story-home-1", x: 54, y: 40 },
  { k: "Interview", img: "apply", x: 76, y: 22 },
];
export function CareersHero({ disclaimers }: { disclaimers: string[] }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 60);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <section className={`cr-hero${ready ? " is-ready" : ""}`} aria-labelledby="cr-hero-h">
      <div className="sc-container cr-hero__grid">
        <div className="cr-hero__copy">
          <nav aria-label="Breadcrumb" className="ac-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <span aria-current="page">Careers</span>
          </nav>
          <Label light>Careers & professional development</Label>
          <h1 id="cr-hero-h" className="cr-hero__title">
            <span className="ln">
              <span>Capability</span>
            </span>
            <span className="ln">
              <span>you can</span>
            </span>
            <span className="ln">
              <em>demonstrate.</em>
            </span>
          </h1>
          <p className="cr-hero__lead">
            Career development built on real work: projects, portfolios, technical preparation and
            honest guidance.
          </p>
          <div className="cr-hero__btns">
            <SLink href="#development" className="sc-btn sc-btn--primary">
              How we prepare you <ArrowRight aria-hidden />
            </SLink>
            <SLink href="#directions" className="sc-btn sc-btn--ghost">
              Career directions <ArrowRight aria-hidden />
            </SLink>
          </div>
        </div>
        <div className="cr-traj" aria-hidden>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="cr-g" x1="0" x2="1" y1="1" y2="0">
                <stop offset="0" stopColor="#c9a35f" />
                <stop offset="0.6" stopColor="#e8553a" />
                <stop offset="1" stopColor="#ffb27a" />
              </linearGradient>
            </defs>
            <path className="grid" d="M0 25 H100 M0 50 H100 M0 75 H100" />
            <path
              className="line"
              d="M0 94 C 2 86, 3 80, 6 78 S 22 62, 30 58 S 46 44, 54 40 S 70 26, 76 22 S 90 8, 99 3"
              pathLength={1}
            />
          </svg>
          {TRAJ.map((t, i) => (
            <figure
              key={t.k}
              className="cr-traj__node"
              style={{ left: `${t.x}%`, top: `${t.y}%`, ["--i" as string]: i }}
            >
              <span className="cr-traj__ph">
                <img src={img(t.img)} alt="" />
              </span>
              <figcaption>
                <b>{pad(i + 1)}</b> {t.k}
              </figcaption>
            </figure>
          ))}
          <span className="cr-traj__flag">
            <small>Next</small>
            <b>Opportunity</b>
          </span>
        </div>
      </div>
      <div className="cr-hero__ticker" aria-label={disclaimers.join(" ")}>
        <div aria-hidden>
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={i}>
              {disclaimers.map((d) => (
                <span key={d}>
                  {d} <i>✦</i>{" "}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═════════ Nine ways: a 3×3 board wired by a copper trace that runs as you scroll ═════════ */
export function PillarCircuit({ items }: { items: { id: string; title: string; body: string }[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const p = usePinProgress(wrap);
  const n = items.length;
  const lit = Math.min(n, Math.floor(p * (n + 0.6)));
  // snake order on a 3-column board: 0 1 2 / 5 4 3 / 6 7 8
  const order = [0, 1, 2, 5, 4, 3, 6, 7, 8];
  const pos = (k: number) => {
    const r = Math.floor(k / 3);
    const c = r % 2 ? 2 - (k % 3) : k % 3;
    return { r, c };
  };
  const pts = order
    .map((_, k) => pos(k))
    .map(({ r, c }) => `${c * 33.33 + 16.66} ${r * 33.33 + 16.66}`);
  return (
    <div ref={wrap} className="cr-circuit" style={{ height: "260vh" }} id="development">
      <div className="cr-circuit__sticky">
        <div className="sc-container cr-circuit__grid">
          <div className="cr-circuit__head">
            <Label>Career development</Label>
            <h2 className="ab-h2">
              Nine ways the school <em>prepares you.</em>
            </h2>
            <p className="ac-muted">
              Career support is part of every programme. It is designed to help you show your
              ability clearly, not to promise an outcome.
            </p>
            <div className="cr-circuit__count" aria-hidden>
              <b>{pad(Math.max(1, lit))}</b>
              <span>/ {pad(n)}</span>
            </div>
          </div>
          <div className="cr-board">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
              <polyline className="bg" points={pts.join(" ")} />
              <polyline
                className="fg"
                points={pts.join(" ")}
                pathLength={1}
                style={{ strokeDashoffset: 1 - Math.min(1, Math.max(0, (lit - 1) / (n - 1))) }}
              />
            </svg>
            {items.map((it, k) => {
              const { r, c } = pos(k);
              return (
                <article
                  key={it.id}
                  id={
                    it.id === "resume"
                      ? "preparation"
                      : it.id === "interviews"
                        ? "assessment"
                        : `pillar-${it.id}`
                  }
                  className={`cr-chip${k < lit ? " is-lit" : ""}${k === lit - 1 ? " is-head" : ""}`}
                  style={{ gridRow: r + 1, gridColumn: c + 1 }}
                >
                  <span className="cr-chip__n">{pad(k + 1)}</span>
                  <h3>{it.title}</h3>
                  <p>{it.body}</p>
                  <i className="cr-chip__pin" aria-hidden />
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═════════ Portfolio: entries rise out of a folder ═════════ */
export function PortfolioFolder() {
  const ref = useRef<HTMLDivElement>(null);
  const p = usePassProgress(ref);
  const t = Math.min(1, Math.max(0, (p - 0.1) / 0.35));
  const docs = [
    { k: "Capstone", cap: "Source code & demo", im: "build", r: -14, x: -34 },
    { k: "Analysis", cap: "Models & reports", im: "learn", r: -4, x: -11 },
    { k: "Defence", cap: "Recorded presentation", im: "story-home-1", r: 6, x: 12 },
    { k: "Review", cap: "Mentor commentary", im: "apply", r: 15, x: 35 },
  ];
  return (
    <div ref={ref} className="cr-folder" aria-hidden>
      <span className="cr-folder__back" />
      {docs.map((d, i) => (
        <figure
          key={d.k}
          className="cr-doc"
          style={{
            transform: `translate(calc(-50% + ${d.x * t}%), ${(1 - t) * 60 - 22 * t + Math.abs(d.x) * 0.3 * t}%) rotate(${d.r * t}deg)`,
            zIndex: 2 + i,
            transitionDelay: `${i * 40}ms`,
          }}
        >
          <span className="cr-doc__tab">{d.k}</span>
          <img src={img(d.im)} alt="" />
          <figcaption>
            <b>{pad(i + 1)}</b> {d.cap}
          </figcaption>
        </figure>
      ))}
      <span className="cr-folder__front">
        <b>Applied Intelligence Portfolio</b>
        <small>Learner · cohort · year</small>
      </span>
    </div>
  );
}

/* ═════════ Career directions: roles land on the photo like stickers ═════════ */
export function RoleStickers({
  groups,
}: {
  groups: {
    id: string;
    n: string;
    title: string;
    audience: string;
    image: string;
    roles: string[];
  }[];
}) {
  const [active, setActive] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const g = groups[active];
  return (
    <div ref={ref} className={`cr-roles${seen ? " is-in" : ""}`}>
      <ol className="cr-roles__list">
        {groups.map((x, i) => (
          <li key={x.id}>
            <button
              type="button"
              className={i === active ? "is-on" : undefined}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <b>{x.n}</b>
              <span>
                {x.title}
                <small>{x.roles.length} directions</small>
              </span>
              <ArrowUpRight aria-hidden />
            </button>
          </li>
        ))}
      </ol>
      <div className="cr-roles__stage" key={g.id}>
        <img src={g.image} alt="" />
        <span className="cr-roles__veil" aria-hidden />
        <span className="cr-roles__aud">{g.audience}</span>
        <ul className="cr-roles__stickers" aria-label={`Career directions for ${g.title}`}>
          {g.roles.slice(0, 12).map((r, i) => (
            <li
              key={r}
              style={{
                ["--i" as string]: i,
                ["--r" as string]: `${((i * 37) % 11) - 5}deg`,
              }}
              className={i % 3 === 0 ? "is-cu" : i % 3 === 1 ? "is-gold" : "is-paper"}
            >
              {r}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ═════════ Exposure: sticky photo crossfades beside four chapters ═════════ */
export function ExposureScroll({
  items,
}: {
  items: { id: string; k: string; title: React.ReactNode; body: React.ReactNode; image: string }[];
}) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es)
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);
  return (
    <div className="cr-expo">
      <div className="cr-expo__media">
        {items.map((it, i) => (
          <img
            key={it.id}
            src={it.image}
            alt=""
            loading="lazy"
            className={i === active ? "is-on" : undefined}
          />
        ))}
        <span className="cr-expo__veil" aria-hidden />
        <span className="cr-expo__idx" aria-hidden>
          {pad(active + 1)}
          <small>/ {pad(items.length)}</small>
        </span>
      </div>
      <div className="cr-expo__text">
        {items.map((it, i) => (
          <article
            key={it.id}
            id={it.id}
            data-i={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={i === active ? "is-on" : undefined}
          >
            <span className="ab-label is-light">{it.k}</span>
            <h3>{it.title}</h3>
            <div className="cr-expo__body">{it.body}</div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ═════════ Opportunities: a split-flap board ═════════ */
const FLAP = " ABCDEFGHIJKLMNOPQRSTUVWXYZ·0123456789";
function FlapRow({ text, go, delay }: { text: string; go: boolean; delay: number }) {
  const [shown, setShown] = useState(() => text.replace(/./g, " "));
  useEffect(() => {
    if (!go) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setShown(text);
      return;
    }
    let step = 0;
    let iv = 0;
    const t = window.setTimeout(() => {
      iv = window.setInterval(() => {
        step++;
        setShown(
          text
            .split("")
            .map((ch, i) => {
              if (ch === " " || step > i + 10) return ch;
              return FLAP[(step * 7 + i * 3) % FLAP.length];
            })
            .join(""),
        );
        if (step > text.length + 12) window.clearInterval(iv);
      }, 28);
    }, delay);
    return () => {
      window.clearTimeout(t);
      window.clearInterval(iv);
    };
  }, [go, text, delay]);
  return (
    <div className="cr-flap__row" aria-hidden>
      {shown.split("").map((c, i) => (
        <span key={i} className={c === " " ? "is-sp" : undefined}>
          {c}
        </span>
      ))}
    </div>
  );
}
export function FlapBoard({ rows, label }: { rows: string[]; label: string }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className="cr-flap" role="img" aria-label={label}>
      <div className="cr-flap__head" aria-hidden>
        <span>Openings</span>
        <span>Status</span>
      </div>
      {rows.map((r, i) => (
        <FlapRow key={r} text={r} go={seen} delay={i * 260} />
      ))}
    </div>
  );
}
