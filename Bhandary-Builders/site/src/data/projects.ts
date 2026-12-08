/**
 * Bhandary Builders project catalogue. Facts (sizes, floors, amenities, RERA, locations)
 * come from bhandarybuilders.com. Prices are indicative pitch figures set for this site
 * and should be confirmed by the sales team before publishing.
 */
export type Status = "Ongoing" | "Ready to occupy";
export type Kind = "Apartment" | "Villament" | "Commercial";

export interface Unit {
  type: string;
  bhk: number; // 0 = commercial
  sqft: number;
  price: number; // INR, indicative
}
export interface Plan {
  src: string;
  title: string;
  note: string;
}
export interface Project {
  slug: string;
  name: string;
  short: string;
  area: string;
  status: Status;
  kind: Kind;
  rera: string;
  tagline: string;
  blurb: string;
  overview: string[];
  image: string;
  accent: string;
  stats: { v: string; k: string }[];
  units: Unit[];
  amenities: string[];
  nearby: { group: string; items: string[] }[];
  plans: Plan[];
  /** Keywords used by the home finder. */
  near: ("school" | "hospital" | "temple" | "highway" | "market" | "sea" | "park" | "business")[];
  /** Position on the stylised Mangalore map, 0-100. */
  map: { x: number; y: number };
  floors: number;
}

const P = (f: string) => `/plans/${f}`;

export const PROJECTS: Project[] = [
  {
    slug: "bhandary-vertica",
    name: "Bhandary Vertica",
    short: "Vertica",
    area: "Kadri Kambala",
    status: "Ongoing",
    kind: "Villament",
    rera: "PRM/KA/RERA/1257/334/PR/220207/004670",
    tagline: "One home on every floor.",
    blurb:
      "Fifty-six floors and forty-one residences, one to a level. Each 4180 sqft, with no shared landing and no neighbour through the wall.",
    overview: [
      "Vertica is a fifty-six floor villament tower at Kadri Kambala with one residence per floor. No shared landing, no corridor, no neighbour through the wall: the lift opens into your own home.",
      "Forty-one apartments of 4180 sqft, plus lower and upper duplexes of 8115 sqft. Floor-to-floor height is eleven feet, and every home takes light and air from all four sides.",
      "Kadri Kambala is a quiet, green pocket of the city with schools, parks, hospitals and shopping close by, the reason the site was chosen before the tower was ever drawn.",
    ],
    image: "/img/vertica.webp",
    accent: "#c39a52",
    stats: [
      { v: "56", k: "Floors" },
      { v: "41", k: "Residences" },
      { v: "4180", k: "sqft per home" },
      { v: "11 ft", k: "Floor to floor" },
    ],
    units: [
      { type: "4 BHK Villament", bhk: 4, sqft: 4180, price: 48_000_000 },
      { type: "5 BHK Duplex", bhk: 5, sqft: 8115, price: 93_000_000 },
    ],
    amenities: [
      "Ozonized swimming pool on the third floor",
      "Gymnasium",
      "World class children's play area",
      "Steam bath and jacuzzi",
      "Jogger's track and cycling bay",
      "Digital gaming zone",
      "RFID lift and video door phone",
      "Landscaped garden with fountain",
      "Digital lock for main door",
      "Intelligent fire detection and suppression",
      "Sensor lighting in common areas",
      "Observation deck",
      "Network booster",
      "Automatic entrance gate",
      "Basketball and shuttle court",
      "Boom-barrier car park access",
      "Spacious entrance lobby",
      "360 degree CCTV coverage",
      "Visitor management system",
      "Bhandary Vertica resident app",
    ],
    nearby: [
      { group: "Family", items: ["Reputed educational institutions", "Parks"] },
      { group: "Care", items: ["Healthcare destinations"] },
      { group: "Everyday", items: ["Shopping malls", "Places of worship"] },
    ],
    plans: [
      { src: P("vertica-typical-floor-display.webp"), title: "Typical floor", note: "4 BHK · 4180 sqft" },
      { src: P("vertica-typical-floor-3d-display.webp"), title: "Typical floor, 3D", note: "4 BHK · 4180 sqft" },
      { src: P("vertica-plan-lower-duplex-display.webp"), title: "Lower duplex", note: "5 BHK · 8115 sqft" },
      { src: P("vertica-plan-lower-duplex-3d-display.webp"), title: "Lower duplex, 3D", note: "5 BHK · 8115 sqft" },
      { src: P("vertica-plan-upper-duplex-display.webp"), title: "Upper duplex", note: "5 BHK · 8115 sqft" },
      { src: P("vertica-plan-upper-duplex-3d-display.webp"), title: "Upper duplex, 3D", note: "5 BHK · 8115 sqft" },
    ],
    near: ["school", "hospital", "park", "market", "temple"],
    map: { x: 58, y: 34 },
    floors: 56,
  },
  {
    slug: "bhandary-canyon",
    name: "Bhandary Canyon",
    short: "Canyon",
    area: "Bejai",
    status: "Ongoing",
    kind: "Apartment",
    rera: "PRM/KA/RERA/1257/334/PR/021222/005499",
    tagline: "A sea view, in the middle of Bejai.",
    blurb:
      "Forty-one homes from 727 to 1622 sqft in the heart of Bejai, with a sea view and three basement levels of parking.",
    overview: [
      "Canyon sits on forty cents in the middle of Bejai: close enough to walk to school, the market and the temple, high enough to see the sea from the upper floors.",
      "Five storeys, forty-one homes, three basement levels of parking. Apartments run from 727 sqft for a compact one-bedroom to 1622 sqft for the largest three-bedroom, so the same building suits a first purchase and a family that has outgrown one.",
    ],
    image: "/img/canyon.webp",
    accent: "#1f5e5b",
    stats: [
      { v: "41", k: "Homes" },
      { v: "727–1622", k: "sqft" },
      { v: "3", k: "Basement levels" },
      { v: "40", k: "Cents of land" },
    ],
    units: [
      { type: "1 BHK", bhk: 1, sqft: 727, price: 5_200_000 },
      { type: "2 BHK", bhk: 2, sqft: 1140, price: 8_200_000 },
      { type: "3 BHK", bhk: 3, sqft: 1622, price: 11_700_000 },
    ],
    amenities: [
      "Double height shuttle court",
      "Gymnasium",
      "Indoor kids gaming zone",
      "Entrance lobby",
      "Multi level car parking",
      "24x7 CCTV surveillance",
      "Reticulated gas connection",
      "High-quality lifts",
    ],
    nearby: [
      { group: "Everyday", items: ["Shopping malls", "Local market", "Places of worship"] },
      { group: "Family", items: ["Educational institutions", "Established residential streets"] },
      { group: "Outlook", items: ["Sea view from upper floors", "Three basement parking levels"] },
    ],
    plans: [
      { src: P("canyon-ground-floor-plan.webp"), title: "Ground floor", note: "6 homes · 727–1604 sqft" },
      { src: P("canyon-plan-firstr-floor.webp"), title: "First floor", note: "1, 2 and 3 BHK" },
      { src: P("canyon-plan-typical-floor-display.webp"), title: "Typical floor", note: "1, 2 and 3 BHK" },
    ],
    near: ["school", "market", "temple", "sea"],
    map: { x: 46, y: 22 },
    floors: 5,
  },
  {
    slug: "bhandary-iniha-business-centre",
    name: "Bhandary Iniha Business Centre",
    short: "Iniha",
    area: "Alake, Kudroli",
    status: "Ready to occupy",
    kind: "Commercial",
    rera: "PRM/KA/RERA/1257/334/PR/191022/005345",
    tagline: "Trade at street level, work above it.",
    blurb:
      "Shopfronts at street level and working floors above, on the Kudroli road at Alake. Lift, parking, power backup and round-the-clock security.",
    overview: [
      "Iniha is finished and trading. Six floors of commercial space on the Kudroli road at Alake: shopfronts at street level where the footfall is, and working floors above them.",
      "The building is planned around the practical things a business runs on: an eight-passenger lift, ample parking, generator backup, security around the clock, and wide granite-floored corridors.",
    ],
    image: "/img/iniha.webp",
    accent: "#b4532a",
    stats: [
      { v: "6", k: "Floors" },
      { v: "8", k: "Passenger lift" },
      { v: "24×7", k: "Power backup" },
      { v: "Ready", k: "To trade" },
    ],
    units: [
      { type: "Street-level shop", bhk: 0, sqft: 320, price: 4_200_000 },
      { type: "Upper-floor shop", bhk: 0, sqft: 480, price: 4_900_000 },
      { type: "Office suite", bhk: 0, sqft: 850, price: 8_100_000 },
    ],
    amenities: [
      "Fully framed RCC structure",
      "Wide corridors with granite flooring",
      "Automatic 8-passenger elevator",
      "Ample car parking with interlock",
      "24x7 security patrol and surveillance",
      "24x7 generator backup",
      "Overhead tank and underground sump",
      "Spacious entrance lobby",
    ],
    nearby: [
      { group: "Trade", items: ["Established retail frontage", "Road-facing visibility"] },
      { group: "Practical", items: ["Ample car parking", "Eight-passenger lift", "Generator backup"] },
      { group: "Security", items: ["On-site patrol", "Surveillance around the clock"] },
    ],
    plans: [
      { src: P("iniha-plan-groundfloor-display.webp"), title: "Ground floor", note: "Shops and outlets" },
      { src: P("iniha-plan-firstfloor-display.webp"), title: "First floor", note: "Shops and outlets" },
      { src: P("iniha-plan-typicalfloor-display.webp"), title: "Typical floor", note: "2nd, 3rd and 4th" },
    ],
    near: ["business", "market", "highway"],
    map: { x: 28, y: 48 },
    floors: 6,
  },
  {
    slug: "patla-garden",
    name: "Patla Garden",
    short: "Patla Garden",
    area: "Dattanagara",
    status: "Ready to occupy",
    kind: "Apartment",
    rera: "PRM/KA/RERA/1257/334/PR/190809/002760",
    tagline: "Move in this month, off the highway.",
    blurb:
      "Finished homes in Dattanagara, a few metres off the national highway, with schools, shopping and places of worship within walking distance.",
    overview: [
      "Patla Garden is finished and occupied. What you walk through is what you buy: no drawings, no waiting, no allowance for what might change on site.",
      "It sits in Dattanagara, a few metres off the national highway, with schools, shopping and places of worship inside walking distance. One, two and three bedroom homes, with multi-level parking, a landscaped garden, addressable fire detection, reticulated gas and CCTV throughout.",
    ],
    image: "/img/patla-garden.webp",
    accent: "#5b7a4a",
    stats: [
      { v: "1–3", k: "BHK" },
      { v: "Ready", k: "To occupy" },
      { v: "10 ft", k: "Slab to slab" },
      { v: "NH", k: "Within metres" },
    ],
    units: [
      { type: "1 BHK", bhk: 1, sqft: 640, price: 3_800_000 },
      { type: "2 BHK", bhk: 2, sqft: 1040, price: 6_100_000 },
      { type: "3 BHK", bhk: 3, sqft: 1440, price: 8_400_000 },
    ],
    amenities: [
      "Multi level car parking",
      "Addressable fire fighting system",
      "CCTV connection",
      "Covered roof top",
      "Entrance lobby",
      "Reticulated gas connection",
      "6 and 8 passenger lifts",
      "24x7 surveillance monitoring",
      "Landscape garden",
    ],
    nearby: [
      { group: "Connections", items: ["National highway within metres"] },
      { group: "Family", items: ["Schools", "Shopping mall"] },
      { group: "Everyday", items: ["Places of worship", "Landscaped garden on site"] },
    ],
    plans: [],
    near: ["highway", "school", "market", "temple"],
    map: { x: 70, y: 64 },
    floors: 8,
  },
  {
    slug: "bhandary-park-inn",
    name: "Bhandary Park-Inn",
    short: "Park-Inn",
    area: "Kadri",
    status: "Ready to occupy",
    kind: "Apartment",
    rera: "PRM/KA/RERA/1257/333/PR/180319/001244",
    tagline: "The amenity deck is already in use.",
    blurb:
      "1, 2 and 3 BHK homes on George Martis Road, Kadri, with a swimming pool, gymnasium, library and meditation room already in use.",
    overview: [
      "Park-Inn stands on George Martis Road in Kadri, handed over and lived in. The amenity deck is not a plan: the pool, the gym, the library and the meditation room are already in use.",
      "One, two and three bedroom homes with a landscaped garden and fountain, a children's play area, a visitors' lounge, multi-level parking and a covered rooftop. Kadri puts the temple, the market, schools and hospitals within a short drive.",
    ],
    image: "/img/park-inn.webp",
    accent: "#7a4b5c",
    stats: [
      { v: "1–3", k: "BHK" },
      { v: "Pool", k: "In use" },
      { v: "Library", k: "With Wi-Fi" },
      { v: "Kadri", k: "George Martis Rd" },
    ],
    units: [
      { type: "1 BHK", bhk: 1, sqft: 690, price: 4_500_000 },
      { type: "2 BHK", bhk: 2, sqft: 1150, price: 7_400_000 },
      { type: "3 BHK", bhk: 3, sqft: 1560, price: 10_000_000 },
    ],
    amenities: [
      "Swimming pool",
      "Gymnasium",
      "Library room with Wi-Fi",
      "Yoga and meditation room",
      "Landscaped garden with fountain",
      "Kids' play area",
      "Visitors' lounge and reception",
      "Multi level car parking",
      "Fire fighting system in car parking",
      "CCTV connection",
      "Covered rooftop",
    ],
    nearby: [
      { group: "Everyday", items: ["Kadri temple", "Market and shopping"] },
      { group: "On site", items: ["Swimming pool", "Gymnasium", "Library with Wi-Fi", "Yoga room"] },
      { group: "Us", items: ["Bhandary sales office, Mallikatte"] },
    ],
    plans: [
      {
        src: "/img/park-inn-site-layout-display.webp",
        title: "Master plan",
        note: "Site layout",
      },
    ],
    near: ["temple", "market", "school", "hospital"],
    map: { x: 52, y: 52 },
    floors: 7,
  },
];

export const projectBySlug = (s: string) => PROJECTS.find((p) => p.slug === s);

export const DELIVERED = [
  "Bhandary Heights",
  "Bhandary Meridian",
  "Bhandary Pacific",
  "Bhandary Garden",
  "Bhandary Vijaya Enclave",
  "Bhandary Solitaire",
  "Bhandary Pavilion",
  "Tasvi Misty",
  "Tasvi Residency",
  "Tasvi Elite",
  "Villa Silver Gate Kulshekar",
  "Silver Gate Kulshekar",
];

export const COMPANY = {
  name: "Bhandary Builders",
  tagline: "Lifestyle…redefined.",
  since: 2003,
  founder: "Lakshmish Bhandary",
  address: ["Ground Floor, Nalapad Building,", "Near Kadri Temple Arch, Kadri, Mallikatte,", "Mangalore 575002"],
  phones: ["+91 88800 06101", "+91 76767 67101", "+91 88804 09101"],
  email: "sales@bhandarybuilders.com",
  whatsapp: "918880006101",
  social: {
    instagram: "https://www.instagram.com/bhandarybuilders/",
    facebook: "https://www.facebook.com/bhandarybuilders",
    youtube: "https://www.youtube.com/@bhandarybuilders",
    x: "https://x.com/BhandaryBuilder",
  },
};

/** Years since founding, so the copy never goes stale. */
export const YEARS = new Date().getFullYear() - COMPANY.since;
const ONES = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
const TENS: Record<number, string> = { 2: "Twenty", 3: "Thirty", 4: "Forty" };
/** "Twenty-three" for 23; falls back to digits outside 20–49. */
export const YEARS_WORD = TENS[Math.floor(YEARS / 10)]
  ? TENS[Math.floor(YEARS / 10)] + (YEARS % 10 ? "-" + ONES[YEARS % 10] : "")
  : String(YEARS);

export const AGENT = { name: "Arjun", role: "Your Bhandary home advisor" };

export const inr = (n: number) => {
  if (n >= 10_000_000) return `₹${(n / 10_000_000).toFixed(n % 10_000_000 === 0 ? 0 : 2)} Cr`;
  if (n >= 100_000) return `₹${(n / 100_000).toFixed(n % 100_000 === 0 ? 0 : 1)} L`;
  return `₹${n.toLocaleString("en-IN")}`;
};
export const tel = (p: string) => `tel:${p.replace(/\s/g, "")}`;
export const wa = (text: string) =>
  `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(text)}`;
