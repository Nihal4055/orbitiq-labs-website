import { useEffect, useRef, type RefObject } from "react";

/**
 * One shared animation loop for the whole site. Scroll-linked effects subscribe here and
 * write styles directly (no React re-render per frame). Lenis drives window.scrollY; we
 * just read it once per frame.
 */
type Sub = (t: number, dt: number) => void;
const subs = new Set<Sub>();
let raf = 0;
let last = 0;
const tick = (t: number) => {
  const dt = Math.min(0.05, last ? (t - last) / 1000 : 0.016);
  last = t;
  subs.forEach((s) => s(t / 1000, dt));
  raf = subs.size ? requestAnimationFrame(tick) : 0;
};
export function onFrame(fn: Sub) {
  subs.add(fn);
  if (!raf) {
    last = 0;
    raf = requestAnimationFrame(tick);
  }
  return () => {
    subs.delete(fn);
  };
}

export const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Runs fn every frame while the element is near the viewport. */
export function useFrame(ref: RefObject<Element | null>, fn: (t: number, dt: number) => void, enabled = true) {
  const cb = useRef(fn);
  cb.current = fn;
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let off: (() => void) | null = null;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !off) off = onFrame((t, dt) => cb.current(t, dt));
        else if (!e.isIntersecting && off) {
          off();
          off = null;
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      off?.();
    };
  }, [ref, enabled]);
}

/**
 * Scroll progress of a section. mode "pin": 0→1 while a tall wrapper scrolls past a sticky
 * child (top hits top → bottom hits bottom). mode "through": 0 when the element's top enters
 * the bottom of the viewport, 1 when its bottom leaves the top.
 */
export function useScrub(
  ref: RefObject<HTMLElement | null>,
  fn: (p: number, info: { vh: number; vw: number; rect: DOMRect; dt: number }) => void,
  mode: "pin" | "through" = "pin",
  smooth = 0,
) {
  const cb = useRef(fn);
  cb.current = fn;
  const cur = useRef(-1);
  useFrame(ref, (_t, dt) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const target =
      mode === "pin"
        ? clamp(-rect.top / Math.max(1, rect.height - vh))
        : clamp((vh - rect.top) / Math.max(1, rect.height + vh));
    if (cur.current < 0 || !smooth || reduced()) cur.current = target;
    else cur.current += (target - cur.current) * Math.min(1, dt * smooth);
    cb.current(cur.current, { vh, vw, rect, dt });
  });
}

/** Critically damped-ish spring. */
export class Spring {
  x: number;
  v = 0;
  to: number;
  constructor(
    x: number,
    public k = 170,
    public d = 18,
  ) {
    this.x = x;
    this.to = x;
  }
  step(dt: number) {
    const a = -this.k * (this.x - this.to) - this.d * this.v;
    this.v += a * dt;
    this.x += this.v * dt;
    return this.x;
  }
  get still() {
    return Math.abs(this.x - this.to) < 0.0008 && Math.abs(this.v) < 0.0008;
  }
}

/** Adds .is-in to every [data-r] / .split as it scrolls into view. Re-scans on DOM changes. */
export function installReveals() {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    },
    { rootMargin: "0px 0px -9% 0px", threshold: 0.01 },
  );
  const seen = new WeakSet<Element>();
  const scan = () =>
    document.querySelectorAll("[data-r], .split").forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      if (reduced()) el.classList.add("is-in");
      else io.observe(el);
    });
  scan();
  let t = 0;
  const mo = new MutationObserver(() => {
    window.clearTimeout(t);
    t = window.setTimeout(scan, 60);
  });
  mo.observe(document.body, { childList: true, subtree: true });
  return () => {
    io.disconnect();
    mo.disconnect();
  };
}

/** Magnetic pull + cursor-origin fill on every .btn and [data-magnet]. */
export function installMagnets() {
  if (window.matchMedia("(hover: none)").matches) return () => {};
  const on = (e: PointerEvent) => {
    const el = (e.target as Element | null)?.closest?.(".btn, [data-magnet]") as HTMLElement | null;
    document.querySelectorAll<HTMLElement>("[data-magnet-on]").forEach((m) => {
      if (m !== el) {
        m.style.translate = "";
        m.removeAttribute("data-magnet-on");
      }
    });
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--bx", `${x}px`);
    el.style.setProperty("--by", `${y}px`);
    const s = el.dataset.magnet ? +el.dataset.magnet : 0.22;
    el.style.translate = `${((x - r.width / 2) * s).toFixed(1)}px ${((y - r.height / 2) * s).toFixed(1)}px`;
    el.style.transition = "translate 500ms cubic-bezier(.2,1.5,.35,1), color 500ms";
    el.setAttribute("data-magnet-on", "");
  };
  document.addEventListener("pointermove", on, { passive: true });
  return () => document.removeEventListener("pointermove", on);
}
