/**
 * Content for the visual features: story reels, social feed, bento galleries,
 * moving image strips and magazine pages. Every image/video is a SLOT
 * (see slots.ts) with an art-direction brief.
 */
import type { Ratio, SlotDef } from "./slots";
import type { MediaKey } from "./media";
import type { Division } from "./divisions";
import type { Programme } from "./programmes";
import { STAGES } from "./programmes";

const sd = (
  id: string,
  title: string,
  brief: string,
  ratio: Ratio,
  where: string,
  video = false,
): SlotDef => ({
  id,
  title,
  brief,
  ratio,
  where,
  video,
});

/* ───────────────────────── Programme & division slots ───────────────────────── */
export const programmeSlot = (p: Programme): SlotDef =>
  sd(
    `programme-${p.slug}`,
    p.title.replace(
      /^(Undergraduate|Graduate|Executive|Professional) Programme in |^Programme in /,
      "",
    ),
    `Learner (${p.stages.map((s) => STAGES[s]).join(" / ")}) working on ${p.areas.slice(0, 3).join(", ").toLowerCase()}. Real screens or materials visible.`,
    "4:5",
    `Programme card + hero: ${p.title}`,
  );

export const capstoneSlot = (p: Programme): SlotDef =>
  sd(
    `capstone-${p.slug}`,
    `Capstone · ${p.capstone.title}`,
    `Learner presenting or demoing the capstone for ${p.title.replace(/^(Graduate|Executive|Professional) Programme in |^Programme in /, "")}: screen, prototype or results visible. Wide, cinematic.`,
    "16:9",
    `Programme page capstone band: ${p.title}`,
  );

export const divisionSlot = (d: Division): SlotDef =>
  sd(
    `division-${d.slug}`,
    d.name,
    `${d.audience}. ${d.purpose} Wide, cinematic, people-first.`,
    "16:9",
    `Division page hero & cards: ${d.name}`,
  );

/* ───────────────────────── Story reels (vertical video cards) ───────────────────────── */
export interface StoryItem {
  slot: SlotDef;
  kicker: string;
  caption: string;
  /** Slot id of the one film in a reel that plays. All other cards are stills. */
  video?: string;
  /** Slot id of the still / poster image for this card. */
  poster?: string;
}
export interface StoryGroup {
  id: string;
  strike: string;
  title: string;
  body: string;
  cta: { label: string; href: string };
  items: StoryItem[];
}

const reel = (
  group: string,
  n: number,
  kicker: string,
  caption: string,
  brief: string,
): StoryItem => ({
  kicker,
  caption,
  slot: sd(`story-${group}-${n}`, caption, brief, "9:16", `Story reel “${group}”, card ${n}`, true),
});

export const STORIES: Record<string, StoryGroup> = {
  home: {
    id: "home",
    strike: "Courses",
    title: "Capabilities at OrbitIQ",
    body: "From first concept to defended capstone: short films from inside the learning experience. A glimpse of how learners think, build and present.",
    cta: { label: "See the learning experience", href: "/school/learning" },
    items: [
      reel(
        "home",
        1,
        "Live session",
        "Inside a live session",
        "Vertical film: instructor teaching live on camera with a shared screen of code or diagrams. 20–40 s.",
      ),
      reel(
        "home",
        2,
        "Applied lab",
        "A laboratory, start to finish",
        "Vertical film: a learner running a notebook experiment and reacting to the result.",
      ),
      reel(
        "home",
        3,
        "Studio project",
        "Building in a team",
        "Vertical film: two learners on a video call pair-programming a project.",
      ),
      reel(
        "home",
        4,
        "Capstone",
        "Defending the work",
        "Vertical film: learner presenting a capstone to mentors, answering a question.",
      ),
      {
        ...reel(
          "home",
          5,
          "OrbitIQ Labs",
          "Where the systems are built",
          "Vertical film: walk-through of the OrbitIQ Labs office and engineering floor.",
        ),
        video: "story-home-5",
        poster: "story-home-5",
      },
    ],
  },
  about: {
    id: "about",
    strike: "A company",
    title: "An ecosystem behind the school",
    body: "The people, practices and places of OrbitIQ Labs, the DeepTech organisation the school grows out of.",
    cta: { label: "Read the founder’s message", href: "/school/founder" },
    items: [
      {
        ...reel(
          "about",
          1,
          "Founder",
          "Why we are building a school",
          "Vertical film: founder speaking to camera about the school (approved script).",
        ),
        video: "foundersmessage",
        poster: "foundersmessage",
      },
      reel(
        "about",
        2,
        "Engineering",
        "A day on the engineering floor",
        "Vertical film: OrbitIQ Labs engineers at work, screens with Morbius.",
      ),
      reel(
        "about",
        3,
        "Research",
        "How a hypothesis gets tested",
        "Vertical film: a whiteboard session on a research problem.",
      ),
      reel(
        "about",
        4,
        "Office",
        "The office, in one take",
        "Vertical film: slow walk from logo wall to workspaces to café.",
      ),
    ],
  },
  careers: {
    id: "careers",
    strike: "Certificates",
    title: "Portfolios that speak",
    body: "What an Applied Intelligence Portfolio looks like: projects, code and presentations, explained by the people who built them.",
    cta: { label: "How the portfolio works", href: "/school/learning#portfolio" },
    items: [
      {
        ...reel(
          "careers",
          1,
          "Portfolio",
          "Walking through a portfolio",
          "Vertical screen recording narrated by a learner, scrolling through their portfolio.",
        ),
        video: "careers",
        poster: "career",
      },
      reel(
        "careers",
        2,
        "Interview prep",
        "A mock technical interview",
        "Vertical film: mentor and learner in a mock interview.",
      ),
      reel(
        "careers",
        3,
        "Venture",
        "From project to prototype",
        "Vertical film: learner demoing a prototype on a phone or laptop.",
      ),
      reel(
        "careers",
        4,
        "Mentorship",
        "Feedback that changes the work",
        "Vertical film: mentor reviewing code with a learner.",
      ),
    ],
  },
  studentLife: {
    id: "studentLife",
    strike: "Classrooms",
    title: "Communities at OrbitIQ",
    body: "Societies, study groups, showcases and challenges: a sneak peek into cohort culture at OrbitIQ.",
    cta: { label: "Meet the societies", href: "/school/student-life#societies" },
    items: [
      {
        ...reel(
          "studentLife",
          1,
          "AI & Data Society",
          "Reading-circle night",
          "Vertical film: a society call discussing a paper, faces on video grid.",
        ),
        video: "classes",
        poster: "classes",
      },
      reel(
        "studentLife",
        2,
        "Robotics Society",
        "Simulation league",
        "Vertical film: robot simulation on screen with learners cheering on call.",
      ),
      reel(
        "studentLife",
        3,
        "Showcase",
        "Demo day",
        "Vertical film: learner sharing screen during an online showcase.",
      ),
      reel(
        "studentLife",
        4,
        "Study group",
        "Late-night problem set",
        "Vertical film: study group solving a problem together over video.",
      ),
      reel(
        "studentLife",
        5,
        "Hackathon",
        "48 hours, one problem",
        "Vertical film: hackathon montage, timers, whiteboards, laptops.",
      ),
    ],
  },
  research: {
    id: "research",
    strike: "Assignments",
    title: "Research in motion",
    body: "Methods, experiments and presentations: research as it actually happens, from question to conference.",
    cta: { label: "Conference pathway", href: "/school/conferences" },
    items: [
      {
        ...reel(
          "research",
          1,
          "Method",
          "Designing an experiment",
          "Vertical film: researcher sketching an experimental design.",
        ),
        video: "research",
        poster: "research",
      },
      reel(
        "research",
        2,
        "Computation",
        "Running the simulation",
        "Vertical film: simulation running on screen, plots updating.",
      ),
      reel(
        "research",
        3,
        "Review",
        "Internal technical review",
        "Vertical film: mentor critiquing figures in a draft paper.",
      ),
      reel(
        "research",
        4,
        "Conference",
        "On the podium",
        "Vertical film: learner presenting at a conference (once one exists).",
      ),
    ],
  },
  faculty: {
    id: "faculty",
    strike: "Lecturers",
    title: "Practitioners who teach",
    body: "Short conversations with the people who teach and mentor at the school, from academic leaders to engineers in industry.",
    cta: { label: "Become a mentor", href: "/school/faculty#become-mentor" },
    items: [
      {
        kicker: "Founder & Chief Scientist",
        caption: "Shetty Nihal Naveen",
        slot: sd(
          "story-faculty-1",
          "Founder conversation",
          "Vertical film or portrait: founder on why practice matters in teaching.",
          "9:16",
          "Faculty reel, card 1",
          true,
        ),
      },
      reel(
        "faculty",
        2,
        "Faculty",
        "Academic faculty",
        "Vertical film: faculty member introducing their module (once appointed).",
      ),
      reel(
        "faculty",
        3,
        "Mentor",
        "Technical mentor",
        "Vertical film: mentor describing how they review projects.",
      ),
      reel(
        "faculty",
        4,
        "Visiting expert",
        "Visiting expert",
        "Vertical film: masterclass teaser.",
      ),
    ],
  },
  admissions: {
    id: "admissions",
    strike: "Applications",
    title: "Beginnings at OrbitIQ",
    body: "What to expect from applying, the readiness task and your first week, explained in under a minute each.",
    cta: { label: "Apply now", href: "/school/admissions#enquire" },
    items: [
      reel(
        "admissions",
        1,
        "Choosing",
        "Finding the right programme",
        "Vertical film: screen recording of the programme finder with voice-over.",
      ),
      reel(
        "admissions",
        2,
        "Applying",
        "The application, step by step",
        "Vertical film: admissions team member explaining the process.",
      ),
      reel(
        "admissions",
        3,
        "Assessment",
        "What the readiness task is",
        "Vertical film: explanation of the readiness task, not a speed test.",
      ),
      reel(
        "admissions",
        4,
        "Week one",
        "Your first live session",
        "Vertical film: orientation session preview.",
      ),
    ],
  },
};

/* ───────────────────────── Social feed ───────────────────────── */
export interface SocialPost {
  id: string;
  platform: "instagram" | "linkedin" | "x";
  account: "orbitiqlabs" | "orbitiqschool";
  text: string;
  tags?: string[];
  image?: MediaKey;
  slot?: SlotDef;
  time: string;
}
const ACCOUNTS = {
  orbitiqlabs: { name: "OrbitIQ Labs", handle: "orbitiqlabs" },
  orbitiqschool: { name: "OrbitIQ School", handle: "orbitiqlabs" },
};
export const accountOf = (p: SocialPost) => ACCOUNTS[p.account];

/** DRAFT preview posts from official accounts only. Replace with live embeds. */
export const SOCIAL_POSTS: SocialPost[] = [
  {
    id: "p1",
    platform: "instagram",
    account: "orbitiqlabs",
    image: "workspace1",
    time: "Office",
    text: "Mornings on the engineering floor. This is where Morbius, Prometheus and Parallax are built.",
    tags: ["#BuiltByScientists", "#DeepTech"],
  },
  {
    id: "p2",
    platform: "linkedin",
    account: "orbitiqschool",
    time: "Announcement",
    slot: sd(
      "post-school-announcement",
      "School announcement graphic",
      "Square social graphic: the school logo, ‘Five divisions · 15 programmes’ and the tagline.",
      "1:1",
      "Social feed post",
    ),
    text: "Introducing OrbitIQ Labs School of Applied Intelligence & Research. Five divisions, 15 professional programmes, one idea: learners should be able to investigate, build and apply what they study.",
    tags: ["#AppliedIntelligence"],
  },
  {
    id: "p3",
    platform: "x",
    account: "orbitiqlabs",
    time: "Research update",
    text: "Project Aethel: architecture and training design complete. A Mixture-of-Experts foundation model for science, built to propose → observe → reason → revise.",
  },
  {
    id: "p4",
    platform: "instagram",
    account: "orbitiqlabs",
    image: "logoWall",
    time: "Office",
    text: "Where the systems get built.",
    tags: ["#OrbitIQLabs"],
  },
  {
    id: "p5",
    platform: "linkedin",
    account: "orbitiqlabs",
    time: "Product",
    slot: sd(
      "post-morbius-ui",
      "Morbius interface screenshot",
      "Screenshot of the Morbius interface showing an evidence graph and cited claims.",
      "4:3",
      "Social feed post",
    ),
    text: "Morbius, our AI Co-Scientist, is live. It runs the research loop end to end: ingest, remember, reason, discover and publish, with every claim traced to its source.",
  },
  {
    id: "p6",
    platform: "instagram",
    account: "orbitiqlabs",
    image: "cafe",
    time: "Office",
    text: "Coffee, whiteboards and long arguments about evidence.",
    tags: ["#LifeAtOrbitIQ"],
  },
  {
    id: "p7",
    platform: "instagram",
    account: "orbitiqschool",
    time: "Events",
    slot: sd(
      "post-frontier-forum",
      "Frontier Forum teaser",
      "Portrait-ish social graphic announcing the Frontier Forum series.",
      "4:5",
      "Social feed post",
    ),
    text: "The Frontier Forum: a series of talks on science, technology and how we learn, open to learners and the public.",
    tags: ["#FrontierForum"],
  },
  {
    id: "p8",
    platform: "linkedin",
    account: "orbitiqlabs",
    time: "Product",
    text: "Prometheus (life-sciences research) and Parallax (quantitative research) are in closed beta with select institutions. Same evidentiary rigour, new domains.",
  },
  {
    id: "p9",
    platform: "instagram",
    account: "orbitiqlabs",
    image: "ceoCabin",
    time: "Office",
    text: "Quiet corners for hard problems.",
    tags: ["#OrbitIQLabs"],
  },
  {
    id: "p10",
    platform: "x",
    account: "orbitiqschool",
    time: "Philosophy",
    text: "Learn deeply. Think critically. Build practically. Research continuously. Collaborate across disciplines. Apply knowledge meaningfully.",
  },
  {
    id: "p11",
    platform: "instagram",
    account: "orbitiqlabs",
    image: "workspace2",
    time: "Office",
    text: "Research workstations, ready for the next experiment.",
    tags: ["#Research"],
  },
  {
    id: "p12",
    platform: "linkedin",
    account: "orbitiqschool",
    time: "Admissions",
    slot: sd(
      "post-register-interest",
      "Register-interest graphic",
      "Social graphic: ‘Founding cohort applications open’ with a learner photo.",
      "16:9",
      "Social feed post",
    ),
    text: "Applications for the founding cohort are open. 4-month programmes at ₹4,999 and 12-month programmes at ₹14,999, each with a live industry-partner project.",
  },
];

/* ───────────────────────── Bento galleries & strips ───────────────────────── */
export interface Tile {
  image?: MediaKey;
  slot?: SlotDef;
  caption: string;
  span?: "wide" | "tall" | "big";
}
const tile = (
  id: string,
  caption: string,
  brief: string,
  ratio: Ratio,
  where: string,
  span?: Tile["span"],
): Tile => ({
  caption,
  span,
  slot: sd(id, caption, brief, ratio, where),
});

export const BENTO: Record<string, Tile[]> = {
  about: [
    { image: "logoWall", caption: "OrbitIQ Labs", span: "big" },
    { image: "workspace1", caption: "Engineering floor", span: "tall" },
    tile(
      "about-team",
      "The team",
      "Group photo of the OrbitIQ Labs team in the office, relaxed, natural.",
      "16:9",
      "About gallery",
      "wide",
    ),
    { image: "cafe", caption: "Café" },
    tile(
      "about-whiteboard",
      "Whiteboard session",
      "Close-up of a whiteboard covered with a research diagram, hands mid-gesture.",
      "1:1",
      "About gallery",
    ),
    { image: "ceoCabin", caption: "Executive cabin", span: "tall" },
    tile(
      "about-screens",
      "Morbius at work",
      "Monitor showing the Morbius interface in the office.",
      "16:9",
      "About gallery",
      "wide",
    ),
  ],
  studentLife: [
    tile(
      "life-callgrid",
      "Cohort call",
      "Screenshot of a lively video call grid of 9–16 learners.",
      "16:9",
      "Student Life gallery",
      "big",
    ),
    tile(
      "life-home-desk",
      "Learning from home",
      "Learner at a tidy home desk with laptop and notebook, warm evening light.",
      "3:4",
      "Student Life gallery",
      "tall",
    ),
    tile(
      "life-showcase",
      "Online showcase",
      "Screen capture of a learner presenting slides in a showcase.",
      "16:9",
      "Student Life gallery",
      "wide",
    ),
    tile(
      "life-notebook",
      "Notebooks",
      "Flat lay: notebook with sketches, laptop with code, coffee.",
      "1:1",
      "Student Life gallery",
    ),
    tile(
      "life-hackathon",
      "Hackathon",
      "Small team around a laptop during a hackathon, energetic.",
      "1:1",
      "Student Life gallery",
    ),
    tile(
      "life-society",
      "Society meet-up",
      "Society call with shared screen of a paper.",
      "3:4",
      "Student Life gallery",
      "tall",
    ),
    tile(
      "life-award",
      "Recognition",
      "Learner holding a certificate/award at home, proud (once real).",
      "16:9",
      "Student Life gallery",
      "wide",
    ),
  ],
  research: [
    tile(
      "research-lab",
      "Computational lab",
      "Researcher in front of large monitors with simulation output.",
      "16:9",
      "Research gallery",
      "big",
    ),
    tile(
      "research-protein",
      "Protein structure",
      "3D rendered protein structure on a screen.",
      "3:4",
      "Research gallery",
      "tall",
    ),
    tile(
      "research-satellite",
      "Satellite data",
      "Satellite imagery of an Indian region with an analysis overlay.",
      "1:1",
      "Research gallery",
    ),
    tile(
      "research-paper",
      "Manuscript review",
      "Printed manuscript with red-pen annotations.",
      "1:1",
      "Research gallery",
    ),
    tile(
      "research-poster",
      "Poster session",
      "Researcher presenting a printed poster to a small group.",
      "16:9",
      "Research gallery",
      "wide",
    ),
  ],
  careers: [
    tile(
      "careers-portfolio",
      "Portfolio review",
      "Mentor and learner reviewing a portfolio site on a laptop.",
      "16:9",
      "Careers gallery",
      "big",
    ),
    tile(
      "careers-interview",
      "Mock interview",
      "Video interview: learner solving a problem on a shared whiteboard.",
      "3:4",
      "Careers gallery",
      "tall",
    ),
    { image: "workspace2", caption: "OrbitIQ Labs workspace" },
    tile(
      "careers-demo",
      "Prototype demo",
      "Learner demoing a prototype app on a phone.",
      "1:1",
      "Careers gallery",
    ),
    tile(
      "careers-pitch",
      "Venture pitch",
      "Learner pitching a venture to a small panel (online or in person).",
      "16:9",
      "Careers gallery",
      "wide",
    ),
  ],
};

export const STRIPS: Record<string, Tile[]> = {
  community: Array.from({ length: 8 }, (_, i) =>
    tile(
      `strip-community-${i + 1}`,
      [
        "Live session",
        "Study group",
        "Society call",
        "Showcase",
        "Hackathon",
        "Paper club",
        "Mentor review",
        "Demo day",
      ][i],
      [
        "Instructor on camera teaching live",
        "Small video-call study group",
        "Society call with shared slides",
        "Learner presenting in a showcase",
        "Hackathon team at work",
        "Paper-reading discussion",
        "Mentor reviewing code on a call",
        "Demo day screen share",
      ][i] + ". Candid, authentic.",
      "4:3",
      "Moving community strip",
    ),
  ),
  events: Array.from({ length: 6 }, (_, i) =>
    tile(
      `strip-events-${i + 1}`,
      ["Keynote", "Panel", "Masterclass", "Workshop", "Q&A", "Networking"][i],
      [
        "Speaker delivering a keynote",
        "Panel of three in conversation",
        "Masterclass with a live demo",
        "Hands-on workshop, laptops open",
        "Audience member asking a question",
        "Attendees talking after a session",
      ][i] + " (use real Frontier Forum photos once events happen).",
      "4:3",
      "Events moving strip",
    ),
  ),
};

/* ───────────────────────── Magazine / flipbook slots ───────────────────────── */
export const MAG_SLOTS = {
  reviewCover: sd(
    "mag-review-cover",
    "The Frontier Review · cover",
    "Striking editorial cover photo: a person silhouetted against a screen of data or a starfield. Portrait.",
    "3:4",
    "Frontier Review flipbook cover",
  ),
  reviewFeature: sd(
    "mag-review-feature",
    "Feature essay image",
    "Editorial photo for an essay on applied intelligence: hands building something technical.",
    "3:4",
    "Frontier Review flipbook, feature",
  ),
  reviewInterview: sd(
    "mag-review-interview",
    "Interview portrait",
    "Portrait of the interviewee for the conversation spread (founder until others are confirmed).",
    "3:4",
    "Frontier Review flipbook, interview",
  ),
  reviewPhoto: sd(
    "mag-review-photo",
    "Photo essay",
    "Full-bleed photo-essay image: an Indian landscape seen by satellite, or a lab at night.",
    "3:4",
    "Frontier Review flipbook, photo essay",
  ),
  prospectusCover: sd(
    "mag-prospectus-cover",
    "Prospectus cover",
    "Prospectus cover: learners collaborating, warm, optimistic. Portrait.",
    "3:4",
    "About prospectus flipbook cover",
  ),
  catalogueCover: sd(
    "mag-catalogue-cover",
    "Programme catalogue cover",
    "Catalogue cover: abstract composition of six coloured bands or six learners.",
    "3:4",
    "Academics catalogue flipbook cover",
  ),
  notesCover: sd(
    "mag-notes-cover",
    "Research Notes cover",
    "Technical-note cover: macro shot of a circuit, cell culture or equation.",
    "3:4",
    "Research Notes flipbook cover",
  ),
  notesFigure: sd(
    "mag-notes-figure",
    "Research Notes figure",
    "A clean scientific figure: plot or diagram from a real student note.",
    "4:3",
    "Research Notes flipbook, figure",
  ),
  admissionsCover: sd(
    "mag-admissions-cover",
    "Admissions guide cover",
    "A learner at a laptop, smiling, at the start of something. Portrait.",
    "3:4",
    "Admissions guide flipbook cover",
  ),
};

/* ───────────────────────── Six principles carousel ───────────────────────── */
const PRINCIPLE_BRIEFS = [
  [
    "Learn Deeply",
    "A learner absorbed in a book, whiteboard derivation or lecture. Quiet focus, warm light.",
  ],
  [
    "Think Critically",
    "A learner questioning evidence: annotating a paper, pointing at a chart, debating.",
  ],
  [
    "Build Practically",
    "Hands building something: soldering, assembling a prototype, writing code.",
  ],
  [
    "Research Continuously",
    "A researcher at a microscope, notebook or data screen, mid-investigation.",
  ],
  [
    "Collaborate Across Disciplines",
    "A mixed team around a table or video call, different backgrounds working together.",
  ],
  [
    "Apply Knowledge Meaningfully",
    "Technology in the real world: a field test, a deployment, a live demo to a user.",
  ],
];
export const PRINCIPLE_SLOTS: SlotDef[] = PRINCIPLE_BRIEFS.map(([t, b], i) =>
  sd(
    `principle-${i + 1}`,
    t,
    `${b} Portrait. WebP or JPG ≤150 KB, ~1200px tall.`,
    "4:5",
    `Home · Six principles carousel, step ${i + 1}`,
  ),
);

/** All feature slots, for the image guide. */
export function allFeatureSlots(): SlotDef[] {
  const out: SlotDef[] = [...PRINCIPLE_SLOTS];
  Object.values(STORIES).forEach((g) => g.items.forEach((i) => out.push(i.slot)));
  SOCIAL_POSTS.forEach((p) => p.slot && out.push(p.slot));
  Object.values(BENTO).forEach((t) => t.forEach((x) => x.slot && out.push(x.slot)));
  Object.values(STRIPS).forEach((t) => t.forEach((x) => x.slot && out.push(x.slot)));
  Object.values(MAG_SLOTS).forEach((s) => out.push(s));
  return out;
}

/* ───────────────────────── Live ticker ───────────────────────── */
export const TICKER = [
  {
    text: "Founding cohort applications open across all five divisions, from ₹4,999",
    href: "/school/admissions#enquire",
  },
  { text: "Morbius, the OrbitIQ Labs AI Co-Scientist, is live", href: "/morbius" },
  {
    text: "Frontier Forum: talks on science, technology and how we learn",
    href: "/school/events#frontier-forum",
  },
  {
    text: "15 programmes, from school learners to the executive suite",
    href: "/school/academics#catalogue",
  },
  { text: "Project Aethel: architecture and training design complete", href: "/aethel" },
  { text: "The Frontier Review: read the current issue", href: "/school/publications" },
];
