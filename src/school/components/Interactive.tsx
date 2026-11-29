import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { SakugaTabs } from "./Sakuga";
import type { FAQItem } from "../content/types";
import type { MediaKey } from "../content/media";
import { Pic } from "./primitives";

/* ───────────────────────── FAQ accordion ───────────────────────── */
export function FAQ({ items, defaultOpen = 0 }: { items: FAQItem[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const uid = useId();
  return (
    <div className="sc-faq">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className="sc-faq__item">
            <h3 style={{ margin: 0 }}>
              <button
                type="button"
                className="sc-faq__q"
                aria-expanded={isOpen}
                aria-controls={`${uid}-${i}`}
                id={`${uid}-q-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {it.q}
                <span className="sc-faq__icon" aria-hidden />
              </button>
            </h3>
            <div
              id={`${uid}-${i}`}
              role="region"
              aria-labelledby={`${uid}-q-${i}`}
              className={`sc-faq__a ${isOpen ? "is-open" : ""}`}
            >
              <div>
                <p>{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ───────────────────────── Tabs (Sakuga VFX) ───────────────────────── */
export function Tabs({
  tabs,
  label,
}: {
  tabs: { id: string; label: string; content: ReactNode }[];
  label: string;
}) {
  const [active, setActive] = useState(0);
  const uid = useId();
  const onSelect = useCallback((i: number) => setActive(i), []);
  const t = tabs[active] ?? tabs[0];
  return (
    <div className="sc-sktabs">
      <div className="sc-sktabs__strip">
        <SakugaTabs
          label={label}
          options={tabs.map((x) => x.label)}
          selected={active}
          onSelect={onSelect}
        />
      </div>
      <div
        key={t.id}
        role="region"
        id={`${uid}-panel-${t.id}`}
        aria-label={t.label}
        className="sc-tabs__panel"
      >
        {t.content}
      </div>
    </div>
  );
}

/* ───────────────────────── Horizontal carousel ───────────────────────── */
export function Carousel({ children, label }: { children: ReactNode; label: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    const on = () => {
      const max = t.scrollWidth - t.clientWidth;
      setProgress(max > 0 ? t.scrollLeft / max : 1);
      setAtStart(t.scrollLeft < 8);
      setAtEnd(t.scrollLeft > max - 8);
    };
    on();
    t.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      t.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  const go = (dir: 1 | -1) => {
    const t = trackRef.current;
    if (!t) return;
    const card = t.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 24 : t.clientWidth * 0.8;
    t.scrollBy({ left: dir * step, behavior: "smooth" });
  };
  return (
    <div className="sc-carousel">
      <div
        ref={trackRef}
        className="sc-carousel__track"
        role="region"
        aria-label={label}
        tabIndex={0}
      >
        {children}
      </div>
      <div className="sc-container sc-carousel__bar">
        <div className="sc-carousel__progress" aria-hidden>
          <i style={{ width: `${Math.max(8, progress * 100)}%` }} />
        </div>
        <div className="sc-carousel__btns">
          <button
            type="button"
            className="sc-iconbtn"
            aria-label="Previous"
            disabled={atStart}
            onClick={() => go(-1)}
          >
            <ArrowLeft aria-hidden />
          </button>
          <button
            type="button"
            className="sc-iconbtn"
            aria-label="Next"
            disabled={atEnd}
            onClick={() => go(1)}
          >
            <ArrowRight aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Scroll-linked vertical timeline ───────────────────────── */
export interface TimelineStep {
  kicker: string;
  title: string;
  body: string;
  detail?: readonly string[];
  image: MediaKey;
}

export function Timeline({ steps, labelPrefix }: { steps: TimelineStep[]; labelPrefix?: string }) {
  const [active, setActive] = useState(0);
  const [fill, setFill] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight * 0.5;
      let idx = 0;
      stepRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < mid) idx = i;
      });
      setActive(idx);
      const list = listRef.current;
      if (list) {
        const r = list.getBoundingClientRect();
        const h = Math.max(0, Math.min(r.height - 16, mid - r.top));
        setFill(h);
      }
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
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="sc-timeline">
      <div className="sc-timeline__visual" aria-hidden>
        {steps.map((s, i) => (
          <Pic key={i} k={s.image} className={i === active ? "is-active" : ""} alt="" />
        ))}
        <span className="sc-timeline__label">
          {labelPrefix ? `${labelPrefix} ` : ""}
          {steps[active]?.kicker}
        </span>
      </div>
      <ol ref={listRef} className="sc-timeline__steps">
        <span className="sc-timeline__fill" style={{ height: fill }} aria-hidden />
        {steps.map((s, i) => (
          <li
            key={i}
            ref={(el) => {
              stepRefs.current[i] = el;
            }}
            className={`sc-timeline__step ${i === active ? "is-active" : i < active ? "is-past" : ""}`}
          >
            <span className="sc-timeline__dot" aria-hidden />
            <span className="sc-timeline__kicker">
              {String(i + 1).padStart(2, "0")} · {s.kicker}
            </span>
            <h3 className="sc-h3">{s.title}</h3>
            <p className="sc-body">{s.body}</p>
            {s.detail ? (
              <ul>
                {s.detail.map((d) => (
                  <li key={d} className="sc-tag">
                    {d}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ───────────────────────── Parallax band ───────────────────────── */
export function ParallaxBand({ image, children }: { image: MediaKey; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const img = el.querySelector("img");
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
      img?.style.setProperty("--py", `${(-p * 60).toFixed(1)}px`);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <section ref={ref} className="sc-band">
      <Pic k={image} />
      <div className="sc-container" style={{ paddingBlock: "6rem" }}>
        {children}
      </div>
    </section>
  );
}
