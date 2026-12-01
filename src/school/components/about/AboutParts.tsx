import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { mediaSrc, type MediaKey } from "../../content/media";
import { slotImage, slotVideo } from "../../content/slots";
import { LoopVideo } from "../LoopVideo";
import { SystemArt } from "../SystemArt";
import { SLink } from "../primitives";

/**
 * About page — dedicated sections (no shared auto-motion; the page is wrapped
 * in .sc-noar). Every block below is used only on /school/about.
 */

/* ───────── helpers ───────── */
export const img = (k: string) => slotImage(k) ?? mediaSrc(k as MediaKey);
const pad = (n: number) => String(n).padStart(2, "0");

/** 0→1 while a tall wrapper scrolls past a sticky stage. */
export function usePinProgress(ref: RefObject<HTMLElement | null>) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      setP(span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);
  return p;
}
/** 0→1 as an element travels from the bottom of the viewport to the top. */
export function usePassProgress(ref: RefObject<HTMLElement | null>) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      setP(Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height))));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);
  return p;
}
/** Adds .is-in once the element is on screen. */
export function useSeen<T extends Element>(margin = "0px 0px -15% 0px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, seen] as const;
}

/** A label: short copper rule + letterspaced text. No pills. */
export function Label({ children, light }: { children: ReactNode; light?: boolean }) {
  return <span className={`ab-label${light ? " is-light" : ""}`}>{children}</span>;
}

/* ═════════ 1 · Hero: headline + popping photo tower around the live office film ═════════ */
export function AboutHero({ lead }: { lead: string }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 60);
    return () => window.clearTimeout(t);
  }, []);
  const tiles = [
    { src: img("logoWall"), cls: "t1", cap: "OrbitIQ Labs" },
    { src: img("strip-community-3"), cls: "t2", cap: "Defend the work" },
    { src: img("story-home-2"), cls: "t3", cap: "Think it through" },
    { src: img("closing"), cls: "t4", cap: "Talk it out" },
  ];
  return (
    <section className={`ab-hero${ready ? " is-ready" : ""}`} aria-labelledby="ab-hero-h">
      <svg
        className="ab-hero__ribbon"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="ab-rib" x1="0" x2="1">
            <stop offset="0" stopColor="#c9a35f" />
            <stop offset="0.55" stopColor="#e8553a" />
            <stop offset="1" stopColor="#ffb27a" />
          </linearGradient>
        </defs>
        <path d="M-80 890 C 320 840, 560 900, 800 700 S 1120 360, 1520 440" pathLength={1} />
      </svg>
      <div className="sc-container ab-hero__grid">
        <div className="ab-hero__copy">
          <nav aria-label="Breadcrumb" className="ab-crumbs">
            <SLink href="/school">School</SLink>
            <span>/</span>
            <span aria-current="page">About us</span>
          </nav>
          <Label light>About the school</Label>
          <h1 id="ab-hero-h" className="ab-hero__title">
            <span className="w">An</span> <span className="w">institution</span>{" "}
            <span className="w">for</span> <span className="w">people</span>{" "}
            <span className="w">who</span>{" "}
            <em>
              <span className="w">turn</span> <span className="w">knowledge</span>{" "}
              <span className="w">into</span> <span className="w">capability.</span>
            </em>
          </h1>
          <p className="ab-hero__lead">{lead}</p>
          <div className="ab-hero__btns">
            <SLink href="#ab-story" className="sc-btn sc-btn--primary">
              Read our story <ArrowRight aria-hidden />
            </SLink>
            <SLink href="/school/academics" className="sc-btn sc-btn--ghost">
              Explore programmes <ArrowRight aria-hidden />
            </SLink>
          </div>
        </div>
        <div className="ab-hero__tower">
          <figure className="ab-hero__film">
            <LoopVideo
              src={slotVideo("insidepov")}
              poster={img("workspace2")}
              label="Walking through the OrbitIQ Labs office"
            />
          </figure>
          {tiles.map((t) => (
            <figure key={t.cls} className={`ab-hero__tile ${t.cls}`}>
              {t.src ? <img src={t.src} alt="" /> : null}
              <figcaption>{t.cap}</figcaption>
            </figure>
          ))}
          <span className="ab-hero__seal" aria-hidden>
            <svg viewBox="0 0 120 120">
              <defs>
                <path id="ab-seal" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
              </defs>
              <text>
                <textPath href="#ab-seal">LEARN · BUILD · DISCOVER · APPLY ·</textPath>
              </text>
            </svg>
            <b>Est. by OrbitIQ Labs</b>
          </span>
        </div>
      </div>
    </section>
  );
}

/* ═════════ 2 · Story: pinned horizontal chapters threaded by a ribbon ═════════ */
export function StoryChapters({
  chapters,
}: {
  chapters: { k: string; title: ReactNode; body: string; image: string; quote?: boolean }[];
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const p = usePinProgress(wrap);
  const [travel, setTravel] = useState(0);
  useEffect(() => {
    const tr = track.current;
    if (!tr) return;
    const m = () => setTravel(Math.max(0, tr.scrollWidth - window.innerWidth));
    m();
    const ro = new ResizeObserver(m);
    ro.observe(tr);
    window.addEventListener("resize", m);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", m);
    };
  }, []);
  const n = chapters.length;
  const active = Math.min(n - 1, Math.round(p * (n - 1)));
  return (
    <div
      ref={wrap}
      className="ab-story"
      style={{ height: `calc(100vh + ${travel}px)` }}
      id="ab-story"
    >
      <div className="ab-story__sticky">
        <div className="sc-container ab-story__head">
          <div>
            <Label>Our story</Label>
            <h2 className="ab-h2">
              Why a DeepTech organisation <em>is building a school.</em>
            </h2>
          </div>
          <div className="ab-story__count" aria-hidden>
            <b>{pad(active + 1)}</b>
            <span>/ {pad(n)}</span>
          </div>
        </div>
        <div className="ab-story__viewport">
          <div
            ref={track}
            className="ab-story__track"
            style={{ transform: `translate3d(${(-travel * p).toFixed(1)}px,0,0)` }}
          >
            <svg
              className="ab-story__thread"
              viewBox="0 0 1000 100"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path
                className="bg"
                d="M0 70 C 120 10, 230 95, 340 50 S 560 8, 670 55 S 880 96, 1000 40"
              />
              <path
                className="fg"
                d="M0 70 C 120 10, 230 95, 340 50 S 560 8, 670 55 S 880 96, 1000 40"
                pathLength={1}
                style={{ strokeDashoffset: 1 - (0.08 + p * 0.92) }}
              />
            </svg>
            {chapters.map((c, i) => (
              <article
                key={c.k}
                className={`ab-chap${i === active ? " is-on" : ""}${i < active ? " is-past" : ""}${c.quote ? " is-quote" : ""}`}
              >
                <figure className="ab-chap__img">
                  <img src={c.image} alt="" loading="lazy" />
                </figure>
                <div className="ab-chap__text">
                  <span className="ab-chap__n">{pad(i + 1)}</span>
                  <span className="ab-chap__k">{c.k}</span>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="sc-container ab-story__bar" aria-hidden>
          <i style={{ transform: `scaleX(${p.toFixed(3)})` }} />
        </div>
      </div>
    </div>
  );
}

/* ═════════ 3 · Vision & mission: statements that ink themselves in ═════════ */
function InkStatement({
  kicker,
  text,
  accent,
}: {
  kicker: string;
  text: string;
  accent: string[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const p = usePassProgress(ref);
  const words = text.split(" ");
  const lit = Math.round(Math.min(1, Math.max(0, (p - 0.18) / 0.42)) * words.length);
  const acc = new Set(accent);
  return (
    <div ref={ref} className="ab-ink">
      <span className="ab-ink__k">{kicker}</span>
      <p>
        {words.map((w, i) => (
          <span
            key={i}
            className={`${i < lit ? "is-lit" : ""}${acc.has(w.replace(/[.,]/g, "")) ? " is-acc" : ""}`}
          >
            {w}{" "}
          </span>
        ))}
      </p>
    </div>
  );
}
export function VisionMission({ vision, mission }: { vision: string; mission: string }) {
  return (
    <section className="ab-vm" id="vision" aria-label="Vision and mission">
      <span className="ab-vm__orb" aria-hidden />
      <div className="sc-container">
        <InkStatement
          kicker="Vision"
          text={vision}
          accent={["multidisciplinary", "capability", "innovation"]}
        />
        <div className="ab-vm__rule" aria-hidden>
          <i />
        </div>
        <div id="mission">
          <InkStatement
            kicker="Mission"
            text={mission}
            accent={["transform", "creation", "inquiry", "application"]}
          />
        </div>
      </div>
    </section>
  );
}

/* ═════════ 4 · Philosophy: a deck of principle cards that fans open ═════════ */
export function PrincipleFan({ items }: { items: { n: string; title: string; body: string }[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const p = usePinProgress(wrap);
  const [pick, setPick] = useState<number | null>(null);
  const n = items.length;
  const open = Math.min(1, p * 1.6); // fan fully open at ~60% of the pin
  const auto = Math.min(n - 1, Math.max(0, Math.floor((p - 0.45) / (0.55 / n))));
  const active = pick ?? (p > 0.45 ? auto : -1);
  const shown = active >= 0 ? items[active] : null;
  return (
    <div ref={wrap} className="ab-fan" id="philosophy">
      <div className="ab-fan__sticky">
        <div className="sc-container ab-fan__head">
          <Label>Educational philosophy</Label>
          <h2 className="ab-h2">
            Learn. Build. <em>Discover.</em> Apply.
          </h2>
        </div>
        <div className="ab-fan__stage" id="principles" onMouseLeave={() => setPick(null)}>
          {items.map((it, i) => {
            const mid = (n - 1) / 2;
            const off = i - mid;
            const rot = off * 9 * open;
            const x = off * 15 * open;
            const y = Math.abs(off) * 2.2 * open;
            const src = slotImage(`principle-${i + 1}`);
            return (
              <button
                key={it.n}
                type="button"
                className={`ab-fan__card${i === active ? " is-on" : ""}`}
                style={{
                  transform: `translate(${x}vw, ${y}vw) rotate(${rot}deg)${i === active ? " translateY(-3vw) scale(1.06)" : ""}`,
                  zIndex: i === active ? 20 : 10 - Math.abs(Math.round(off)),
                }}
                onMouseEnter={() => setPick(i)}
                onFocus={() => setPick(i)}
                onClick={() => setPick(i)}
                aria-pressed={i === active}
              >
                {src ? <img src={src} alt="" loading="lazy" /> : null}
                <span className="ab-fan__shade" aria-hidden />
                <span className="ab-fan__n">{it.n}</span>
                <span className="ab-fan__t">{it.title}</span>
              </button>
            );
          })}
        </div>
        <div className="sc-container ab-fan__text" aria-live="polite">
          {shown ? (
            <div key={shown.n} className="ab-fan__panel">
              <span>{shown.n}</span>
              <div>
                <h3>{shown.title}</h3>
                <p>{shown.body}</p>
              </div>
            </div>
          ) : (
            <p className="ab-fan__hint">
              Understanding is where education starts, not where it ends. Six principles shape how
              every programme is designed, taught and assessed.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═════════ 5 · Online model: photos pop in with the model stamped on them ═════════ */
export function ModelCollage({ items }: { items: { title: string; body: string }[] }) {
  const [ref, seen] = useSeen<HTMLDivElement>(); // Each card has its own supplied image; the first card plays its film continuously.
  const photos = [
    "Live-instructor-led sessions",
    "Structured-online-learning",
    "Interactive-technical-workshops",
    "Practical-development- exercises",
    "Online-research-seminars",
    "strip-community-2",
  ];
  const film = slotVideo("Live-instructor-led sessions");
  return (
    <div ref={ref} className={`ab-model${seen ? " is-in" : ""}`}>
      {items.slice(0, 6).map((o, i) => (
        <figure key={o.title} className={`ab-model__tile m${i}`} style={{ ["--i" as string]: i }}>
          {i === 0 && film ? (
            <video src={film} muted loop autoPlay playsInline preload="metadata" />
          ) : (
            <img src={img(photos[i])} alt="" loading="lazy" />
          )}
          <figcaption>
            <b>{o.title}</b>
            <span>{o.body}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/* ═════════ 6 · Divisions: five posters rising like a staircase ═════════ */
export function DivisionStairs({
  items,
}: {
  items: { slug: string; n: string; name: string; audience: string; image: string }[];
}) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`ab-stairs${seen ? " is-in" : ""}`}>
      {items.map((d, i) => (
        <SLink
          key={d.slug}
          href={`/school/academics/${d.slug}`}
          className="ab-step"
          style={{ ["--i" as string]: i }}
        >
          <span className="ab-step__card">
            <img src={d.image} alt="" loading="lazy" />
          </span>
          <span className="ab-step__plinth">
            <b>{d.n}</b>
            <span>
              <strong>{d.name.replace(/^OrbitIQ /i, "")}</strong>
              <small>{d.audience}</small>
            </span>
            <ArrowUpRight aria-hidden />
          </span>
        </SLink>
      ))}
    </div>
  );
}

/* ═════════ 7 · Ecosystem: four systems as stacked cinematic panels ═════════ */
export function SystemStack({
  systems,
}: {
  systems: {
    name: string;
    status: string;
    line: string;
    href: string;
    logo: string;
    art: string;
    area: string;
  }[];
}) {
  return (
    <div className="ab-sys">
      {systems.map((s, i) => (
        <SystemPanel key={s.name} s={s} i={i} n={systems.length} />
      ))}
    </div>
  );
}
function SystemPanel({
  s,
  i,
  n,
}: {
  s: {
    name: string;
    status: string;
    line: string;
    href: string;
    logo: string;
    art: string;
    area: string;
  };
  i: number;
  n: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [depth, setDepth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const next = el.nextElementSibling as HTMLElement | null;
      if (!next) return setDepth(0);
      const r = next.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 while the next panel is below, 1 when it has fully covered this one
      setDepth(Math.min(1, Math.max(0, (vh - r.top) / vh)));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  const cls = s.status === "Live" ? "live" : s.status === "In Beta" ? "beta" : "dev";
  return (
    <div
      ref={ref}
      className="ab-sys__panel"
      style={{
        ["--d" as string]: depth.toFixed(3),
        top: `calc(var(--sc-header-h, 120px) + ${i * 18}px)`,
      }}
    >
      <div className="ab-sys__card">
        <SystemArt name={s.name} align="right" className="ab-sys__art" />
        <span className="ab-sys__veil" aria-hidden />
        <div className="ab-sys__body">
          <div className="ab-sys__top">
            <span className="ab-sys__idx">
              {pad(i + 1)} <small>/ {pad(n)}</small>
            </span>
            <span className={`ab-sys__status is-${cls}`}>{s.status}</span>
          </div>
          <h3>{s.name}</h3>
          <p>{s.line}</p>
          <div className="ab-sys__foot">
            <span>{s.area}</span>
            <SLink href={s.href} className="sc-btn sc-btn--light sc-btn--sm">
              On orbitiqlabs.space <ArrowUpRight aria-hidden />
            </SLink>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═════════ 8 · Founder: cut-out portrait rising out of a copper panel ═════════ */
export function FounderBlock({
  name,
  title,
  lead,
  note,
}: {
  name: string;
  title: string;
  lead: string;
  note: string;
}) {
  const [ref, seen] = useSeen<HTMLElement>();
  return (
    <section ref={ref} className={`ab-founder${seen ? " is-in" : ""}`} id="leadership">
      <div className="sc-container ab-founder__grid">
        {" "}
        <div className="ab-founder__stage abf">
          <span className="abf-bg" aria-hidden>
            <i className="abf-mesh" />
            <i className="abf-grid" />
          </span>
          <span className="abf-cut">
            <img src="/school/faculty/founder.webp" alt={name} />
          </span>
          <span className="ab-founder__tag abf-tag">
            <b>{name}</b>
            <small>{title}</small>
          </span>
        </div>
        <div className="ab-founder__text">
          <Label light>Leadership · a message from the founder</Label>
          <h2 className="ab-h2 is-light">
            Building a different future <em>for applied education.</em>
          </h2>
          <blockquote>{lead}</blockquote>
          <div className="ab-founder__btns">
            <SLink href="/school/founder" className="sc-btn sc-btn--primary">
              Read the full message <ArrowRight aria-hidden />
            </SLink>{" "}
            <SLink href="/school/academics" className="sc-btn sc-btn--ghost">
              Explore programmes <ArrowRight aria-hidden />
            </SLink>
          </div>{" "}
          <p className="ab-founder__note" id="advisory">
            {note}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ═════════ 9 · Where we work: depth-layered collage that drifts apart ═════════ */
export function DepthGallery() {
  const ref = useRef<HTMLDivElement>(null);
  const p = usePassProgress(ref);
  const t = (p - 0.5) * 2; // -1 … 1
  const items = [
    { k: "workspace1", cap: "Engineering floor", cls: "g1", z: 0.6 },
    { k: "ceoCabin", cap: "Executive cabin", cls: "g2", z: 1.4 },
    { k: "cafe", cap: "Office café", cls: "g3", z: 0.9 },
    { k: "logoWall", cap: "OrbitIQ Labs", cls: "g4", z: 1.8 },
    { k: "workspace2", cap: "Research workstations", cls: "g5", z: 1.1 },
  ];
  return (
    <div ref={ref} className="ab-depth">
      {items.map((it) => (
        <figure
          key={it.k}
          className={`ab-depth__ph ${it.cls}`}
          style={{ transform: `translate3d(0, ${(t * -90 * it.z).toFixed(1)}px, 0)` }}
        >
          <img src={img(it.k)} alt="" loading="lazy" />
          <figcaption>{it.cap}</figcaption>
        </figure>
      ))}
      <figure
        className="ab-depth__film"
        style={{ transform: `translate3d(-50%, ${(t * -30).toFixed(1)}px, 0)` }}
      >
        <LoopVideo
          src={slotVideo("insidepov")}
          poster={img("workspace2")}
          label="Inside the OrbitIQ Labs office"
        />
      </figure>
    </div>
  );
}

/* ═════════ 10 · Milestones: a thread that draws down through the record ═════════ */
export function MilestoneThread({
  items,
}: {
  items: { label: string; title: string; body: string; logo?: string }[];
}) {
  const ref = useRef<HTMLOListElement>(null);
  const p = usePassProgress(ref);
  const draw = Math.min(1, Math.max(0, (p - 0.15) / 0.5));
  return (
    <ol ref={ref} className="ab-mile" style={{ ["--draw" as string]: draw.toFixed(3) }}>
      {items.map((m, i) => (
        <li key={m.title} className={draw > i / items.length ? "is-on" : undefined}>
          {" "}
          <i aria-hidden />
          <span>{m.label}</span>
          {m.logo ? (
            <span className={`ab-mile__logo${m.logo.includes("/systems/") ? " is-dark" : ""}`}>
              <img src={m.logo} alt="" loading="lazy" />
            </span>
          ) : null}
          <h3>{m.title}</h3>
          <p>{m.body}</p>
        </li>
      ))}
    </ol>
  );
}
