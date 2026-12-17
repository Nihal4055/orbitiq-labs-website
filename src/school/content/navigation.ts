import type { MediaKey } from "./media";

export interface MegaLink {
  label: string;
  href: string;
  /** Optional right-panel override when this item is hovered. */
  image?: MediaKey;
  blurb?: string;
}

export interface MegaMenu {
  id: string;
  label: string;
  href: string;
  intro: string;
  left: MegaLink[];
  middleTitle: string;
  middle: MegaLink[];
  feature: { image: MediaKey; eyebrow: string; title: string; href: string; cta: string };
}

const B = "/school";

export const UTILITY_NAV = [
  { label: "For Organisations", href: `${B}/enterprise` },
  { label: "Enterprise L&D", href: `${B}/enterprise#custom` },
  { label: "Events", href: `${B}/events` },
  { label: "News & Media", href: `${B}/news` },
  { label: "Reports & Publications", href: `${B}/reports` },
  { label: "Contact", href: `${B}/contact` },
];

/** Set to true to show the Faculty page and its menu again. */
export const SHOW_FACULTY = false;
const ALL_NAV: MegaMenu[] = [
  {
    id: "about",
    label: "About Us",
    href: `${B}/about`,
    intro:
      "An educational initiative of OrbitIQ Labs, built to connect learning with the practice of technology and research.",
    left: [
      {
        label: "Our Story",
        href: `${B}/about#story`,
        image: "logoWall",
        blurb: "Why a DeepTech organisation is building a school.",
      },
      {
        label: "Vision & Mission",
        href: `${B}/about#vision`,
        image: "orrery",
        blurb: "What the school exists to do.",
      },
      {
        label: "Institutional Philosophy",
        href: `${B}/about#philosophy`,
        image: "athenaeum",
        blurb: "Learn. Build. Discover. Apply.",
      },
      {
        label: "Experiences at OrbitIQ",
        href: `${B}/learning`,
        image: "workspace1",
        blurb: "How the learning experience works.",
      },
      {
        label: "New Initiatives",
        href: `${B}/about#initiatives`,
        image: "torch",
        blurb: "Programmes, forums and publications.",
      },
      {
        label: "News & Media",
        href: `${B}/news`,
        image: "publications",
        blurb: "Announcements and editorial.",
      },
      {
        label: "Recognition & Milestones",
        href: `${B}/recognition`,
        image: "aegis",
        blurb: "Verified milestones only.",
      },
      {
        label: "Reports & Publications",
        href: `${B}/reports`,
        image: "scholar",
        blurb: "Policies, reports and documents.",
      },
    ],
    middleTitle: "Institution",
    middle: [
      { label: "Overview", href: `${B}/about` },
      { label: "Founder & Leadership", href: `${B}/founder` },
      { label: "Academic Advisory", href: `${B}/about#advisory` },
      { label: "Affiliations & Collaborations", href: `${B}/recognition#affiliations` },
      { label: "Institutional Journey", href: `${B}/recognition#milestones` },
      { label: "Institutional Principles", href: `${B}/about#principles` },
    ],
    feature: {
      image: "founderStage",
      eyebrow: "A message from the founder",
      title: "Building a Different Future for Applied Education.",
      href: `${B}/founder`,
      cta: "Read the message",
    },
  },
  {
    id: "academics",
    label: "Academics",
    href: `${B}/academics`,
    intro:
      "Five divisions and 15 professional programmes, from school learners to the executive suite.",
    left: [
      {
        label: "FutureLab",
        href: `${B}/academics/futurelab`,
        image: "orrery",
        blurb: "School learners · Science, technology and AI.",
      },
      {
        label: "Frontier Launchpad",
        href: `${B}/academics/frontier-launchpad`,
        image: "depthBreadth",
        blurb: "PU & pre-university · AI and software foundations.",
      },
      {
        label: "Undergraduate & Professional School",
        href: `${B}/academics/undergraduate-professional`,
        image: "moe",
        blurb: "Applied AI, data, technology management and life sciences.",
      },
      {
        label: "Research & Discovery Programmes",
        href: `${B}/academics/research-discovery`,
        image: "chalkboard",
        blurb: "For researchers, doctoral scholars and scientists.",
      },
      {
        label: "Executive & Enterprise Academy",
        href: `${B}/academics/executive-enterprise`,
        image: "pipeline",
        blurb: "For leaders, teams and organisations.",
      },
    ],
    middleTitle: "Explore",
    middle: [
      { label: "All Programmes", href: `${B}/academics#catalogue` },
      { label: "Programme Formats", href: `${B}/academics#formats` },
      { label: "Academic Calendar", href: `${B}/academics#calendar` },
      { label: "Curriculum & Pedagogy", href: `${B}/learning` },
      { label: "Eligibility", href: `${B}/academics#eligibility` },
      { label: "Assessment", href: `${B}/academics#assessment` },
      { label: "Scholarships", href: `${B}/admissions#scholarships` },
      { label: "Frequently Asked Questions", href: `${B}/academics#faq` },
    ],
    feature: {
      image: "multimodal",
      eyebrow: "Programme finder",
      title: "Find the programme that builds on what you already know.",
      href: `${B}/academics#finder`,
      cta: "Open the finder",
    },
  },
  {
    id: "careers",
    label: "Careers",
    href: `${B}/careers`,
    intro: "Capability you can demonstrate. Career support without guarantees we cannot keep.",
    left: [
      { label: "Career Development", href: `${B}/careers#development`, image: "pathway" },
      { label: "Technical Portfolios", href: `${B}/careers#portfolio`, image: "pipeline" },
      { label: "Industry Exposure", href: `${B}/careers#exposure`, image: "workspace2" },
      {
        label: "Internships & Opportunities",
        href: `${B}/careers#opportunities`,
        image: "workspace1",
      },
      { label: "Professional Mentorship", href: `${B}/careers#mentorship`, image: "mentors" },
    ],
    middleTitle: "Prepare",
    middle: [
      { label: "Career Preparation", href: `${B}/careers#preparation` },
      { label: "Project Experience", href: `${B}/careers#projects` },
      { label: "Technical Assessment", href: `${B}/careers#assessment` },
      { label: "Entrepreneurship", href: `${B}/careers#entrepreneurship` },
      { label: "Opportunities at OrbitIQ", href: `${B}/careers#opportunities` },
    ],
    feature: {
      image: "workspace1",
      eyebrow: "Inside OrbitIQ Labs",
      title: "Selected learners may be considered for supervised DeepTech work.",
      href: `${B}/research#deeptech`,
      cta: "How it works",
    },
  },
  {
    id: "student-life",
    label: "Student Life",
    href: `${B}/student-life`,
    intro: "A digital community of learners who build, present and learn from one another.",
    left: [
      { label: "Student Community", href: `${B}/student-life#community`, image: "collaboration" },
      {
        label: "Online Learning Experience",
        href: `${B}/student-life#online`,
        image: "workspace2",
      },
      { label: "Technical Societies", href: `${B}/student-life#societies`, image: "moe" },
      { label: "Peer Collaboration", href: `${B}/student-life#collaboration`, image: "athenaeum" },
      { label: "Student Events", href: `${B}/student-life#events`, image: "founderStage" },
    ],
    middleTitle: "Community",
    middle: [
      { label: "Frontier Forum", href: `${B}/events#frontier-forum` },
      { label: "Hackathons & Challenges", href: `${B}/student-life#challenges` },
      { label: "Student Showcase", href: `${B}/student-life#showcase` },
      { label: "Student Magazine", href: `${B}/publications/student-edition` },
      { label: "Newsletter", href: `${B}/publications/frontier-signals` },
      { label: "Community Initiatives", href: `${B}/student-life#initiatives` },
    ],
    feature: {
      image: "collaboration",
      eyebrow: "Six technical societies",
      title: "From AI reading circles to mapping challenges.",
      href: `${B}/student-life#societies`,
      cta: "Meet the societies",
    },
  },
  {
    id: "research",
    label: "Research & Innovation",
    href: `${B}/research`,
    intro: "Where education meets the research practice of a DeepTech organisation.",
    left: [
      { label: "Research at OrbitIQ", href: `${B}/research#orbitiq`, image: "orrery" },
      {
        label: "Scientific Computing",
        href: `${B}/research#scientific-computing`,
        image: "chalkboard",
      },
      { label: "Applied Innovation", href: `${B}/research#innovation`, image: "roboticLab" },
      { label: "Student Research", href: `${B}/research#student-research`, image: "publications" },
      { label: "DeepTech Integration", href: `${B}/research#deeptech`, image: "workspace1" },
    ],
    middleTitle: "Discover",
    middle: [
      { label: "Research Projects", href: `${B}/research#projects` },
      { label: "Research Methodology", href: `${B}/research#methodology` },
      { label: "Conference Opportunities", href: `${B}/conferences` },
      { label: "Publications", href: `${B}/publications` },
      { label: "Frontier Challenges", href: `${B}/research#challenges` },
      { label: "Innovation Initiatives", href: `${B}/research#innovation` },
    ],
    feature: {
      image: "founderLecture",
      eyebrow: "Conference pathway",
      title: "Take Your Research Beyond the Classroom.",
      href: `${B}/conferences`,
      cta: "Explore the pathway",
    },
  },
  {
    id: "faculty",
    label: "Faculty",
    href: `${B}/faculty`,
    intro: "Scientists, engineers and practitioners who teach from practice.",
    left: [
      { label: "Faculty", href: `${B}/faculty#faculty`, image: "founderPortrait" },
      { label: "Research Mentors", href: `${B}/faculty#mentors`, image: "mentors" },
      { label: "Industry Practitioners", href: `${B}/faculty#industry`, image: "workspace2" },
      { label: "Visiting Experts", href: `${B}/faculty#visiting`, image: "founderStage" },
      { label: "Academic Advisory", href: `${B}/faculty#advisory`, image: "athenaeum" },
    ],
    middleTitle: "People",
    middle: [
      { label: "Meet Our Faculty", href: `${B}/faculty#faculty` },
      { label: "Areas of Expertise", href: `${B}/faculty#expertise` },
      { label: "Faculty Research", href: `${B}/faculty#research` },
      { label: "Become a Mentor", href: `${B}/faculty#become-mentor` },
      { label: "Academic Opportunities", href: `${B}/faculty#opportunities` },
    ],
    feature: {
      image: "founderPortrait",
      eyebrow: "Founder & Chief Scientist",
      title: "Shetty Nihal Naveen",
      href: `${B}/founder`,
      cta: "Founder profile",
    },
  },
  {
    id: "admissions",
    label: "Admissions",
    href: `${B}/admissions`,
    intro: "Founding-cohort applications are open. 4 months ₹4,999 · 12 months ₹14,999.",
    left: [
      { label: "Apply to OrbitIQ", href: `${B}/admissions#apply`, image: "pathway" },
      { label: "Programme Catalogue", href: `${B}/academics#catalogue`, image: "multimodal" },
      { label: "Eligibility", href: `${B}/admissions#eligibility`, image: "depthBreadth" },
      { label: "Application Process", href: `${B}/admissions#process`, image: "reasoningLoop" },
      { label: "Scholarships", href: `${B}/admissions#scholarships`, image: "torch" },
    ],
    middleTitle: "Apply",
    middle: [
      { label: "Application Guidelines", href: `${B}/admissions#guidelines` },
      { label: "Assessment Process", href: `${B}/admissions#assessment` },
      { label: "Programme Fees", href: `${B}/admissions#fees` },
      { label: "Admissions Calendar", href: `${B}/admissions#calendar` },
      { label: "Enquire Now", href: `${B}/admissions#enquire` },
    ],
    feature: {
      image: "logoWall",
      eyebrow: "Founding cohort",
      title: "Apply for the founding cohort.",
      href: `${B}/admissions#enquire`,
      cta: "Apply now",
    },
  },
];

export const FOOTER_COLUMNS = [
  {
    title: "Academics",
    links: [
      { label: "All Programmes", href: `${B}/academics#catalogue` },
      { label: "Programme Finder", href: `${B}/academics#finder` },
      { label: "FutureLab", href: `${B}/academics/futurelab` },
      { label: "Frontier Launchpad", href: `${B}/academics/frontier-launchpad` },
      { label: "Undergraduate & Professional", href: `${B}/academics/undergraduate-professional` },
      { label: "Research & Discovery", href: `${B}/academics/research-discovery` },
      { label: "Executive & Enterprise", href: `${B}/academics/executive-enterprise` },
    ],
  },
  {
    title: "School",
    links: [
      { label: "About Us", href: `${B}/about` },
      { label: "Founder", href: `${B}/founder` },
      { label: "Learning Experience", href: `${B}/learning` },
      ...(SHOW_FACULTY ? [{ label: "Faculty & Mentors", href: `${B}/faculty` }] : []),
      { label: "Student Life", href: `${B}/student-life` },
      { label: "Careers", href: `${B}/careers` },
      { label: "Recognition & Milestones", href: `${B}/recognition` },
    ],
  },
  {
    title: "Research",
    links: [
      { label: "Research & Innovation", href: `${B}/research` },
      { label: "Conference Opportunities", href: `${B}/conferences` },
      { label: "Publications", href: `${B}/publications` },
      { label: "Frontier Forum & Events", href: `${B}/events` },
      { label: "News & Media", href: `${B}/news` },
    ],
  },
  {
    title: "Engage",
    links: [
      { label: "Admissions", href: `${B}/admissions` },
      { label: "Enterprise Academy", href: `${B}/enterprise` },
      { label: "Reports & Policies", href: `${B}/reports` },
      { label: "Disclosures & Terms", href: `${B}/disclosures` },
      { label: "Contact", href: `${B}/contact` },
      { label: "OrbitIQ Labs", href: "/" },
    ],
  },
];
export const MAIN_NAV = ALL_NAV.filter((m) => SHOW_FACULTY || m.id !== "faculty");
