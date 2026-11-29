import { ArrowRight, Check, Compass, Layers, Rocket, Sparkles, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Module } from "../content/programmes";
import { useInView, useReducedMotion } from "./primitives";
import { useVisible } from "./Visuals";

/* ───────────────────────── Count-up number ───────────────────────── */
export function CountUp({
  to,
  suffix = "",
  duration = 1400,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  // Starts at the final value (correct without JS); animates from 0 once visible.
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(to);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || typeof IntersectionObserver === "undefined") return;
    let raf = 0;
    const run = () => {
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / duration);
        setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    setV(0);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        io.disconnect();
        run();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration, reduced]);
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  );
}

/* ───────────────────────── At-a-glance strip ───────────────────────── */
export function GlanceStrip({
  items,
}: {
  items: { value: number | string; suffix?: string; label: string }[];
}) {
  return (
    <dl className="sc-glance">
      {items.map((it) => (
        <div key={it.label}>
          <dd>
            {typeof it.value === "number" ? <CountUp to={it.value} suffix={it.suffix} /> : it.value}
          </dd>
          <dt>{it.label}</dt>
        </div>
      ))}
    </dl>
  );
}

/* ───────────────────────── Module explorer ───────────────────────── */
export function ModuleExplorer({ modules }: { modules: Module[] }) {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const [ref, visible] = useVisible<HTMLDivElement>();
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!visible || touched || reduced) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % modules.length), 5200);
    return () => window.clearTimeout(t);
  }, [active, visible, touched, reduced, modules.length]);
  const m = modules[active];
  const pick = (i: number) => {
    setTouched(true);
    setActive(i);
  };
  return (
    <div ref={ref} className="sc-mx">
      <div className="sc-mx__list" role="tablist" aria-label="Modules" aria-orientation="vertical">
        {modules.map((mod, i) => (
          <button
            key={mod.title}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={`sc-mx__tab ${i === active ? "is-active" : ""} ${i < active ? "is-past" : ""}`}
            onClick={() => pick(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") pick((i + 1) % modules.length);
              if (e.key === "ArrowUp") pick((i - 1 + modules.length) % modules.length);
            }}
          >
            <span className="sc-mx__n">M{String(i + 1).padStart(2, "0")}</span>
            <span className="sc-mx__t">{mod.title}</span>
            {i === active && !touched && !reduced ? (
              <i className="sc-mx__timer" key={active} aria-hidden />
            ) : null}
          </button>
        ))}
      </div>
      <div className="sc-mx__panel" role="tabpanel" aria-live="polite">
        <div className="sc-mx__panel-in" key={active}>
          <div className="sc-mx__ring" aria-hidden>
            <svg viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="52" />
              <circle
                cx="60"
                cy="60"
                r="52"
                className="is-fill"
                style={{ strokeDasharray: `${((active + 1) / modules.length) * 327} 327` }}
              />
            </svg>
            <span>
              {active + 1}
              <small>/{modules.length}</small>
            </span>
          </div>
          <p className="sc-eyebrow sc-eyebrow--amber">
            Module {String(active + 1).padStart(2, "0")}
          </p>
          <h3 className="sc-mx__title">{m.title}</h3>
          <p className="sc-mx__outcome">
            <ArrowRight aria-hidden /> {m.outcome}
          </p>
          <ul className="sc-mx__topics">
            {m.topics.map((t, k) => (
              <li key={t} style={{ ["--k" as string]: k }}>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Learning mix bars ───────────────────────── */
export function MixBars({ mix }: { mix: { label: string; value: number }[] }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`sc-mixbars ${inView ? "is-in" : ""}`}>
      <div className="sc-mixbars__stack" aria-hidden>
        {mix.map((m, i) => (
          <span key={m.label} style={{ flexGrow: m.value, ["--i" as string]: i }} />
        ))}
      </div>
      <ul>
        {mix.map((m, i) => (
          <li key={m.label} style={{ ["--i" as string]: i }}>
            <i aria-hidden />
            <span>{m.label}</span>
            <b>
              <CountUp to={m.value} suffix="%" />
            </b>
            <em aria-hidden>
              <span style={{ width: `${m.value}%` }} />
            </em>
          </li>
        ))}
      </ul>
      <p className="sc-small" style={{ marginTop: "0.75rem" }}>
        Approximate share of learning time.
      </p>
    </div>
  );
}

/* ───────────────────────── Tools marquee ───────────────────────── */
export function ToolsMarquee({ tools }: { tools: string[] }) {
  const reduced = useReducedMotion();
  const list = tools.length < 8 ? [...tools, ...tools] : tools;
  return (
    <div className={`sc-tools ${reduced ? "is-static" : ""}`} aria-label="Tools and technologies">
      <div className="sc-tools__track">
        {[...list, ...list].map((t, i) => (
          <span key={i} className="sc-tools__chip" aria-hidden={i >= list.length || undefined}>
            <i aria-hidden />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── Signature experiences ───────────────────────── */
const SIG_ICONS = [Sparkles, Rocket, Users, Compass, Layers];
export function SignatureCards({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="sc-sig">
      {items.map((s, i) => {
        const Icon = SIG_ICONS[i % SIG_ICONS.length];
        return (
          <article key={s.title} className="sc-sig__card" style={{ ["--i" as string]: i }}>
            <span className="sc-sig__icon" aria-hidden>
              <Icon />
            </span>
            <span className="sc-sig__n">{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </article>
        );
      })}
    </div>
  );
}

/* ───────────────────────── Outcomes grid ───────────────────────── */
export function OutcomesGrid({ outcomes }: { outcomes: string[] }) {
  const [ref, inView] = useInView<HTMLUListElement>();
  return (
    <ul ref={ref} className={`sc-outc ${inView ? "is-in" : ""}`}>
      {outcomes.map((o, i) => (
        <li key={o} style={{ ["--i" as string]: i }}>
          <span className="sc-outc__check" aria-hidden>
            <Check />
          </span>
          {o}
        </li>
      ))}
    </ul>
  );
}

/* ───────────────────────── Career path ───────────────────────── */
export function CareerPath({ careers }: { careers: string[] }) {
  const [ref, inView] = useInView<HTMLOListElement>();
  return (
    <ol ref={ref} className={`sc-cpath ${inView ? "is-in" : ""}`}>
      {careers.map((c, i) => (
        <li key={c} style={{ ["--i" as string]: i }}>
          <span className="sc-cpath__n">{String(i + 1).padStart(2, "0")}</span>
          <b>{c}</b>
          {i < careers.length - 1 ? <ArrowRight className="sc-cpath__arrow" aria-hidden /> : null}
        </li>
      ))}
    </ol>
  );
}
