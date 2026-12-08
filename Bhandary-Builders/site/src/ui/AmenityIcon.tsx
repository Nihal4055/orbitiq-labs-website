/**
 * Hand-drawn line illustrations for amenities. Each draws itself in when its parent gets
 * .is-in (stroke-dashoffset on pathLength=1). Matched by keywords in the amenity name.
 */
const P: Record<string, string[]> = {
  pool: ["M8 44c6-4 10-4 16 0s10 4 16 0 10-4 16 0 10 4 16 0", "M8 54c6-4 10-4 16 0s10 4 16 0 10-4 16 0 10 4 16 0", "M24 40V16a6 6 0 0 1 12 0", "M44 40V16a6 6 0 0 1 12 0", "M24 24h20M24 32h20"],
  gym: ["M10 32h52", "M16 22v20M22 18v28M50 18v28M56 22v20", "M6 28v8M66 28v8"],
  kids: ["M12 60L36 14l24 46", "M20 46h32", "M36 14v-4", "M48 60c0-8 4-14 10-14", "M58 46v14"],
  steam: ["M14 50h44v8H14z", "M22 40c-4-6 4-8 0-14s4-8 0-14", "M36 40c-4-6 4-8 0-14s4-8 0-14", "M50 40c-4-6 4-8 0-14s4-8 0-14"],
  track: ["M10 36a26 14 0 1 0 52 0a26 14 0 1 0-52 0", "M18 36a18 7 0 1 0 36 0a18 7 0 1 0-36 0", "M52 20l4-6 6 2"],
  cycle: ["M8 46a10 10 0 1 0 20 0a10 10 0 1 0-20 0", "M44 46a10 10 0 1 0 20 0a10 10 0 1 0-20 0", "M18 46l10-20h14l12 20M28 26l8 20 8-20M24 20h8"],
  game: ["M14 26h44a8 8 0 0 1 8 8v8a8 8 0 0 1-8 8H48l-6-6H30l-6 6H14a8 8 0 0 1-8-8v-8a8 8 0 0 1 8-8z", "M20 38h10M25 33v10", "M46 36h0M52 40h0"],
  lift: ["M18 8h36v56H18z", "M36 8v56", "M26 26l-4 4h8zM46 34l-4-4h8z", "M24 46h0M48 46h0"],
  phone: ["M22 10h28v52H22z", "M28 18h16v14H28z", "M32 44a4 4 0 1 0 8 0a4 4 0 1 0-8 0", "M30 54h12"],
  garden: ["M36 62V30", "M36 40c-12 0-18-8-18-18 10 0 18 6 18 18z", "M36 34c10 0 16-6 16-16-8 0-16 4-16 16z", "M14 62h44"],
  fountain: ["M14 50h44l-4 12H18z", "M36 50V24", "M36 24c-8 0-12 8-14 16M36 24c8 0 12 8 14 16", "M36 18v-6M30 14l6-6 6 6"],
  lock: ["M20 32h32v28H20z", "M26 32v-8a10 10 0 0 1 20 0v8", "M36 42v8", "M28 54h16"],
  fire: ["M36 62c-12 0-18-8-18-18 0-10 8-14 10-24 6 4 8 10 8 14 2-4 4-6 4-10 8 6 14 14 14 22 0 10-6 16-18 16z", "M36 62c-5 0-8-4-8-8 0-5 4-7 6-12 4 4 10 7 10 12 0 5-3 8-8 8z"],
  light: ["M36 10a14 14 0 0 1 8 25v7H28v-7a14 14 0 0 1 8-25z", "M28 48h16M30 54h12", "M10 24h6M56 24h6M16 8l4 4M56 8l-4 4"],
  deck: ["M8 58h56", "M14 58V42h44v16", "M20 42V30M52 42V30", "M8 30h56", "M46 18a6 6 0 1 0 12 0a6 6 0 1 0-12 0", "M24 24l4-8 4 8"],
  wifi: ["M12 30a34 34 0 0 1 48 0", "M20 38a22 22 0 0 1 32 0", "M28 46a10 10 0 0 1 16 0", "M36 54h0"],
  gate: ["M10 62V20M62 62V20", "M10 26h52", "M16 26v36M24 26v36M32 26v36M40 26v36M48 26v36M56 26v36", "M10 20l26-10 26 10"],
  court: ["M10 16h52v40H10z", "M36 16v40", "M36 36a8 8 0 1 0 0 0.1", "M10 28h8v16h-8M62 28h-8v16h8"],
  car: ["M10 44l6-14h40l6 14v10H10z", "M16 30l4-10h32l4 10", "M20 54v6M52 54v6", "M18 44h0M54 44h0"],
  lobby: ["M14 62V24a22 22 0 0 1 44 0v38", "M24 62V30a12 12 0 0 1 24 0v32", "M8 62h56"],
  cctv: ["M10 22l34 10-4 12-34-10z", "M40 40l6 12", "M46 52h16v-24", "M12 36l-2 8"],
  app: ["M22 8h28v56H22z", "M28 18h16M28 26h16M28 34h10", "M33 56h6"],
  gas: ["M24 18h24v6H24z", "M20 24h32v38H20z", "M30 10h12v8H30z", "M30 40c0-4 6-6 6-10 0 4 6 6 6 10a6 6 0 0 1-12 0z"],
  power: ["M40 8L18 40h16l-4 24 22-32H36z"],
  water: ["M36 10c10 14 18 24 18 34a18 18 0 0 1-36 0c0-10 8-20 18-34z", "M28 46a8 8 0 0 0 8 8"],
  book: ["M10 16c10-4 18-4 26 2v44c-8-6-16-6-26-2z", "M62 16c-10-4-18-4-26 2v44c8-6 16-6 26-2z"],
  yoga: ["M36 12a5 5 0 1 0 0.1 0", "M36 22v18", "M22 30l14 6 14-6", "M18 58c6-8 12-12 18-18 6 6 12 10 18 18", "M14 60h44"],
  sofa: ["M10 34v20h52V34", "M16 34v-8a6 6 0 0 1 6-6h28a6 6 0 0 1 6 6v8", "M16 44h40", "M14 54v6M58 54v6"],
  roof: ["M8 34L36 12l28 22", "M16 28v32h40V28", "M30 60V44h12v16"],
  corridor: ["M8 62L28 22h16l20 40", "M28 22V10h16v12", "M20 46h32M16 54h40"],
  frame: ["M12 62V14h48v48", "M12 30h48M12 46h48M28 14v48M44 14v48"],
  shop: ["M10 26l6-14h40l6 14", "M10 26c0 6 8 6 10 0 2 6 10 6 13 0 3 6 10 6 13 0 2 6 10 6 13 0", "M14 30v32h44V30", "M28 62V44h16v18"],
  key: ["M14 36a10 10 0 1 0 20 0a10 10 0 1 0-20 0", "M34 36h28M54 36v8M62 36v6"],
};
const RULES: [RegExp, string][] = [
  [/pool|swim/, "pool"],
  [/gym/, "gym"],
  [/kid|child|play area/, "kids"],
  [/steam|jacuzzi|sauna/, "steam"],
  [/jog|track/, "track"],
  [/cycl/, "cycle"],
  [/gaming|game/, "game"],
  [/lift|elevator/, "lift"],
  [/video door|phone|intercom/, "phone"],
  [/fountain/, "fountain"],
  [/garden|landscape/, "garden"],
  [/lock/, "lock"],
  [/fire/, "fire"],
  [/sensor|lighting/, "light"],
  [/observation|deck/, "deck"],
  [/network|booster|wi-?fi/, "wifi"],
  [/gate/, "gate"],
  [/basketball|shuttle|court/, "court"],
  [/car|parking|boom/, "car"],
  [/lobby|reception|lounge/, "lobby"],
  [/cctv|surveillance|security|camera/, "cctv"],
  [/app/, "app"],
  [/gas/, "gas"],
  [/generator|power|backup/, "power"],
  [/tank|sump|water/, "water"],
  [/library/, "book"],
  [/yoga|meditation/, "yoga"],
  [/visitor/, "sofa"],
  [/roof/, "roof"],
  [/corridor|granite/, "corridor"],
  [/rcc|structure|frame/, "frame"],
];
export const iconFor = (name: string) => RULES.find(([re]) => re.test(name.toLowerCase()))?.[1] ?? "key";
/* hand-written labels where trimming words would read badly */
const LABELS: Record<string, string> = {
  "steam bath and jacuzzi": "Steam & jacuzzi",
  "jogger's track and cycling bay": "Jogging & cycling",
  "rfid lift and video door phone": "RFID lift & video phone",
  "intelligent fire detection and suppression": "Fire safety",
  "basketball and shuttle court": "Basketball & shuttle",
  "boom-barrier car park access": "Boom-barrier parking",
  "visitor management system": "Visitor desk",
  "bhandary vertica resident app": "Resident app",
  "double height shuttle court": "Shuttle court",
  "indoor kids gaming zone": "Kids' gaming zone",
  "multi level car parking": "Multi-level parking",
  "reticulated gas connection": "Piped gas",
  "high-quality lifts": "Lifts",
  "overhead tank and underground sump": "Water storage",
  "addressable fire fighting system": "Fire fighting",
  "6 and 8 passenger lifts": "6 & 8 seat lifts",
  "24x7 surveillance monitoring": "24x7 surveillance",
  "24x7 security patrol and surveillance": "24x7 security",
  "yoga and meditation room": "Yoga room",
  "visitors' lounge and reception": "Visitors' lounge",
  "fire fighting system in car parking": "Fire fighting",
  "360 degree cctv coverage": "360° CCTV",
};
/** Short label for an amenity. */
export const shortName = (name: string) =>
  LABELS[name.toLowerCase()] ??
  name
    .replace(/\b(world class|ozonized|spacious|automatic|intelligent|high-quality|fully framed|digital lock for main door|on the third floor|in common areas|in car parking|with wi-?fi|and)\b/gi, (m) =>
      /digital lock/i.test(m) ? "Digital lock" : "",
    )
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .slice(0, 3)
    .join(" ")
    .replace(/(\s+(with|for|of|the|in|at|to|on|&|a))+$/i, "")
    .replace(/^./, (c) => c.toUpperCase());

export function AmenityIcon({ name, className = "" }: { name: string; className?: string }) {
  const k = iconFor(name);
  return (
    <svg viewBox="0 0 72 72" className={`amic ${className}`} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {P[k].map((d, i) => (
        <path key={i} d={d} pathLength={1} style={{ transitionDelay: `${i * 120}ms` }} />
      ))}
    </svg>
  );
}
