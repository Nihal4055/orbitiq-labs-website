/**
 * Synthetic, pitch-ready figures: inventory, price history, progress, footfall, deck use.
 * Deterministic (seeded) so every render shows the same numbers. Replace with live data
 * from the sales team before launch. See IMAGE_GUIDE.md.
 */
import { PROJECTS, type Project, type Unit } from "./projects";

const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};
const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483647, 7);

export type UnitState = "sold" | "held" | "open";
export interface Flat {
  id: string; // e.g. C-302
  floor: number; // 0 = ground
  col: number;
  u: Unit;
  price: number;
  state: UnitState;
  facing: "Sea" | "Garden" | "City" | "Street" | "Hills";
}

const SHAPE: Record<string, { floors: number; cols: number; code: string; sold: number }> = {
  "bhandary-vertica": { floors: 41, cols: 1, code: "V", sold: 0.71 },
  "bhandary-canyon": { floors: 5, cols: 8, code: "C", sold: 0.68 },
  "bhandary-iniha-business-centre": { floors: 6, cols: 5, code: "I", sold: 0.83 },
  "patla-garden": { floors: 8, cols: 6, code: "P", sold: 0.9 },
  "bhandary-park-inn": { floors: 7, cols: 6, code: "K", sold: 0.93 },
};

const cache = new Map<string, Flat[]>();
export function inventory(p: Project): Flat[] {
  const hit = cache.get(p.slug);
  if (hit) return hit;
  const s = SHAPE[p.slug];
  const rnd = seeded(hash(p.slug));
  const out: Flat[] = [];
  const facings: Flat["facing"][] = p.near.includes("sea") ? ["Sea", "City", "Garden", "Sea"] : p.kind === "Commercial" ? ["Street", "City"] : ["Garden", "City", "Hills"];
  for (let f = 0; f < s.floors; f++)
    for (let c = 0; c < s.cols; c++) {
      let u: Unit;
      if (p.slug === "bhandary-vertica") u = f >= s.floors - 4 ? p.units[1] : p.units[0];
      else if (p.kind === "Commercial") u = f === 0 ? p.units[0] : c === 0 || c === s.cols - 1 ? p.units[2] : p.units[1];
      else u = p.units[(c + (c > s.cols / 2 ? 1 : 0)) % p.units.length];
      const prem = p.slug === "bhandary-vertica" ? 0.006 : 0.012;
      const price = Math.round((u.price * (1 + f * prem)) / 50000) * 50000;
      // lower floors sell first, a little noise on top
      const bias = s.sold + (0.5 - f / Math.max(1, s.floors - 1)) * 0.25;
      const r = rnd();
      const state: UnitState = r < bias ? "sold" : r < bias + 0.07 ? "held" : "open";
      out.push({
        id: `${s.code}-${f === 0 ? "G" : f}${String(c + 1).padStart(2, "0")}`,
        floor: f,
        col: c,
        u,
        price,
        state,
        facing: facings[(c + f) % facings.length],
      });
    }
  cache.set(p.slug, out);
  return out;
}
export const shapeOf = (p: Project) => SHAPE[p.slug];
export const allOpen = () => PROJECTS.flatMap((p) => inventory(p).filter((f) => f.state === "open").map((f) => ({ ...f, p })));

/** Average ₹/sqft in the micro-market, 2019 → 2026, plus a dashed projection to 2029. */
const BASE_RATE: Record<string, number> = {
  "bhandary-vertica": 7600,
  "bhandary-canyon": 5100,
  "bhandary-iniha-business-centre": 9200,
  "patla-garden": 4100,
  "bhandary-park-inn": 4800,
};
export function priceHistory(p: Project) {
  const rnd = seeded(hash(p.slug) + 3);
  const years = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029];
  let v = BASE_RATE[p.slug];
  return years.map((y, i) => {
    if (i) v *= y === 2020 ? 0.99 : 1.045 + rnd() * 0.05;
    return { y, v: Math.round(v / 10) * 10, proj: y > 2026 };
  });
}

export interface Progress {
  pct: number;
  steps: { k: string; when: string; done: number }[];
  handover: string;
}
export function progress(p: Project): Progress {
  if (p.status !== "Ongoing")
    return {
      pct: 100,
      handover: p.slug === "patla-garden" ? "Handed over 2021" : p.slug === "bhandary-park-inn" ? "Handed over 2018" : "Trading since 2022",
      steps: [
        { k: "Foundation", when: "Done", done: 1 },
        { k: "Structure", when: "Done", done: 1 },
        { k: "Facade", when: "Done", done: 1 },
        { k: "Interiors", when: "Done", done: 1 },
        { k: "Handover", when: "Done", done: 1 },
      ],
    };
  const v = p.slug === "bhandary-vertica";
  return {
    pct: v ? 64 : 78,
    handover: v ? "Handover Dec 2028" : "Handover Jun 2027",
    steps: [
      { k: "Foundation", when: v ? "2022" : "2023", done: 1 },
      { k: v ? "Structure · floor 38 of 56" : "Structure", when: v ? "Now" : "2025", done: v ? 0.68 : 1 },
      { k: "Facade", when: v ? "2027" : "Now", done: v ? 0.1 : 0.55 },
      { k: "Interiors", when: v ? "2028" : "2026", done: v ? 0 : 0.15 },
      { k: "Handover", when: v ? "Dec 2028" : "Jun 2027", done: 0 },
    ],
  };
}

/** A few live-feeling pulse figures per project. */
export function pulse(p: Project) {
  const inv = inventory(p);
  const sold = inv.filter((f) => f.state === "sold").length;
  const open = inv.filter((f) => f.state === "open").length;
  const held = inv.filter((f) => f.state === "held").length;
  const hist = priceHistory(p);
  const now = hist.find((h) => h.y === 2026)!.v;
  const growth = Math.round(((now - hist[0].v) / hist[0].v) * 100);
  const rnd = seeded(hash(p.slug) + 9);
  return {
    total: inv.length,
    sold,
    open,
    held,
    soldPct: Math.round((sold / inv.length) * 100),
    rate: now,
    growth,
    visitsWeek: 18 + Math.round(rnd() * 30),
    families: p.status === "Ongoing" ? 0 : Math.round(sold * 3.4),
    rentYield: p.kind === "Commercial" ? 7.8 : 3.1 + Math.round(rnd() * 8) / 10,
  };
}

/** Home-page ticker lines. */
export const TICKER = [
  "Vertica · floor 38 reserved this morning",
  "Canyon · 3 BHK sea-side, 4 left on the top floor",
  "6 site visits booked today",
  "Patla Garden · keys handed over on Saturday",
  "Iniha · street-level shop leased to a pharmacy",
  "Park-Inn · pool open 6 am to 9 pm",
  "Next guided tour · 4:30 pm from the Kadri office",
  "Vertica structure · 38 of 56 floors cast",
];

/** Iniha: shop bays and street figures. */
export const SHOPS = [
  { k: "Café", sub: "Open 7 am – 11 pm", icon: "cup", footfall: 640 },
  { k: "Pharmacy", sub: "Leased · 9-year term", icon: "cross", footfall: 520 },
  { k: "Bank ATM", sub: "24 × 7", icon: "atm", footfall: 410 },
  { k: "Optician", sub: "Leased 2025", icon: "eye", footfall: 180 },
  { k: "Available", sub: "320 sqft · street front", icon: "key", footfall: 0 },
];

/** Park-Inn: a day on the amenity deck (hour → what's on, how busy 0-1). */
export const DECK = [
  { h: 6, k: "Yoga on the deck", img: "/photos/yoga-home.webp", busy: 0.55 },
  { h: 7, k: "Morning laps", img: "/photos/sea-boat.webp", busy: 0.8 },
  { h: 10, k: "Library hours", img: "/photos/family-reading.webp", busy: 0.35 },
  { h: 16, k: "Kids' play area", img: "/photos/family-floor.webp", busy: 0.9 },
  { h: 18, k: "Fountain garden", img: "/photos/garden-lawn.webp", busy: 0.7 },
  { h: 20, k: "Rooftop evenings", img: "/photos/sea-gold.webp", busy: 0.6 },
];
/** 24 hourly occupancy values for the deck clock ring. */
export const DECK_BUSY = Array.from({ length: 24 }, (_, h) => {
  const m = Math.exp(-((h - 7) ** 2) / 3) * 0.85 + Math.exp(-((h - 17.5) ** 2) / 5) * 0.95 + Math.exp(-((h - 11) ** 2) / 6) * 0.3;
  return h < 5 || h > 22 ? 0.04 : Math.min(1, 0.08 + m);
});
