import type { Status } from "./types";

/**
 * Technology partnerships, grants, expert collaboration, achievements and milestones.
 */
export interface Recognition {
  id: string;
  title: string;
  organisation: string;
  date?: string;
  description: string;
  logo?: string;
  evidenceUrl?: string;
  status: Status;
}
const LG = "/school/logos";
/** Technology partnerships, programme memberships and grants of OrbitIQ Labs. */
export const PARTNERSHIPS: Recognition[] = [
  {
    id: "e2b",
    title: "US$20,000 credit grant",
    organisation: "E2B for Startups",
    description: "A US$20,000 grant in credits from E2B for the secure sandboxes OrbitIQ Labs’ agentic systems run code in.",
    logo: `${LG}/e2b.svg`,
    status: "verified",
  },
  {
    id: "nvidia",
    title: "Accepted into NVIDIA Inception",
    organisation: "NVIDIA",
    description: "OrbitIQ Labs is a member of NVIDIA Inception, NVIDIA’s programme for AI startups.",
    logo: `${LG}/nvidia-inception.png`,
    status: "verified",
  },
  {
    id: "deepgram",
    title: "Startup credits",
    organisation: "Deepgram",
    description: "Speech-AI credits from Deepgram for voice features across OrbitIQ Labs’ systems.",
    logo: `${LG}/deepgram.svg`,
    status: "verified",
  },
  {
    id: "microsoft",
    title: "Microsoft for Startups",
    organisation: "Microsoft",
    description: "Programme support from Microsoft for Startups.",
    logo: `${LG}/microsoft-startups.png`,
    status: "verified",
  },
  {
    id: "mongodb",
    title: "MongoDB for Startups",
    organisation: "MongoDB",
    description: "Programme support from MongoDB for Startups.",
    logo: `${LG}/mongodb-color.png`,
    status: "verified",
  },
];
/** Experts the school's curriculum was designed with. */
export const AFFILIATIONS: Recognition[] = [
  {
    id: "experts",
    title: "Curriculum designed with industry experts",
    organisation: "Deloitte · Amazon Web Services · Wipfli · Illinois Tech",
    description: "Programmes were designed in collaboration with experts from Deloitte, Amazon Web Services, Wipfli and Illinois Tech.",
    status: "verified",
  },
];
export const PROGRAMME_RECOGNITION: Recognition[] = [];
export const AWARDS: Recognition[] = [
  {
    id: "morbius-benchmark",
    title: "Morbius outperforms Claude for Science",
    organisation: "OrbitIQ Labs · internal benchmarking",
    description: "In OrbitIQ Labs’ internal benchmarking on scientific research tasks, Morbius outperformed Claude for Science.",
    logo: "/school/systems/morbius.png",
    status: "verified",
  },
];
export const ACADEMIC_ADVISORY: { name: string; role: string; status: Status }[] = [];
/** Milestones of OrbitIQ Labs and the school. */
export const MILESTONES: {
  label: string;
  title: string;
  body: string;
  logo?: string;
  status: Status;
}[] = [
  {
    label: "Parent organisation",
    title: "OrbitIQ Labs builds infrastructure for autonomous science",
    body: "OrbitIQ Labs builds AI systems for scientific discovery: Morbius (Live), Prometheus and Parallax (In Beta) and Project Aethel (Under Development).",
    status: "verified",
  },
  {
    label: "Grant",
    title: "E2B awards OrbitIQ Labs US$20,000 in credits",
    body: "A US$20,000 credit grant from E2B for Startups supports the secure sandboxes behind OrbitIQ Labs’ agentic research systems.",
    logo: `${LG}/e2b.svg`,
    status: "verified",
  },
  {
    label: "Programme",
    title: "Accepted into NVIDIA Inception",
    body: "OrbitIQ Labs joins NVIDIA Inception, NVIDIA’s programme for AI startups, alongside support from Microsoft for Startups and MongoDB for Startups.",
    logo: `${LG}/nvidia-inception.png`,
    status: "verified",
  },
  {
    label: "Credits",
    title: "Startup credits from Deepgram",
    body: "Deepgram credits power speech and voice features across OrbitIQ Labs’ systems.",
    logo: `${LG}/deepgram.svg`,
    status: "verified",
  },
  {
    label: "Research result",
    title: "Morbius outperforms Claude for Science",
    body: "In internal benchmarking on scientific research tasks, Morbius, the OrbitIQ Labs AI Co-Scientist, outperformed Claude for Science.",
    logo: "/school/systems/morbius.png",
    status: "verified",
  },
  {
    label: "The school",
    title: "Founding-cohort applications open",
    body: "OrbitIQ Labs School of Applied Intelligence & Research opens five divisions and 15 programmes, each with live industry-partner projects.",
    status: "verified",
  },
];
export const INDUSTRIES_SERVED = [
  "Banking and finance",
  "Healthcare and life sciences",
  "Manufacturing",
  "Energy and utilities",
  "Agriculture",
  "Education",
  "Logistics",
  "Government and public services",
  "Research institutions",
  "Technology companies",
];

export const ENTERPRISE_OFFERINGS = [
  {
    id: "enterprise-learning",
    title: "Enterprise Learning",
    body: "Structured capability programmes for teams and functions.",
  },
  {
    id: "ai-leadership",
    title: "AI Leadership",
    body: "Programmes that give leaders an accurate model of AI and the judgement to direct it.",
  },
  {
    id: "ai-business",
    title: "AI for Business",
    body: "Practical AI adoption for managers across functions.",
  },
  {
    id: "technical-teams",
    title: "Technical Team Development",
    body: "Hands-on engineering programmes for software and data teams.",
  },
  {
    id: "scientific-ai",
    title: "Scientific AI for R&D",
    body: "AI for research organisations, grounded in OrbitIQ Labs’ discovery systems.",
  },
  {
    id: "responsible-ai",
    title: "Responsible AI",
    body: "Governance, risk and compliance for AI systems.",
  },
  {
    id: "data-intelligence",
    title: "Data Intelligence",
    body: "Analytics and decision intelligence for data-literate organisations.",
  },
  {
    id: "workshops",
    title: "Corporate Workshops",
    body: "Focused one- to three-day workshops on a defined topic.",
  },
  {
    id: "custom",
    title: "Customised Learning Programmes",
    body: "Programmes designed around your teams, data and objectives.",
  },
  {
    id: "institutional",
    title: "Institutional Partnerships",
    body: "Collaboration with universities and institutions, subject to formal agreement.",
  },
];

/* ───────────────────────── Homepage hero: support & expert collaboration ───────────────────────── */
/**
 * Supplied by the founder. Keep this list to programmes the company is
 * actually enrolled in, and follow each brand's logo-usage guidelines.
 * Logos are transparent files in /public/school/logos/.
 */
export interface Partner {
  name: string;
  logo: string;
  /** colour: full-colour lockup · badge: brand tile (keeps its own background) · white: monochrome, rendered white */
  mode: "colour" | "badge" | "white";
  /** Text shown beside icon-only marks. */
  note?: string;
  /** Visual height tweak (px). */
  h?: number;
}
const L = "/school/logos";
export const SUPPORT_PROGRAMMES: Partner[] = [
  { name: "NVIDIA Inception Program", logo: `${L}/nvidia-inception.png`, mode: "badge", h: 42 },
  { name: "Microsoft for Startups", logo: `${L}/microsoft-startups.png`, mode: "badge", h: 42 },
  { name: "MongoDB for Startups", logo: `${L}/mongodb-color.png`, mode: "colour", h: 52 },
  { name: "E2B for Startups", logo: `${L}/e2b.svg`, mode: "white", note: "for Startups", h: 20 },
  { name: "Sarvam", logo: `${L}/sarvam.png`, mode: "white", note: "Sarvam", h: 28 },
  { name: "Deepgram", logo: `${L}/deepgram.svg`, mode: "white", note: "Deepgram", h: 24 },
  { name: "Claude", logo: `${L}/claude-color.png`, mode: "colour", h: 30 },
  { name: "Notion", logo: `${L}/notion.svg`, mode: "white", note: "Notion", h: 24 },
];
export const EXPERT_COLLABORATORS: Partner[] = [
  { name: "Deloitte", logo: `${L}/deloitte-badge.png`, mode: "badge", h: 40 },
  { name: "Amazon Web Services", logo: `${L}/aws-badge.svg`, mode: "badge", h: 40 },
  { name: "Wipfli", logo: `${L}/wipfli-badge.png`, mode: "badge", h: 40 },
  { name: "Illinois Tech", logo: `${L}/illinoistech-badge.png`, mode: "badge", h: 52 },
];
