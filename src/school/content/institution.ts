import type { Status } from "./types";

export const SCHOOL = {
  name: "OrbitIQ Labs School of Applied Intelligence & Research",
  shortName: "OrbitIQ School",
  wordmark: "ORBITIQ LABS",
  descriptor: "School of Applied Intelligence & Research",
  tagline: "Developing Minds. Defining New Frontiers.",
  philosophy: ["Learn", "Build", "Discover", "Apply"],
  promise:
    "Education that goes beyond understanding technology and develops the capability to create, investigate, engineer and apply it.",
  parent: "OrbitIQ Labs",
  parentUrl: "https://www.orbitiqlabs.space/",
  parentPositioning: "The Infrastructure of Autonomous Science.",
  /** Only verified contact address on the parent site. */
  email: "admissions@orbitiqlabs.space",
  basePath: "/school",
  /** Public URL of the school. Set VITE_SCHOOL_ORIGIN to the school's own domain at build time. */
  siteUrl: `${(import.meta as unknown as { env: Record<string, string | undefined> }).env?.VITE_SCHOOL_ORIGIN ?? "https://www.orbitiqlabs.space"}/school`,
};

export const MISSION = {
  status: "draft" as Status,
  text: "To transform applied education and research by combining rigorous learning, technological creation, scientific inquiry and real-world application.",
};

export const VISION = {
  status: "draft" as Status,
  text: "To develop a multidisciplinary institution that enables individuals, researchers and organisations to turn knowledge into technological capability and meaningful innovation.",
};

export const PRINCIPLES = [
  {
    n: "01",
    title: "Learn Deeply",
    body: "Build strong conceptual foundations rather than relying on superficial familiarity with tools. Learners work from first principles so that what they know survives the next change in technology.",
  },
  {
    n: "02",
    title: "Think Critically",
    body: "Analyse problems, challenge assumptions, examine evidence and reason independently. Every programme asks learners to defend their choices, not just report results.",
  },
  {
    n: "03",
    title: "Build Practically",
    body: "Translate knowledge into working software, models, prototypes, computational systems and technical solutions that can be run, tested and inspected by others.",
  },
  {
    n: "04",
    title: "Research Continuously",
    body: "Develop research literacy, experimental thinking and methodological rigour, and the habit of asking questions that do not yet have answers.",
  },
  {
    n: "05",
    title: "Collaborate Across Disciplines",
    body: "Learn alongside people from commerce, biology, engineering, design, psychology and the physical sciences, and discover what each perspective notices that the others miss.",
  },
  {
    n: "06",
    title: "Apply Knowledge Meaningfully",
    body: "Understand how technology and scientific knowledge are applied to real problems in industry, society and research, including their limits and responsibilities.",
  },
];

/** LEARN → EXPERIMENT → BUILD → APPLY → PRESENT */
export const JOURNEY = [
  {
    step: "Learn",
    title: "Foundations taught live",
    body: "Instructor-led online sessions establish the concepts, mathematics and methods behind each subject. Recordings, readings and guided notes support revision between sessions.",
    detail: ["Live instructor-led sessions", "Structured readings", "Concept checks"],
    image: "journeyLearn",
  },
  {
    step: "Experiment",
    title: "Guided applied laboratories",
    body: "Learners run structured exercises in code, data and simulation. They are encouraged to break things, measure what happened and explain why.",
    detail: ["Coding and data exercises", "Simulation notebooks", "Lab write-ups"],
    image: "journeyExperiment",
  },
  {
    step: "Build",
    title: "Projects with real artefacts",
    body: "Each programme culminates in substantial technical work: a model, an application, an analysis pipeline, a prototype or a research study that others can run and review.",
    detail: ["Team and individual projects", "Code and design review", "Mentor checkpoints"],
    image: "journeyBuild",
  },
  {
    step: "Apply",
    title: "Problems from the real world",
    body: "Projects are framed around genuine questions from industry, science and society. Selected learners may be considered for supervised work in OrbitIQ Labs environments.",
    detail: ["Problem-framed briefs", "Domain context", "Selective DeepTech exposure"],
    image: "journeyApply",
  },
  {
    step: "Present",
    title: "Demonstrate and defend",
    body: "Learners present completed work to mentors and peers, answer questions and record it in an Applied Intelligence Portfolio that documents what they can actually do.",
    detail: ["Capstone demonstrations", "Technical Q&A", "Portfolio entry"],
    image: "journeyPresent",
  },
] as const;

/** Parent company systems — maturity labels copied from orbitiqlabs.space (checked 9 Nov 2026). */
export const PARENT_SYSTEMS = [
  {
    name: "Morbius",
    status: "Live",
    line: "An AI Co-Scientist for autonomous scientific discovery.",
    href: "/morbius",
  },
  {
    name: "Prometheus",
    status: "In Beta",
    line: "Agentic intelligence for life-sciences research.",
    href: "/prometheus",
  },
  {
    name: "Parallax",
    status: "In Beta",
    line: "Agentic intelligence for quantitative research.",
    href: "/parallax",
  },
  {
    name: "Aethel",
    status: "Under Development",
    line: "A scientific foundation-model initiative being built to reason like a scientist.",
    href: "/aethel",
  },
];

export const PARENT_AREAS = [
  "Autonomous scientific discovery",
  "Agentic AI",
  "Scientific machine learning",
  "Advanced computational systems",
  "Quantitative research",
  "Computational life sciences",
  "AI research infrastructure",
  "Applied research and technology development",
];

export const ONLINE_MODEL = [
  {
    title: "Live instructor-led sessions",
    body: "Scheduled sessions with time for questions, worked examples and discussion.",
  },
  {
    title: "Structured online learning",
    body: "Sequenced modules, readings and recorded material that learners can revisit.",
  },
  {
    title: "Interactive technical workshops",
    body: "Hands-on sessions where learners code, model and test together in real time.",
  },
  {
    title: "Practical development exercises",
    body: "Graded exercises that turn each concept into something that runs.",
  },
  {
    title: "Online research seminars",
    body: "Paper discussions and talks on open questions in science and technology.",
  },
  {
    title: "Mentor interactions",
    body: "Feedback on projects, code and reasoning from technical mentors.",
  },
  {
    title: "Collaborative project environments",
    body: "Shared repositories, notebooks and documents for team work.",
  },
  {
    title: "Virtual cohort communities",
    body: "A cohort that learns, builds and presents together across cities.",
  },
  {
    title: "Student presentations",
    body: "Regular opportunities to explain work and respond to questions.",
  },
  {
    title: "Technical evaluations",
    body: "Assessments that test understanding and the ability to build.",
  },
  {
    title: "Online showcases",
    body: "Demonstration days where completed projects are presented publicly.",
  },
  {
    title: "Digital research resources",
    body: "Curated reading lists, datasets and computational environments.",
  },
];

/** Disclosure shown on programme pages, admissions and the footer. Must be reviewed by an education-sector legal adviser. */
export const DISCLOSURE = {
  status: "draft" as Status,
  short:
    "OrbitIQ Labs School of Applied Intelligence & Research is an independent educational initiative operated by OrbitIQ Labs. Its programmes are professional educational programmes and lead to an institution-issued programme certificate. They are not university degrees and do not imply degree equivalence.",
  points: [
    "The school is an independent educational initiative of OrbitIQ Labs. It is not a university and does not hold degree-awarding authority.",
    "Programme titles such as “Undergraduate Programme” or “Graduate Programme” describe the stage of learner the programme is designed for. They are not bachelor’s, master’s or doctoral degrees.",
    "Completion leads to an institution-issued programme certificate recording the programme completed and the work demonstrated.",
    "The school does not claim recognition, approval or accreditation from UGC, AICTE or any other regulator or accrediting body.",
    "Research & Discovery programmes support doctoral and postdoctoral researchers. They are not doctoral degree programmes.",
    "Career, internship, research-participation and conference outcomes are not guaranteed and depend on individual performance, selection and availability.",
  ],
};
