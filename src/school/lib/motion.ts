/**
 * Site-wide motion layer for every /school page.
 *
 * Pages are made of shared building blocks (headings, tiles, numbered lists,
 * figures, cards). Rather than wiring motion into each page, this module
 * watches the DOM and gives those blocks:
 *  - auto-reveal: headings mask up, list items / tiles / cards rise in a stagger
 *  - spotlight: a copper glow that follows the pointer across cards and tiles
 *  - parallax: figure images drift against the scroll
 *  - sakuga press: every .sc-btn squashes on a spring while held and overshoots on
 *    release (volume-preserving), flashes an inverted "impact frame" on click
 *
 * Content is never hidden unless JS is running: elements are only marked
 * "out" by this script, and reduced motion skips all of it.
 */

type Spring = { x: number; v: number; to: number; step: (dt: number) => number };
type FxCore = { Spring: new (x: number, k: number, d: number) => Spring };

const REVEAL_HEAD = ".sc-section .sc-h1, .sc-section .sc-h2, .sc-rrsec__title, .sc-statement";
const REVEAL_ITEM = [
  ".sc-tiles > *",
  ".sc-numlist > li",
  ".sc-checks > li",
  ".sc-grid > *",
  ".sc-kv > *",
  ".sc-tags > *",
  ".sc-phases > *",
  ".sc-faq > *",
  ".sc-cards > *",
].join(",");
const SPOT = [
  ".sc-tile",
  ".sc-numlist > li",
  ".sc-card",
  ".sc-icard",
  ".sc-doc",
  ".sc-principle",
  ".sc-prow",
  ".sc-kv > div",
  ".sc-phase",
  ".sc-notice",
  ".sc-faq__item",
  ".sc-empty",
].join(",");
const PARALLAX = ".sc-section .sc-figure > img, .sc-section .sc-figure > picture > img";

let installed = false;

export function installMotion() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("sc-motion");
  installPress(reduced);
  installSpotlight();
  if (reduced) return;
  installReveal();
  installParallax();
}

/* ───────── auto reveal ───────── */
function installReveal() {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.dataset.ar = "in";
        io.unobserve(el);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
  );
  const scan = (root: ParentNode) => {
    const vh = window.innerHeight;
    root.querySelectorAll<HTMLElement>(`${REVEAL_HEAD}, ${REVEAL_ITEM}`).forEach((el) => {
      if (el.dataset.ar || !el.closest(".sc-root")) return;
      // skip anything already on screen, and blocks that animate themselves
      if (el.closest(".sc-reveal, .sc-hh, .sc-arc, .sc-reel, .sc-fp, .sc-pp, .sc-in, .sc-noar"))
        return;
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) return;
      const isHead = el.matches(REVEAL_HEAD);
      el.dataset.ar = "out";
      el.dataset.arKind = isHead ? "head" : "item";
      if (!isHead) {
        const i = Array.prototype.indexOf.call(el.parentElement?.children ?? [], el);
        el.style.setProperty("--ar-d", `${Math.min(i, 8) * 70}ms`);
      }
      io.observe(el);
    });
  };
  let t = 0;
  const schedule = () => {
    window.clearTimeout(t);
    t = window.setTimeout(() => scan(document), 120);
  };
  schedule();
  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
}

/* ───────── pointer spotlight ───────── */
function installSpotlight() {
  document.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as Element | null)?.closest?.(SPOT) as HTMLElement | null;
      if (!el || !el.closest(".sc-root")) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    },
    { passive: true },
  );
}

/* ───────── figure parallax ───────── */
function installParallax() {
  const live = new Set<HTMLElement>();
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const el = e.target as HTMLElement;
      if (e.isIntersecting) live.add(el);
      else live.delete(el);
    }
  });
  const seen = new WeakSet<Element>();
  const scan = () =>
    document.querySelectorAll<HTMLElement>(PARALLAX).forEach((img) => {
      if (seen.has(img) || img.closest(".sc-noar, .sc-layered")) return;
      seen.add(img);
      img.classList.add("sc-plx");
      io.observe(img);
    });
  let raf = 0;
  const tick = () => {
    raf = 0;
    const vh = window.innerHeight;
    live.forEach((img) => {
      const r = img.parentElement!.getBoundingClientRect();
      const p = (r.top + r.height / 2 - vh / 2) / vh; // -1 … 1
      img.style.setProperty("--plx", `${(p * -28).toFixed(1)}px`);
    });
  };
  window.addEventListener("scroll", () => (raf ||= requestAnimationFrame(tick)), { passive: true });
  let t = 0;
  new MutationObserver(() => {
    window.clearTimeout(t);
    t = window.setTimeout(scan, 150);
  }).observe(document.body, { childList: true, subtree: true });
  scan();
}

/* ───────── sakuga press: springs on every button ───────── */
const BTN = ".sc-root .sc-btn, .sc-root .sc-apply, .sc-root .sc-iconbtn, .sc-root .sc-chip";
type PressState = { s: Spring; pop: Spring; tilt: Spring };

function installPress(reduced: boolean) {
  const states = new Map<HTMLElement, PressState>();
  let last = 0;
  let raf = 0;
  const core = () => (window as unknown as { SakugaFX?: FxCore }).SakugaFX;
  const get = (el: HTMLElement): PressState | null => {
    const fx = core();
    if (!fx) return null;
    let st = states.get(el);
    if (!st) {
      st = {
        s: new fx.Spring(1, 520, 15),
        pop: new fx.Spring(1, 300, 12),
        tilt: new fx.Spring(0, 260, 10),
      };
      states.set(el, st);
    }
    return st;
  };
  const loop = (t: number) => {
    const dt = Math.min(0.033, last ? (t - last) / 1000 : 0.016);
    last = t;
    let busy = false;
    states.forEach((st, el) => {
      const y = st.s.step(dt);
      const p = st.pop.step(dt);
      const r = st.tilt.step(dt);
      const still =
        Math.abs(y - 1) < 0.001 &&
        Math.abs(st.s.v) < 0.01 &&
        Math.abs(p - 1) < 0.001 &&
        Math.abs(r) < 0.02;
      if (still) {
        el.style.transform = "";
        states.delete(el);
        return;
      }
      busy = true;
      // squash keeps volume: lower means wider
      el.style.transform = `rotate(${r.toFixed(2)}deg) scale(${((1 + (1 - y) * 0.42) * p).toFixed(4)}, ${(y * p).toFixed(4)})`;
    });
    if (busy) raf = requestAnimationFrame(loop);
    else {
      raf = 0;
      last = 0;
    }
  };
  const run = () => {
    if (!raf) raf = requestAnimationFrame(loop);
  };
  const isMain = (el: Element) =>
    el.matches(".sc-btn--primary, .sc-apply, .sc-btn--light, .sc-btn--dark");

  document.addEventListener("pointerdown", (e) => {
    if (reduced) return;
    const el = (e.target as Element | null)?.closest?.(BTN) as HTMLElement | null;
    if (!el) return;
    const st = get(el);
    if (!st) return;
    st.s.to = isMain(el) ? 0.62 : 0.78;
    run();
    const up = () => {
      st.s.to = 1;
      run();
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  });

  document.addEventListener(
    "click",
    (e) => {
      const el = (e.target as Element | null)?.closest?.(BTN) as HTMLElement | null;
      if (!el) return;
      // impact frame: the button inverts for a beat (state is already real)
      el.classList.add("is-impact");
      window.setTimeout(() => el.classList.remove("is-impact"), 190);
      if (reduced) return;
      const st = get(el);
      if (!st) return;
      if (isMain(el)) {
        st.s.x = Math.min(st.s.x, 0.6);
        st.pop.x = 1.18;
        st.tilt.x = -4;
        window.setTimeout(() => {
          st.s.x = 1.18;
          run();
        }, 200);
      } else {
        st.s.x = Math.min(st.s.x, 0.82);
        st.s.v += 4;
      }
      run();
    },
    true,
  );
}
