import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { FILMSTRIP, media, mediaSrc } from "../content/media";

/**
 * The OrbitIQ workspace filmstrip.
 *
 * Desktop: a continuous, slowly drifting sequence of tall photographs whose
 * edges are masked so each image dissolves into the next. Each photograph
 * also shifts inside its frame (parallax) and zooms subtly as it approaches
 * the centre. Drag to scrub; hover slows the motion; a control pauses it.
 *
 * Touch devices and prefers-reduced-motion: a native, snap-scrolling
 * horizontal sequence with distance-based fading and no autoplay.
 */
const COPIES = 3;
const SPEED = 26; // px per second
const SLOW = 7;

export function Filmstrip({ head, foot }: { head?: ReactNode; foot?: ReactNode }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [native, setNative] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  pausedRef.current = paused;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(hover: none), (pointer: coarse), (max-width: 760px)");
    const update = () => setNative(reduce.matches || coarse.matches);
    update();
    reduce.addEventListener("change", update);
    coarse.addEventListener("change", update);
    return () => {
      reduce.removeEventListener("change", update);
      coarse.removeEventListener("change", update);
    };
  }, []);

  // Animated mode
  useEffect(() => {
    if (native) return;
    const vp = viewportRef.current;
    const track = trackRef.current;
    if (!vp || !track) return;
    const panels = Array.from(track.children) as HTMLElement[];
    let setWidth = track.scrollWidth / COPIES;
    let offset = 0;
    let last = performance.now();
    let raf = 0;
    let visible = false;
    let hovering = false;
    let dragging = false;
    let dragStartX = 0;
    let dragStartOffset = 0;
    let velocity = SPEED;
    let lefts = panels.map((p) => p.offsetLeft + p.offsetWidth / 2);

    const measure = () => {
      setWidth = track.scrollWidth / COPIES;
      lefts = panels.map((p) => p.offsetLeft + p.offsetWidth / 2);
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const target = pausedRef.current || dragging ? 0 : hovering ? SLOW : SPEED;
      velocity += (target - velocity) * Math.min(1, dt * 3);
      if (!dragging) offset += velocity * dt;
      const wrapped = ((offset % setWidth) + setWidth) % setWidth;
      const x = -wrapped - setWidth;
      track.style.transform = `translate3d(${x}px,0,0)`;
      const vw = vp.clientWidth;
      const half = vw / 2;
      for (let i = 0; i < panels.length; i++) {
        const c = lefts[i] + x - half;
        if (Math.abs(c) > vw) continue;
        const n = Math.max(-1, Math.min(1, c / half));
        const img = panels[i].firstElementChild as HTMLElement | null;
        if (!img) continue;
        img.style.setProperty("--px", `${(-n * 26).toFixed(2)}px`);
        img.style.setProperty("--zoom", (1.1 - Math.abs(n) * 0.06).toFixed(4));
      }
      raf = visible ? requestAnimationFrame(frame) : 0;
    };

    const start = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(vp);

    const onEnter = () => (hovering = true);
    const onLeave = () => (hovering = false);
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      dragging = true;
      dragStartX = e.clientX;
      dragStartOffset = offset;
      vp.classList.add("is-dragging");
      vp.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      offset = dragStartOffset - (e.clientX - dragStartX);
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      vp.classList.remove("is-dragging");
      if (vp.hasPointerCapture(e.pointerId)) vp.releasePointerCapture(e.pointerId);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") offset += 160;
      if (e.key === "ArrowLeft") offset -= 160;
    };

    vp.addEventListener("pointerenter", onEnter, { passive: true });
    vp.addEventListener("pointerleave", onLeave, { passive: true });
    vp.addEventListener("pointerdown", onDown);
    vp.addEventListener("pointermove", onMove, { passive: true });
    vp.addEventListener("pointerup", onUp);
    vp.addEventListener("pointercancel", onUp);
    vp.addEventListener("keydown", onKey, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    // images may change layout after load
    panels.forEach((p) =>
      p.querySelector("img")?.addEventListener("load", measure, { once: true }),
    );

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      vp.removeEventListener("pointerenter", onEnter);
      vp.removeEventListener("pointerleave", onLeave);
      vp.removeEventListener("pointerdown", onDown);
      vp.removeEventListener("pointermove", onMove);
      vp.removeEventListener("pointerup", onUp);
      vp.removeEventListener("pointercancel", onUp);
      vp.removeEventListener("keydown", onKey);
      track.style.transform = "";
      panels.forEach((p) => {
        const img = p.firstElementChild as HTMLElement | null;
        if (img) {
          img.style.removeProperty("--px");
          img.style.removeProperty("--zoom");
        }
      });
    };
  }, [native]);

  // Native mode: distance-based fade
  useEffect(() => {
    if (!native) return;
    const vp = viewportRef.current;
    const track = trackRef.current;
    if (!vp || !track) return;
    const panels = Array.from(track.children) as HTMLElement[];
    let raf = 0;
    const update = () => {
      raf = 0;
      const vw = vp.clientWidth;
      const left = vp.scrollLeft;
      panels.forEach((p) => {
        const c = p.offsetLeft + p.offsetWidth / 2 - left - vw / 2;
        const n = Math.min(1, Math.abs(c) / vw);
        const img = p.firstElementChild as HTMLElement | null;
        if (img) img.style.opacity = String(1 - n * 0.5);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    vp.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      vp.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [native]);

  const items = native ? FILMSTRIP : Array.from({ length: COPIES }, () => FILMSTRIP).flat();

  return (
    <section
      className={`sc-film ${native ? "sc-film--native" : ""}`}
      aria-label="The OrbitIQ Labs workplace"
    >
      {head ? <div className="sc-container sc-film__head">{head}</div> : null}
      <div
        ref={viewportRef}
        className="sc-film__viewport"
        tabIndex={0}
        role="region"
        aria-roledescription="filmstrip"
        aria-label="Photographs of the OrbitIQ Labs office. Use arrow keys to move."
      >
        <div ref={trackRef} className="sc-film__track">
          {items.map((f, i) => {
            const m = media[f.key];
            const isCopy = !native && Math.floor(i / FILMSTRIP.length) !== 1;
            return (
              <figure
                key={i}
                className={`sc-film__panel ${f.wide ? "sc-film__panel--wide" : ""}`}
                aria-hidden={isCopy || undefined}
              >
                <img
                  src={mediaSrc(f.key)}
                  alt={isCopy ? "" : m.alt}
                  loading={i < FILMSTRIP.length * 2 ? "eager" : "lazy"}
                  decoding="async"
                  draggable={false}
                  style={{ objectPosition: m.position }}
                />
                <figcaption className="sc-film__cap">{f.caption}</figcaption>
              </figure>
            );
          })}
        </div>
      </div>
      <div className="sc-container sc-film__foot">
        <span>OrbitIQ Labs · Company workplace</span>
        {foot}
        {!native ? (
          <button
            type="button"
            className="sc-btn sc-btn--ghost sc-btn--sm"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
          >
            {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
            {paused ? "Play motion" : "Pause motion"}
          </button>
        ) : (
          <span>Swipe to explore</span>
        )}
      </div>
    </section>
  );
}
