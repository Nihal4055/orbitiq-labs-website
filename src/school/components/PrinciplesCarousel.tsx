import { useCallback, useEffect, useRef, useState } from "react";
import { PRINCIPLES } from "../content/institution";
import { PRINCIPLE_SLOTS } from "../content/visual";
import { Slot } from "./primitives";
import { getFx } from "../lib/fx";

/**
 * "Six principles, one practice." — pinned, scroll-driven horizontal carousel.
 *
 * One progress value (0–1) drives every visual. On ≥1024px with JS the section
 * is pinned by GSAP ScrollTrigger for ~600vh and snaps to the nearest step.
 * Below 1024px it becomes a native scroll-snap carousel. Without JS it renders
 * as a stacked list. Reduced motion: fades only, no parallax or snap tween.
 */
type Mode = "static" | "pinned" | "swipe";

const easeOut = (t: number) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);
const N = PRINCIPLES.length;

export function PrinciplesCarousel() {
  const [mode, setMode] = useState<Mode>("static");
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const imgRefs = useRef<(HTMLElement | null)[]>([]);
  const leftRefs = useRef<(HTMLElement | null)[]>([]);
  const rightRefs = useRef<(HTMLElement | null)[]>([]);
  const fillRef = useRef<HTMLSpanElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const stRef = useRef<{ start: number; end: number; isActive: boolean } | null>(null);
  const activeRef = useRef(0);
  const reduced = useRef(false);

  /* ── Sakuga reaction when the active step changes ── */
  const cardRef = useRef<HTMLDivElement>(null);
  const firstStep = useRef(true);
  useEffect(() => {
    if (firstStep.current) {
      firstStep.current = false;
      return;
    }
    const f = getFx();
    const card =
      cardRef.current ??
      sectionRef.current?.querySelector(".sc-pp__item:nth-child(" + (active + 1) + ")");
    const dot = sectionRef.current?.querySelectorAll(".sc-pp__dot")[active];
    if (!f || !card) return;
    const c = f.at(card, 1, 0);
    f.ticks(c.x - 10, c.y + 14, { n: 3, r: 14, len: 14 });
    f.kira(c.x - 20, c.y + 30, { r: 10 });
    if (dot) {
      const d = f.at(dot, 0.5, 0.3);
      f.ring(d.x, d.y, { rx: 22, ry: 7 });
    }
    f.sfx("kachi", c.x + 14, c.y - 10, { size: 46, ...f.hollow() });
  }, [active]);

  /* ── choose mode: the pinned fade runs on every screen size (mobile layout in final.css) ── */
  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pick = () => {
      reduced.current = rm.matches;
      setMode("pinned");
    };
    pick();
    rm.addEventListener("change", pick);
    return () => rm.removeEventListener("change", pick);
  }, []);

  /* ── render a progress value onto the DOM (transform/opacity only) ── */
  const render = useCallback((progress: number) => {
    const x = progress * (N - 1);
    const red = reduced.current;
    for (let i = 0; i < N; i++) {
      const d = i - x; // >0 incoming (to the right), <0 outgoing (to the left)
      const img = imgRefs.current[i];
      if (img) {
        if (Math.abs(d) >= 1) {
          img.style.opacity = "0";
          img.style.visibility = "hidden";
        } else {
          img.style.visibility = "visible";
          if (d >= 0) {
            const e = easeOut(1 - d);
            img.style.opacity = String(e);
            img.style.transform = red
              ? "none"
              : `translate3d(${(1 - e) * 42}%,0,0) scale(${1.05 - 0.05 * e})`;
            img.style.zIndex = "2";
          } else {
            const e = easeOut(-d);
            img.style.opacity = String(1 - e);
            // outgoing moves ~30% faster than incoming
            img.style.transform = red ? "none" : `translate3d(${-e * 42 * 1.3}%,0,0) scale(1)`;
            img.style.zIndex = "1";
          }
        }
      }
      // text: number → title (left), description (right); stagger ≈60ms via a step offset
      const parts = [
        ...Array.from(leftRefs.current[i]?.children ?? []),
        ...Array.from(rightRefs.current[i]?.children ?? []),
      ] as HTMLElement[];
      parts.forEach((el, k) => {
        const dk = d + k * 0.06;
        if (Math.abs(dk) >= 1) {
          el.style.opacity = "0";
          return;
        }
        const e = dk >= 0 ? easeOut(1 - dk) : easeOut(-dk);
        // sharper text crossfade: outgoing is gone before incoming appears (no overlap at midpoint)
        el.style.opacity = String(Math.max(0, Math.min(1, dk >= 0 ? 1 - dk * 2.2 : 1 + dk * 2.2)));
        // text travels a different distance than the image → parallax
        el.style.transform = red
          ? "none"
          : `translate3d(${dk >= 0 ? (1 - e) * 90 : -e * 120}px,0,0)`;
      });
      const shown = Math.abs(d) < 0.5;
      leftRefs.current[i]?.setAttribute("aria-hidden", shown ? "false" : "true");
      rightRefs.current[i]?.setAttribute("aria-hidden", shown ? "false" : "true");
    }
    if (fillRef.current) fillRef.current.style.transform = `scaleX(${progress})`;
    const idx = Math.round(x);
    if (idx !== activeRef.current) {
      activeRef.current = idx;
      setActive(idx);
    }
  }, []);

  /* ── pinned mode: GSAP ScrollTrigger pin + snap ── */
  useEffect(() => {
    if (mode !== "pinned") return;
    const section = sectionRef.current;
    if (!section) return;
    let killed = false;
    let cleanup = () => {};
    render(0);

    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (killed) return;
      gsap.registerPlugin(ScrollTrigger);
      // mobile address-bar show/hide changes the viewport height; don't re-pin on it
      ScrollTrigger.config({ ignoreMobileResize: true });

      let target = 0;
      let current = 0;
      let raf = 0;
      const loop = () => {
        current += (target - current) * (reduced.current ? 1 : 0.2);
        if (Math.abs(target - current) < 0.0005) current = target;
        render(current);
        raf = current === target ? 0 : requestAnimationFrame(loop);
      };
      const kick = () => {
        if (!raf) raf = requestAnimationFrame(loop);
      };

      const st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${window.innerHeight * 6}`,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        snap: reduced.current
          ? undefined
          : {
              snapTo: 1 / (N - 1),
              delay: 0.15,
              duration: { min: 0.5, max: 0.7 },
              ease: "power3.inOut",
              inertia: false,
            },
        onUpdate: (self) => {
          target = self.progress;
          stRef.current = { start: self.start, end: self.end, isActive: self.isActive };
          kick();
        },
        onRefresh: (self) => {
          stRef.current = { start: self.start, end: self.end, isActive: self.isActive };
        },
      });
      stRef.current = { start: st.start, end: st.end, isActive: st.isActive };

      // horizontal trackpad swipe → vertical scroll within the pinned range
      const onWheel = (e: WheelEvent) => {
        if (!st.isActive || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        const atStart = st.progress <= 0.001 && e.deltaX < 0;
        const atEnd = st.progress >= 0.999 && e.deltaX > 0;
        if (atStart || atEnd) return; // never trap the user
        e.preventDefault();
        window.scrollBy({ top: e.deltaX * 1.4, behavior: "instant" as ScrollBehavior });
      };
      // ←/→ keys while the section is on screen
      const onKey = (e: KeyboardEvent) => {
        if (!st.isActive) return;
        const t = e.target as HTMLElement;
        if (t && /input|textarea|select/i.test(t.tagName)) return;
        if (e.key === "ArrowRight" && activeRef.current < N - 1) {
          e.preventDefault();
          goTo(activeRef.current + 1);
        } else if (e.key === "ArrowLeft" && activeRef.current > 0) {
          e.preventDefault();
          goTo(activeRef.current - 1);
        }
      };
      section.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("keydown", onKey);
      cleanup = () => {
        cancelAnimationFrame(raf);
        section.removeEventListener("wheel", onWheel);
        window.removeEventListener("keydown", onKey);
        st.kill(true);
        imgRefs.current.forEach((el) => el && (el.style.cssText = ""));
      };
    })();

    return () => {
      killed = true;
      cleanup();
    };
  }, [mode, render]);

  const scrollToProgress = (p: number, smooth = true) => {
    const st = stRef.current;
    if (!st) return;
    window.scrollTo({
      top: st.start + Math.max(0, Math.min(1, p)) * (st.end - st.start),
      behavior: (smooth && !reduced.current ? "smooth" : "instant") as ScrollBehavior,
    });
  };
  const goTo = (i: number) => {
    if (mode === "pinned") scrollToProgress(i / (N - 1));
    else {
      const el = listRef.current?.children[i] as HTMLElement | undefined;
      el?.scrollIntoView({
        behavior: reduced.current ? "auto" : "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  };

  /* ── rail drag (pinned) ── */
  const dragging = useRef(false);
  const fromPointer = (clientX: number) => {
    const r = railRef.current?.getBoundingClientRect();
    if (!r) return;
    scrollToProgress((clientX - r.left) / r.width, false);
  };

  /* ── swipe mode: track active slide ── */
  useEffect(() => {
    if (mode !== "swipe") return;
    const list = listRef.current;
    if (!list) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const mid = list.scrollLeft + list.clientWidth / 2;
        let best = 0;
        let bestD = Infinity;
        Array.from(list.children).forEach((c, i) => {
          const el = c as HTMLElement;
          const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid);
          if (d < bestD) {
            bestD = d;
            best = i;
          }
        });
        activeRef.current = best;
        setActive(best);
      });
    };
    list.addEventListener("scroll", on, { passive: true });
    return () => list.removeEventListener("scroll", on);
  }, [mode]);

  return (
    // React owns this wrapper; GSAP wraps the pinned <section> in a pin-spacer inside it,
    // so unmounting removes the wrapper cleanly instead of a node GSAP has moved.
    <div className="sc-pp-host">
      <section
        ref={sectionRef}
        className="sc-pp"
        data-mode={mode}
        aria-labelledby="sc-pp-title"
        aria-roledescription="carousel"
      >
        <div className="sc-pp__stage">
          <header className="sc-pp__head sc-container">
            <p className="sc-eyebrow sc-eyebrow--amber">The educational model</p>
            <h2 id="sc-pp-title" className="sc-pp__title">
              Six principles, <em>one practice.</em>
            </h2>
          </header>

          {mode === "pinned" ? (
            <div className="sc-pp__center sc-container">
              <div className="sc-pp__side sc-pp__side--left">
                {PRINCIPLES.map((p, i) => (
                  <div
                    key={p.n}
                    className="sc-pp__text"
                    ref={(el) => void (leftRefs.current[i] = el)}
                  >
                    <span className="sc-pp__num">{p.n}</span>
                    <h3 className="sc-pp__h">{p.title}</h3>
                  </div>
                ))}
              </div>
              <span className="sc-pp__ghost" aria-hidden>
                {PRINCIPLES[active]?.n}
              </span>
              <div className="sc-pp__card" ref={cardRef}>
                {PRINCIPLES.map((p, i) => (
                  <figure
                    key={p.n}
                    className="sc-pp__img"
                    ref={(el) => void (imgRefs.current[i] = el)}
                  >
                    <Slot def={PRINCIPLE_SLOTS[i]} eager alt={i === active ? p.title : ""} />
                  </figure>
                ))}
              </div>
              <div className="sc-pp__side sc-pp__side--right">
                {PRINCIPLES.map((p, i) => (
                  <div
                    key={p.n}
                    className="sc-pp__text"
                    ref={(el) => void (rightRefs.current[i] = el)}
                  >
                    <p className="sc-pp__desc">{p.body}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* No-JS stacked list · mobile swipe carousel */}
          <ol
            ref={listRef}
            className="sc-pp__list"
            tabIndex={mode === "swipe" ? 0 : undefined}
            aria-label="Six principles"
            onKeyDown={(e) => {
              if (mode !== "swipe") return;
              if (e.key === "ArrowRight") goTo(Math.min(N - 1, activeRef.current + 1));
              if (e.key === "ArrowLeft") goTo(Math.max(0, activeRef.current - 1));
            }}
          >
            {PRINCIPLES.map((p, i) => (
              <li key={p.n} className="sc-pp__item">
                <figure className="sc-pp__itemimg">
                  <Slot def={PRINCIPLE_SLOTS[i]} alt="" />
                </figure>
                <span className="sc-pp__num">{p.n}</span>
                <h3 className="sc-pp__h">{p.title}</h3>
                <p className="sc-pp__desc">{p.body}</p>
              </li>
            ))}
          </ol>

          {mode !== "static" ? (
            <div className="sc-pp__railwrap sc-container">
              <div
                ref={railRef}
                className="sc-pp__rail"
                onPointerDown={(e) => {
                  if (mode !== "pinned" || (e.target as HTMLElement).closest("button")) return;
                  dragging.current = true;
                  (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                  fromPointer(e.clientX);
                }}
                onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
                onPointerUp={() => (dragging.current = false)}
                onPointerCancel={() => (dragging.current = false)}
              >
                <span className="sc-pp__line" aria-hidden />
                {mode === "pinned" ? (
                  <span ref={fillRef} className="sc-pp__fill" aria-hidden />
                ) : (
                  <span
                    className="sc-pp__fill"
                    aria-hidden
                    style={{ transform: `scaleX(${active / (N - 1)})` }}
                  />
                )}
                {PRINCIPLES.map((p, i) => (
                  <button
                    key={p.n}
                    type="button"
                    className={`sc-pp__dot ${i === active ? "is-active" : ""} ${i < active ? "is-past" : ""}`}
                    style={{ left: `${(i / (N - 1)) * 100}%` }}
                    aria-label={`Principle ${p.n}: ${p.title}`}
                    aria-current={i === active ? "step" : undefined}
                    onClick={() => goTo(i)}
                  >
                    <i aria-hidden />
                    <span>{p.n}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
