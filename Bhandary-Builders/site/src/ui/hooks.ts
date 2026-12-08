import { useEffect, useRef, useState, type RefObject } from "react";
import Lenis from "lenis";

let shared: Lenis | null = null;
export const getLenis = () => shared;

/** Smooth scrolling for the whole site (off for reduced motion and touch). */
export function useLenis() {
  const ref = useRef<Lenis | null>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    ref.current = lenis;
    shared = lenis;
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      shared = null;
    };
  }, []);
  return ref;
}

/** True once the element has entered the viewport. */
export function useInView<T extends Element>(margin = "0px 0px -12% 0px", once = true) {
  const ref = useRef<T | null>(null);
  const [inView, set] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          set(true);
          if (once) io.disconnect();
        } else if (!once) set(false);
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin, once]);
  return [ref, inView] as const;
}

/** Adds .is-in to every .reveal inside the page as it scrolls into view. */
export function useReveals(dep?: unknown) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".reveal:not(.is-in)"));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}

/** 0 → 1 while a tall wrapper scrolls past a sticky stage. */
export function usePin(ref: RefObject<HTMLElement | null>) {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      setP(Math.min(1, Math.max(0, -r.top / Math.max(1, total))));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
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

export const useIsMobile = () => {
  const [m, set] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 820px)");
    const u = () => set(mq.matches);
    u();
    mq.addEventListener("change", u);
    return () => mq.removeEventListener("change", u);
  }, []);
  return m;
};
