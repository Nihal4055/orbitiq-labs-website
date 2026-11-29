import type { Status } from "./types";
import type { MediaKey } from "./media";

export const RESEARCH_PHILOSOPHY = [
  {
    title: "Research is a habit, not a stage",
    body: "Learners at every level are taught to ask precise questions, gather evidence and test their assumptions. Research literacy is part of every programme, not reserved for doctoral learners.",
  },
  {
    title: "Evidence before claims",
    body: "The same standard that guides OrbitIQ Labs’ systems applies to students: every claim should trace back to a source, a dataset or an experiment that others can inspect.",
  },
  {
    title: "Computation as a scientific instrument",
    body: "Code, simulation and machine learning are treated as instruments of inquiry that need calibration, validation and honest reporting of error.",
  },
  {
    title: "Disciplines meet at problems",
    body: "Interesting problems rarely respect department boundaries. Projects bring biologists, engineers, economists and designers together around shared questions.",
  },
];

export const RESEARCH_AREAS: {
  id: string;
  title: string;
  body: string;
  image: MediaKey;
  tags: string[];
}[] = [
  {
    id: "scientific-computing",
    title: "Applied Scientific Computing",
    body: "Numerical methods, simulation and high-performance computing applied to physical, biological and engineered systems.",
    image: "chalkboard",
    tags: ["Simulation", "HPC", "Numerical methods"],
  },
  {
    id: "ai-discovery",
    title: "AI for Scientific Discovery",
    body: "How machine learning and agentic systems can support literature synthesis, hypothesis generation and experimental design, and how to verify what they produce.",
    image: "reasoningLoop",
    tags: ["Agentic AI", "Scientific ML", "Verification"],
  },
  {
    id: "interdisciplinary",
    title: "Interdisciplinary Research",
    body: "Projects that combine computation with life sciences, Earth observation, finance and behavioural science.",
    image: "researchInterdisciplinary",
    tags: ["Life sciences", "Earth observation", "Behavioural science"],
  },
  {
    id: "methodology",
    title: "Research Methodology",
    body: "Experimental design, statistics, causal reasoning and reproducibility, taught through real studies.",
    image: "researchMethodology",
    tags: ["Design", "Statistics", "Reproducibility"],
  },
];

export const DEEPTECH_WORK = [
  "Research workflow development",
  "Scientific AI experiments",
  "Model evaluation",
  "Software engineering",
  "Scientific data processing",
  "Computational modelling",
  "Applied system development",
  "Research documentation",
];

export const DEEPTECH_CONDITIONS = [
  "Demonstrated capability in the relevant area",
  "Selection by OrbitIQ Labs project leads",
  "Availability of a suitable project",
  "Supervision capacity",
  "Agreement to confidentiality and intellectual-property terms",
];

export const CONFERENCE_SUPPORT = [
  {
    title: "Research refinement",
    body: "Sharpening the question, method and contribution before anything is written.",
  },
  {
    title: "Abstract development",
    body: "Writing an abstract that states the contribution clearly and honestly.",
  },
  {
    title: "Manuscript preparation",
    body: "Structure, clarity, figures and references for a full paper.",
  },
  {
    title: "Poster preparation",
    body: "Designing posters that communicate a result in under a minute.",
  },
  {
    title: "Oral presentation preparation",
    body: "Rehearsed talks with feedback on argument, timing and questions.",
  },
  {
    title: "Technical review",
    body: "Internal review of methods, analysis and claims before submission.",
  },
  {
    title: "Conference identification",
    body: "Finding venues whose scope and standards suit the work.",
  },
  {
    title: "Submission guidance",
    body: "Formatting, policies, deadlines and responses to reviewers.",
  },
  {
    title: "Research communication",
    body: "Explaining the work to wider audiences after presentation.",
  },
];

export const CONFERENCE_WORDING = {
  status: "draft" as Status,
  support:
    "Eligible and selected participants may receive mentorship and institutional support for preparing and presenting their work at appropriate national and international conferences.",
  conditions:
    "Conference participation and financial assistance are subject to research quality, external acceptance, institutional approval and funding availability.",
};

export const CONFERENCE_PATHWAY = [
  {
    step: "Identify",
    body: "A promising project is identified during a programme, with a mentor.",
  },
  { step: "Refine", body: "The question, method and analysis are strengthened through review." },
  { step: "Write", body: "An abstract, paper or poster is drafted and revised." },
  { step: "Review", body: "An internal technical review checks the work before submission." },
  { step: "Submit", body: "The work is submitted to a suitable national or international venue." },
  {
    step: "Present",
    body: "If accepted, the learner is coached to present and respond to questions.",
  },
];

/* ───────────────────────── Build Your Research Future — roadmap ribbon ───────────────────────── */
export interface RoadmapStage {
  /** Fully custom card body (replaces goal/groups/paragraphs rendering). */
  content?: import("react").ReactNode;
  className?: string;
  label: string;
  goal: string;
  groups?: { title: string; items: string[] }[];
  /** Paragraph-style bullets (used for the final stage). */
  paragraphs?: string[];
}

/** DRAFT pathway across the school's research-oriented programmes. */
export const RESEARCH_ROADMAP: RoadmapStage[] = [
  {
    label: "Stage 1",
    goal: "Learn the Foundations of Research",
    groups: [
      {
        title: "Foundational Courses",
        items: [
          "Research literacy & reading papers",
          "Probability & statistics",
          "Scientific Python & notebooks",
        ],
      },
      {
        title: "Research Methods",
        items: [
          "Asking precise questions",
          "Experimental design & controls",
          "Data collection & research ethics",
        ],
      },
      {
        title: "Applied Intelligence",
        items: ["How AI assists research", "Verifying AI-generated claims"],
      },
    ],
  },
  {
    label: "Stage 2",
    goal: "Master Methods & Computation",
    groups: [
      {
        title: "Statistical Inference",
        items: ["Regression & Bayesian thinking", "Causal reasoning", "Reproducibility"],
      },
      {
        title: "Scientific Computing",
        items: [
          "Numerical methods & simulation",
          "High-performance computing basics",
          "Research software engineering",
        ],
      },
      {
        title: "AI for Science",
        items: [
          "Machine learning on experimental data",
          "Literature-discovery agents",
          "Evidence graphs & provenance",
        ],
      },
    ],
  },
  {
    label: "Stage 3",
    goal: "Become an Independent Researcher",
    groups: [
      {
        title: "Research Design",
        items: ["Formulating testable hypotheses", "Pre-registration", "Power & sample size"],
      },
      {
        title: "Domain Tracks",
        items: [
          "Computational biology & biomedicine",
          "Applied AI systems",
          "Data science & decision science",
        ],
      },
      {
        title: "Research Communication",
        items: ["Scientific writing", "Figures & visualisation", "Responding to peer review"],
      },
    ],
  },
  {
    label: "Stage 4",
    goal: "Take Your Research to the World",
    paragraphs: [
      "Selected learners may undertake a supervised research project inside OrbitIQ Labs environments, subject to capability, selection, project availability and confidentiality.",
      "Mentors support abstract, manuscript and poster preparation for appropriate national and international conferences. Acceptance is decided by each venue’s peer review.",
      "Strong work may be published as OrbitIQ Research Notes after mentor and editorial review, building a verifiable research record.",
    ],
  },
];

/**
 * "Designed in collaboration with" logos. Leave EMPTY until a collaboration is
 * formally agreed — logos imply partnership. Add { name, logo: "/path.svg", href }.
 */
export const ROADMAP_COLLABORATORS: { name: string; logo: string; href?: string }[] = [
  { name: "Deloitte", logo: "/school/logos/deloitte-badge.png" },
  { name: "Amazon Web Services", logo: "/school/logos/aws-badge.svg" },
  { name: "Wipfli", logo: "/school/logos/wipfli-badge.png" },
  { name: "Illinois Tech", logo: "/school/logos/illinoistech-badge.png" },
];
