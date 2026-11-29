/**
 * Site-wide Sakuga reactions.
 *
 * The Sakuga components bring the shared effects core (window.SakugaFX): springs,
 * bursts, puffs, slashes, speed lines and manga lettering on one canvas over the
 * page. This module calls that core directly so links, cards, chips, menus and
 * scroll moments react too, while staying real <a>/<button> elements.
 * The core drops every effect under prefers-reduced-motion.
 */
type Pt = { x: number; y: number; w: number; h: number };
type FX = {
  P: Record<string, unknown>;
  calm: boolean;
  at: (el: Element, fx?: number, fy?: number) => Pt;
  later: (ms: number, f: () => void) => void;
  burst: (x: number, y: number, o?: object) => void;
  puff: (x: number, y: number, o?: object) => void;
  shards: (x: number, y: number, o?: object) => void;
  ring: (x: number, y: number, o?: object) => void;
  slash: (x: number, y: number, o?: object) => void;
  lines: (x: number, y: number, o?: object) => void;
  ticks: (x: number, y: number, o?: object) => void;
  donut: (x: number, y: number, o?: object) => void;
  kira: (x: number, y: number, o?: object) => void;
  wob: (x: number, y: number, o?: object) => void;
  sfx: (
    w: "don" | "kachi" | "shu" | "pon" | "zuza" | "gogo",
    x: number,
    y: number,
    o?: object,
  ) => void;
  hollow: () => object;
  dotted: () => object;
};

export const getFx = (): FX | null =>
  typeof window === "undefined"
    ? null
    : ((window as unknown as { SakugaFX?: FX }).SakugaFX ?? null);

/** OrbitIQ palette for the effects: paper fill, gold shade, ink line, vermilion accent. */
export function themeFx() {
  const f = getFx();
  if (!f) return;
  Object.assign(f.P, {
    fill: "#fffaf0",
    shade: "#e9c489",
    line: "#0a1020",
    accent: "#e8553a",
    ink: "#0a1020",
    sfx: ["#0a1020", "#fffaf0"],
  });
}

const rnd = (a: number, b: number) => a + Math.random() * (b - a);

/* ── Named reactions (reused by components) ── */
export const react = {
  impact(el: Element, word: "don" | "pon" = "don") {
    const f = getFx();
    if (!f) return;
    const c = f.at(el);
    f.burst(c.x, c.y, { r: Math.min(70, 26 + c.w * 0.18), spikes: 13 });
    f.shards(c.x, c.y, { n: 7, speed: 220, size: 5, arc: Math.PI * 2, grav: 380 });
    f.puff(c.x - c.w / 2, c.y + c.h / 2, { n: 3, size: 10, vx: -30 });
    f.puff(c.x + c.w / 2, c.y + c.h / 2, { n: 3, size: 10, vx: 30 });
    f.sfx(word, c.x + c.w * 0.25, c.y - c.h - 22, { size: word === "don" ? 74 : 54, rot: -0.14 });
  },
  pop(el: Element) {
    const f = getFx();
    if (!f) return;
    const c = f.at(el, 1, 0);
    f.ticks(c.x - 4, c.y + 4, { n: 3, r: 10, len: 12 });
    f.puff(c.x - 6, c.y + 6, { n: 2, size: 7, life: 0.5 });
  },
  swish(el: Element, dir = 1) {
    const f = getFx();
    if (!f) return;
    const c = f.at(el, dir > 0 ? 0 : 1, 0.5);
    f.lines(c.x, c.y, { n: 6, dir: dir > 0 ? Math.PI : 0, len: 54, spread: 20 });
  },
  click(el: Element) {
    const f = getFx();
    if (!f) return;
    const c = f.at(el, 1, 0.5);
    f.ticks(c.x + 2, c.y - 6, { n: 3, r: 8, len: 10, dir: -0.6 });
    f.sfx("kachi", c.x + 26, c.y - 30, { size: 44, ...f.hollow() });
  },
  slashAcross(el: Element) {
    const f = getFx();
    if (!f) return;
    const c = f.at(el);
    f.slash(c.x, c.y + 4, { len: Math.max(90, c.w * 0.9), ang: -0.32, thick: 10, life: 0.45 });
    f.kira(c.x + c.w * 0.4, c.y - c.h * 0.6, { r: 8 });
  },
  card(el: Element, x: number, y: number) {
    const f = getFx();
    if (!f) return;
    f.burst(x, y, { r: 34, spikes: 11, life: 0.3 });
    f.donut(x + 10, y - 10, { r: 16 });
    f.puff(x, y, { n: 3, size: 8 });
  },
  glint(el: Element, fx = 0.85, fy = 0.15) {
    const f = getFx();
    if (!f) return;
    const c = f.at(el, fx, fy);
    f.kira(c.x, c.y, { r: 10 });
  },
  node(el: Element, word = true) {
    const f = getFx();
    if (!f) return;
    const c = f.at(el);
    f.burst(c.x, c.y, { r: 46, spikes: 14 });
    f.ring(c.x, c.y + 4, { rx: 54, ry: 16, life: 0.55 });
    f.shards(c.x, c.y, { n: 6, speed: 170, arc: Math.PI * 2, grav: 300 });
    f.later(220, () => f.kira(c.x + 30, c.y - 28, { r: 11 }));
    if (word) f.sfx("don", c.x + 56, c.y - 54, { size: 60, rot: -0.12 });
  },
  rumble(el: Element) {
    const f = getFx();
    if (!f) return;
    const c = f.at(el, 0.5, 1);
    for (let i = 0; i < 3; i++)
      f.puff(c.x + rnd(-c.w / 3, c.w / 3), c.y, { n: 2, size: 9, vy: -30 });
    f.sfx("gogo", c.x + c.w / 3, c.y - c.h - 10, { size: 60, ...f.dotted() });
  },
  pageTurn(el: Element, dir = 1) {
    const f = getFx();
    if (!f) return;
    const c = f.at(el, 0.5, 0.15);
    f.lines(c.x + dir * c.w * 0.3, c.y + c.h * 2, {
      n: 8,
      dir: dir > 0 ? Math.PI : 0,
      len: 70,
      spread: 60,
    });
    f.sfx("shu", c.x + dir * c.w * 0.28, c.y - 10, { size: 64, ...f.hollow() });
  },
};

/* ── Delegated click reactions across the school site ── */
const RULES: [string, (el: Element, e: MouseEvent) => void][] = [
  [".sc-btn--primary, .sc-apply, .sc-btn--light", (el) => react.impact(el, "don")],
  [".sc-btn--dark", (el) => react.impact(el, "pon")],
  [".sc-btn", (el) => react.pop(el)],
  [".sc-chip, .sc-cats button, [aria-pressed]", (el) => react.click(el)],
  [
    ".sc-faq__q",
    (el) => {
      const f = getFx();
      if (!f) return;
      const c = f.at(el, 1, 0.5);
      f.ring(c.x - 18, c.y, { rx: 26, ry: 8 });
      f.sfx("pon", c.x - 40, c.y - 34, { size: 46, ...f.hollow() });
    },
  ],
  [".sc-nav__trigger, .sc-mobile__toggle", (el) => react.slashAcross(el)],
  [".sc-mega__cat, .sc-mega__link", (el) => react.swish(el, 1)],
  [
    ".sc-iconbtn, .sc-fb__arrow",
    (el) => react.swish(el, el.getAttribute("aria-label")?.match(/prev/i) ? -1 : 1),
  ],
  [
    ".sc-pp__dot, .sc-story__dots button, .sc-mx__tab, .sc-pd-nav a",
    (el) => react.glint(el, 0.5, 0.2),
  ],
  [".sc-link", (el) => react.swish(el, -1)],
  [
    ".sc-pcard, .sc-ncard, .sc-icard, .sc-doc, .sc-pub, .sc-prow, .sc-ecard, .sc-dtw__tile, .sc-sig__card, .sc-lab__card, .sc-divcard",
    (el, e) => react.card(el, e.pageX, e.pageY),
  ],
];

let installed = false;
export function installFx() {
  if (installed || typeof document === "undefined") return;
  installed = true;
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target as Element | null;
      if (!t || !t.closest(".sc-root") || !getFx()) return;
      if (
        t.closest(
          "sakuga-button, sakuga-checkbox, sakuga-tabs, sakuga-radio, sakuga-slider, sakuga-toggle, sakuga-rating, sakuga-input, .stf__parent",
        )
      )
        return; // they react themselves
      for (const [sel, fn] of RULES) {
        const el = t.closest(sel);
        if (el) {
          fn(el, e);
          return;
        }
      }
    },
    true,
  );
  // press squash + impact frame for buttons live in lib/motion.ts
}
