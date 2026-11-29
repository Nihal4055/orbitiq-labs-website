import { resolveSlot, slotImage, type Ratio, type SlotDef } from "./slots";

/**
 * Central image registry.
 *
 * Real OrbitIQ photographs (office, founder, hero) have a `src` and render as-is.
 * Every other entry is a SLOT: it renders a labelled placeholder until a file named
 * `<slot>.jpg` is added to src/school/assets/slots/. A slot file also overrides `src`.
 */
const S = "/school/images";
const P = "/paintings";

export const LOGO = {
  src: `${S}/logo-trim.png`,
  full: `${S}/logo.png`,
  alt: "OrbitIQ Labs — School of Applied Intelligence & Research. Developing Minds. Defining New Frontiers.",
  width: 1093,
  height: 260,
};

export interface MediaEntry {
  alt: string;
  position?: string;
  src?: string;
  slot: string;
  title: string;
  brief: string;
  ratio: Ratio;
  where: string;
}

const m = (e: MediaEntry) => e;

export const media = {
  /* ── Real OrbitIQ photographs ── */
  hero: m({
    src: `${S}/hero-2560.jpg`,
    slot: "home-hero",
    alt: "",
    position: "62% 40%",
    title: "Homepage hero",
    brief:
      "Cinematic, warm-lit image of a researcher at work. Subject on the right, darker negative space on the left for the headline.",
    ratio: "21:9",
    where: "Homepage hero",
  }),
  workspace1: m({
    src: `${S}/workspace1.png`,
    slot: "office-workspace-1",
    alt: "Open-plan workstations at the OrbitIQ Labs office",
    position: "50% 55%",
    title: "Office · workspace 1",
    brief: "OrbitIQ Labs office photograph (supplied).",
    ratio: "9:16",
    where: "Filmstrip, DeepTech sections",
  }),
  workspace2: m({
    src: `${S}/workspace2.png`,
    slot: "office-workspace-2",
    alt: "A second view of the OrbitIQ Labs engineering workspace",
    position: "50% 50%",
    title: "Office · workspace 2",
    brief: "OrbitIQ Labs office photograph (supplied).",
    ratio: "9:16",
    where: "Filmstrip, Learning",
  }),
  ceoCabin: m({
    src: `${S}/ceocabin.png`,
    slot: "office-cabin",
    alt: "The executive cabin at the OrbitIQ Labs office",
    position: "50% 50%",
    title: "Office · executive cabin",
    brief: "OrbitIQ Labs office photograph (supplied).",
    ratio: "9:16",
    where: "Filmstrip, Contact",
  }),
  cafe: m({
    src: `${S}/cafe.png`,
    slot: "office-cafe",
    alt: "The café and break area at the OrbitIQ Labs office",
    position: "50% 55%",
    title: "Office · café",
    brief: "OrbitIQ Labs office photograph (supplied).",
    ratio: "9:16",
    where: "Filmstrip",
  }),
  closing: m({
    src: `${S}/last.jpg`,
    slot: "closing-band",
    alt: "Two OrbitIQ team members talking over coffee beneath the OrbitIQ Labs wall",
    position: "50% 38%",
    title: "Closing call to action",
    brief: "Supplied photograph (last.jpg) behind 'Begin building what comes next'.",
    ratio: "16:9",
    where: "Home · closing band",
  }),
  logoWall: m({
    src: `${S}/wallwithlogo.png`,
    slot: "office-logo-wall",
    alt: "The OrbitIQ Labs branded wall in the company office",
    position: "50% 45%",
    title: "Office · logo wall",
    brief: "OrbitIQ Labs office photograph (supplied).",
    ratio: "4:3",
    where: "Filmstrip, About, Admissions",
  }),
  founderLecture: m({
    src: `${S}/founder-lecture.jpg`,
    slot: "founder-lecture",
    alt: "Shetty Nihal Naveen presenting research at an academic conference",
    position: "60% 50%",
    title: "Founder lecturing",
    brief: "founder.png — the founder speaking at a conference.",
    ratio: "3:2",
    where: "Founder, Conferences",
  }),
  founderStage: m({
    src: `${P}/youtube-preview.png`,
    slot: "founder-stage",
    alt: "Shetty Nihal Naveen speaking at a podium during a conference session",
    position: "62% 40%",
    title: "Founder at podium",
    brief: "Founder on stage, wide shot.",
    ratio: "16:9",
    where: "Founder feature",
  }),
  founderPortrait: m({
    src: `${P}/nihal.jpg`,
    slot: "founder-portrait",
    alt: "Portrait of Shetty Nihal Naveen, Founder & Chief Scientist, OrbitIQ Labs",
    position: "50% 30%",
    title: "Founder portrait",
    brief: "Founder portrait, head and shoulders.",
    ratio: "4:5",
    where: "Faculty, Founder",
  }),

  /* ── Section-specific images (supplied) ── */
  news1: m({
    slot: "news1",
    alt: "Newspaper-style front page announcing the school launch",
    position: "50% 30%",
    title: "News · school launch",
    brief: "Supplied illustration for the 'Introducing the school' article.",
    ratio: "16:9",
    where: "Home · News & media (1)",
  }),
  news2: m({
    slot: "news2",
    alt: "Illustration of a learner connecting ideas across a path of documents and charts",
    position: "50% 50%",
    title: "News · five divisions",
    brief: "Supplied illustration for the five-divisions article.",
    ratio: "16:9",
    where: "Home · News & media (2)",
  }),
  news3: m({
    slot: "news3",
    alt: "Illustration of a learner writing while a robotic hand points at the page",
    position: "50% 40%",
    title: "News · starting online",
    brief: "Supplied illustration for the 'starting online' article.",
    ratio: "16:9",
    where: "Home · News & media (3)",
  }),
  communityLarge: m({
    slot: "sc1",
    alt: "OrbitIQ learners working together at laptops in the office",
    position: "50% 45%",
    title: "Student community · large",
    brief: "Large image in the homepage “A campus made of people” block.",
    ratio: "16:9",
    where: "Home · Student community (large)",
  }),
  communitySmall: m({
    slot: "sc2",
    alt: "Two learners in conversation in the OrbitIQ lounge",
    position: "50% 50%",
    title: "Student community · small",
    brief: "Small overlapping image in the homepage “A campus made of people” block.",
    ratio: "4:3",
    where: "Home · Student community (small)",
  }),
  journeyLearn: m({
    slot: "learn",
    alt: "A learner studying with a laptop and notes at the OrbitIQ office",
    position: "50% 35%",
    title: "Journey · Learn",
    brief: "Learn stage of the Learn → Experiment → Build → Apply → Present timeline.",
    ratio: "3:4",
    where: "Home & Learning · timeline step 1",
  }),
  journeyExperiment: m({
    slot: "experiment",
    alt: "A learner experimenting with a VR headset among electronic equipment",
    position: "50% 50%",
    title: "Journey · Experiment",
    brief: "Experiment stage of the timeline.",
    ratio: "3:4",
    where: "Home & Learning · timeline step 2",
  }),
  journeyBuild: m({
    slot: "build",
    alt: "Learners assembling and testing a hardware prototype",
    position: "50% 40%",
    title: "Journey · Build",
    brief: "Build stage of the timeline.",
    ratio: "3:4",
    where: "Home & Learning · timeline step 3",
  }),
  journeyApply: m({
    slot: "apply",
    alt: "A learner explaining an agentic AI architecture on a whiteboard",
    position: "55% 40%",
    title: "Journey · Apply",
    brief: "Apply stage of the timeline.",
    ratio: "3:4",
    where: "Home & Learning · timeline step 4",
  }),
  journeyPresent: m({
    slot: "present",
    alt: "A learner presenting their work to an audience",
    position: "50% 35%",
    title: "Journey · Present",
    brief: "Present stage of the timeline.",
    ratio: "3:4",
    where: "Home & Learning · timeline step 5",
  }),
  deeptechPreview: m({
    slot: "top_preview",
    alt: "The OrbitIQ Labs team at work in the engineering space",
    position: "50% 45%",
    title: "DeepTech integration",
    brief: "Supplied image for the DeepTech integration section.",
    ratio: "16:9",
    where: "Home · DeepTech integration",
  }),
  researchInterdisciplinary: m({
    slot: "interdisciplinary",
    alt: "Medical research notes, laboratory models and a red pen on a desk",
    position: "50% 50%",
    title: "Research · Interdisciplinary",
    brief: "Interdisciplinary Research card.",
    ratio: "3:4",
    where: "Home & Research · Interdisciplinary Research",
  }),
  researchMethodology: m({
    slot: "research_methodology",
    alt: "Handwritten research notes and charts with a magnifying glass",
    position: "50% 50%",
    title: "Research · Methodology",
    brief: "Research Methodology card.",
    ratio: "3:4",
    where: "Home & Research · Research Methodology",
  }),

  /* ── Thematic slots (placeholders until supplied) ── */
  orrery: m({
    slot: "theme-discovery",
    alt: "Students exploring science",
    title: "Young learners discovering science",
    brief:
      "School learners on a video call or at a desk building a simple experiment or circuit. Curious, bright, natural light.",
    ratio: "4:3",
    where: "FutureLab division, Science programme",
  }),
  chalkboard: m({
    slot: "theme-mathematics",
    alt: "Mathematics and scientific computing",
    title: "Mathematics & scientific computing",
    brief:
      "Close-up of a hand writing equations on glass or a whiteboard, or a screen with simulation code and plots. Dark, moody, high contrast.",
    ratio: "4:3",
    where: "Research, Scientific Computing programmes, Learning",
  }),
  multimodal: m({
    slot: "theme-life-sciences",
    alt: "Computational life sciences",
    title: "Computational life sciences",
    brief:
      "Scientist viewing protein structures or genomic data on large monitors; or lab glassware with data overlay. Blue/teal tones.",
    ratio: "4:3",
    where: "Undergraduate division, Life Sciences programmes",
  }),
  moe: m({
    slot: "theme-ai-engineering",
    alt: "AI engineering",
    title: "AI & machine-learning engineering",
    brief:
      "Learner coding a neural network: monitors with training curves, notebook and code. Shot over the shoulder, cinematic.",
    ratio: "4:3",
    where: "AI programmes, Graduate division, societies",
  }),
  reasoningLoop: m({
    slot: "theme-research-loop",
    alt: "Agentic AI research",
    title: "Agentic AI for research",
    brief:
      "A researcher with an AI assistant on screen (e.g. Morbius UI) reading papers and evidence graphs. Calm, focused.",
    ratio: "4:3",
    where: "AI for Scientific Research, Learning, Events",
  }),
  pipeline: m({
    slot: "theme-software",
    alt: "Software engineering",
    title: "Software engineering team",
    brief:
      "Two or three people reviewing code together on a large screen, sticky notes, architecture diagram on a whiteboard.",
    ratio: "4:3",
    where: "Software programmes, Enterprise, societies",
  }),
  depthBreadth: m({
    slot: "theme-pre-university",
    alt: "Pre-university learners",
    title: "Pre-university learners",
    brief:
      "Class 11–12 students in an online session or study group, laptops open, mid-discussion. Ages 16–18.",
    ratio: "4:3",
    where: "Frontier Launchpad, Research Methodology",
  }),
  crossDisciplinary: m({
    slot: "theme-design",
    alt: "Design and creative technology",
    title: "Design & creative technology",
    brief:
      "Learner sketching UI wireframes or creating generative art on a tablet; colourful, creative desk.",
    ratio: "4:3",
    where: "Design programmes, Research",
  }),
  layers: m({
    slot: "theme-earth",
    alt: "Earth observation and geospatial science",
    title: "Earth observation & geospatial",
    brief:
      "Satellite imagery or GIS maps on screen; or a drone view of Indian farmland/coastline. Earthy greens and blues.",
    ratio: "4:3",
    where: "Geospatial programmes, Applied Sciences",
  }),
  roboticLab: m({
    slot: "theme-robotics",
    alt: "Robotics and autonomous systems",
    title: "Robotics & autonomous systems",
    brief:
      "Robot arm or small rover on a desk with a learner programming it; or ROS simulation on screen.",
    ratio: "4:3",
    where: "Robotics programmes, Learning",
  }),
  causal: m({
    slot: "theme-finance",
    alt: "Finance and analytics",
    title: "Business analytics & fintech",
    brief:
      "Analyst with financial dashboards, charts and spreadsheets across monitors. Clean, corporate, warm light.",
    ratio: "4:3",
    where: "Business, Fintech and Analytics programmes",
  }),
  collaboration: m({
    slot: "theme-cohort",
    alt: "Online cohort collaborating",
    title: "Online cohort collaboration",
    brief:
      "Screen capture style: a video call grid of diverse learners collaborating, or a learner at home on a call with peers.",
    ratio: "16:9",
    where: "Student Life, Psychology & Design programme",
  }),
  publications: m({
    slot: "theme-writing",
    alt: "Research writing and publishing",
    title: "Research writing & publishing",
    brief: "Printed papers with annotations, a manuscript on a laptop, journals on a desk.",
    ratio: "4:3",
    where: "Scientific Writing programme, societies",
  }),
  globalNetwork: m({
    slot: "theme-conference-audience",
    alt: "Conference audience",
    title: "International conference audience",
    brief: "Wide shot of an academic conference hall with an audience and a presenter on stage.",
    ratio: "16:9",
    where: "Conferences, Frontier Signals",
  }),
  pathway: m({
    slot: "theme-careers",
    alt: "Careers and professional growth",
    title: "Career & professional growth",
    brief:
      "Young professional presenting a project portfolio to a mentor, or a mock technical interview.",
    ratio: "4:3",
    where: "Careers, Business programmes, Admissions menu",
  }),
  athenaeum: m({
    slot: "theme-forum",
    alt: "Frontier Forum",
    title: "Frontier Forum talk",
    brief: "Speaker in conversation with a panel; or audience asking questions. Warm stage light.",
    ratio: "16:9",
    where: "Events, Student Life",
  }),
  hall: m({
    slot: "theme-documents",
    alt: "Institutional documents",
    title: "Institutional documents",
    brief: "Flat lay of a printed prospectus, brochure and notebook with the OrbitIQ logo.",
    ratio: "16:9",
    where: "Reports, Disclosures, Recognition",
  }),
  scholar: m({
    slot: "theme-editorial",
    alt: "Editorial and magazine",
    title: "Editorial / magazine",
    brief: "Someone reading a magazine or tablet edition in a quiet, warm setting.",
    ratio: "4:3",
    where: "Publications",
  }),
  mentors: m({
    slot: "theme-mentorship",
    alt: "Mentorship",
    title: "Mentor and learner",
    brief: "A mentor reviewing a learner's code or notebook with them, side-by-side or over video.",
    ratio: "4:3",
    where: "Faculty, Careers, Learning",
  }),
  torch: m({
    slot: "theme-initiatives",
    alt: "New initiatives",
    title: "New initiatives",
    brief: "Abstract: a single bright light/spark in the dark, or a launch moment.",
    ratio: "4:3",
    where: "About menu",
  }),
  thread: m({
    slot: "theme-abstract",
    alt: "Abstract",
    title: "Abstract texture",
    brief: "Abstract dark texture with a fine golden line.",
    ratio: "4:3",
    where: "Spare",
  }),
  aegis: m({
    slot: "theme-governance",
    alt: "Responsible AI and governance",
    title: "Responsible AI & governance",
    brief: "Board-room discussion or a policy document being reviewed; serious, restrained.",
    ratio: "4:3",
    where: "Responsible AI programme, Recognition",
  }),
};

export type MediaKey = keyof typeof media;

export function mediaDef(k: MediaKey): SlotDef {
  const e = media[k];
  return { id: e.slot, title: e.title, brief: e.brief, ratio: e.ratio, where: e.where };
}

/** Final URL for a media key: slot file > supplied src > placeholder. */
/** True when a media key has a real photograph (not a designed placeholder). */
export function hasImage(k: MediaKey) {
  const e = media[k];
  return Boolean(slotImage(e.slot) ?? e.src);
}
/** Real photographs used behind heroes and bands when their own slot is still empty. */
const BACKDROPS: MediaKey[] = [
  "workspace1",
  "closing",
  "logoWall",
  "founderStage",
  "workspace2",
  "cafe",
];
/** The key itself if it has a photo, otherwise a stable real-photo stand-in. */
export function backdropKey(k: MediaKey): MediaKey {
  if (hasImage(k)) return k;
  let h = 0;
  for (const c of String(k)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return BACKDROPS[h % BACKDROPS.length];
}
export function mediaSrc(k: MediaKey) {
  const e = media[k];
  return slotImage(e.slot) ?? e.src ?? resolveSlot(mediaDef(k));
}

/** Filmstrip order specified by the brief. */
export const FILMSTRIP: { key: MediaKey; caption: string; wide?: boolean }[] = [
  { key: "workspace1", caption: "Engineering floor" },
  { key: "workspace2", caption: "Research workstations" },
  { key: "ceoCabin", caption: "Executive cabin" },
  { key: "cafe", caption: "Office café" },
  { key: "logoWall", caption: "OrbitIQ Labs", wide: true },
];
