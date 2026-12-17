import type { FAQItem, Status } from "./types";
import type { MediaKey } from "./media";

export type DivisionSlug =
  | "futurelab"
  | "frontier-launchpad"
  | "undergraduate-professional"
  | "research-discovery"
  | "executive-enterprise";

export type DurationBucket = "short" | "medium" | "long";

export interface ProgrammeFormat {
  id: string;
  name: string;
  duration: string;
  bucket: DurationBucket;
  description: string;
  /** Regular fee in INR. */
  fee: number;
  /** Founding (inaugural) cohort fee in INR. */
  founding: number;
  months: 4 | 12;
  status: Status;
}

export interface Division {
  slug: DivisionSlug;
  n: string;
  name: string;
  shortName: string;
  audience: string;
  audienceDetail: string;
  purpose: string;
  intro: string[];
  image: MediaKey;
  /** CSS colour token used as the division accent. */
  accent: string;
  tone: "dark" | "light" | "ivory";
  formats: ProgrammeFormat[];
  eligibility: string;
  delivery: string;
  structure: { phase: string; body: string }[];
  appliedLearning: string;
  mentorship: string;
  assessment: { method: string; body: string }[];
  faqs: FAQItem[];
}

const LIVE_ONLINE =
  "Live online, instructor-led sessions with guided laboratories, mentor reviews and collaborative project work in a cohort.";

export const DIVISIONS: Division[] = [
  {
    slug: "futurelab",
    n: "01",
    name: "OrbitIQ FutureLab",
    shortName: "FutureLab",
    audience: "School students · Early-stage learners",
    audienceDetail:
      "Curious school learners who want to see how science and technology are actually made. No prior programming experience is needed.",
    purpose:
      "Early exposure to science, technology, creativity, computational thinking and innovation.",
    intro: [
      "FutureLab introduces younger learners to the way scientists, engineers and designers think. Sessions are short, visual and hands-on, and every concept is paired with something the learner makes.",
      "The aim is not early specialisation. It is to build curiosity, confidence with computers and the habit of testing an idea rather than guessing.",
    ],
    image: "orrery",
    accent: "var(--sc-amber)",
    tone: "ivory",
    formats: [
      {
        id: "futurelab-4",
        name: "FutureLab Term",
        duration: "4 months",
        months: 4,
        bucket: "short",
        fee: 9999,
        founding: 4999,
        description:
          "Weekly live sessions, a guided build project and a closing showcase for families.",
        status: "verified",
      },
      {
        id: "futurelab-12",
        name: "FutureLab Year",
        duration: "12 months",
        months: 12,
        bucket: "medium",
        fee: 29999,
        founding: 14999,
        description:
          "The full FutureLab journey: three build cycles, a partner challenge and a year-end showcase.",
        status: "verified",
      },
    ],
    eligibility:
      "School students and early-stage learners (typically Grades 6–10). A parent or guardian must complete the application. A computer with a reliable internet connection is required.",
    delivery:
      "Live online sessions designed for younger learners, with age-appropriate pacing, guided activities and a supervised cohort environment.",
    structure: [
      {
        phase: "Explore",
        body: "Short concept sessions that introduce a big idea through demonstrations and questions.",
      },
      {
        phase: "Make",
        body: "Guided activities where learners build small programs, experiments or designs.",
      },
      {
        phase: "Create",
        body: "A personal or small-team project chosen from a set of guided briefs.",
      },
      { phase: "Showcase", body: "Learners present their project to mentors, peers and families." },
    ],
    appliedLearning:
      "Every session ends with a small artefact: a working program, an experiment log, a sketch or a prototype. Learners keep these in a simple digital portfolio.",
    mentorship:
      "Mentors give encouraging, specific feedback on each project and help learners recover when something does not work the first time.",
    assessment: [
      {
        method: "Activity completion",
        body: "Participation in guided activities and reflection prompts.",
      },
      {
        method: "Project showcase",
        body: "A short presentation of the final project and what the learner discovered.",
      },
      {
        method: "Mentor feedback",
        body: "Written feedback for learners and families. There are no high-stakes examinations.",
      },
    ],
    faqs: [
      {
        q: "Does my child need to know how to code?",
        a: "No. FutureLab programmes start from first steps and are designed for complete beginners.",
      },
      {
        q: "Is FutureLab a replacement for school?",
        a: "No. It is an enrichment programme that runs alongside regular schooling.",
      },
      {
        q: "How are online sessions supervised?",
        a: "Sessions are run by instructors in a managed online environment. Safeguarding guidelines for younger learners are shared with every family at enrolment.",
      },
    ],
  },
  {
    slug: "frontier-launchpad",
    n: "02",
    name: "OrbitIQ Frontier Launchpad",
    shortName: "Frontier Launchpad",
    audience: "PU students · School graduates · Pre-university learners",
    audienceDetail:
      "Pre-university learners from science, commerce and humanities streams who want to explore emerging fields before choosing a degree or career direction.",
    purpose:
      "Pre-university exploration and preparation for emerging academic and professional fields.",
    intro: [
      "Frontier Launchpad helps pre-university learners understand what fields such as artificial intelligence, software engineering, financial technology and the applied sciences actually involve.",
      "Learners build foundations, complete a real project and leave with a clearer, evidence-based sense of what they want to study next.",
    ],
    image: "depthBreadth",
    accent: "var(--sc-teal)",
    tone: "dark",
    formats: [
      {
        id: "launchpad-4",
        name: "Launchpad Programme",
        duration: "4 months",
        months: 4,
        bucket: "short",
        fee: 9999,
        founding: 4999,
        description:
          "Foundations, weekly labs and one exploration project, scheduled around school and board-examination calendars.",
        status: "verified",
      },
      {
        id: "launchpad-12",
        name: "Launchpad Year",
        duration: "12 months",
        months: 12,
        bucket: "medium",
        fee: 29999,
        founding: 14999,
        description:
          "The complete programme with a live industry-partner project and a pathway portfolio for degree and career choices.",
        status: "verified",
      },
    ],
    eligibility:
      "Learners currently in Class 11 or 12, or in the first or second year of PU, from any stream. Individual programmes list the subject knowledge they assume.",
    delivery: LIVE_ONLINE + " Schedules are set to work alongside school commitments.",
    structure: [
      {
        phase: "Foundations",
        body: "Core concepts, vocabulary and the mathematics each field depends on.",
      },
      {
        phase: "Applied modules",
        body: "Guided laboratories that turn the foundations into working examples.",
      },
      {
        phase: "Exploration project",
        body: "A substantial project that reflects how professionals in the field work.",
      },
      { phase: "Presentation", body: "A recorded or live presentation and a portfolio entry." },
    ],
    appliedLearning:
      "Learners complete applied exercises every week and a final exploration project, so their understanding is tested by building, not only by reading.",
    mentorship:
      "Mentors help learners scope a realistic project, review their work and talk through academic pathways in the field.",
    assessment: [
      {
        method: "Weekly exercises",
        body: "Short applied tasks checked for correctness and understanding.",
      },
      {
        method: "Concept reviews",
        body: "Low-stakes quizzes and explanations in the learner’s own words.",
      },
      {
        method: "Exploration project",
        body: "Evaluated on problem framing, technical work and clarity of explanation.",
      },
    ],
    faqs: [
      {
        q: "Will this help with board or entrance examinations?",
        a: "Launchpad is not examination coaching. It builds understanding of emerging fields that can inform degree and career choices.",
      },
      {
        q: "Can commerce or humanities students apply?",
        a: "Yes. The Business, Economics & Financial Technology programme is designed for commerce learners, and several programmes welcome learners from any stream.",
      },
    ],
  },
  {
    slug: "undergraduate-professional",
    n: "03",
    name: "OrbitIQ Undergraduate & Professional School",
    shortName: "Undergraduate & Professional School",
    audience: "Undergraduates · Graduates · Working professionals",
    audienceDetail:
      "Undergraduates studying BSc, BA, BCom, BBA, BCA, BE, BTech, BPharm and allied degrees, recent graduates, and working professionals who want industry-grade capability in AI, data, technology management and the computational life sciences.",
    purpose:
      "Industry-grade capability in applied AI, data, technology leadership and computational life sciences, alongside a degree or a career.",
    intro: [
      "The Undergraduate & Professional School brings undergraduates, graduates and working professionals into the same rigorous, project-led programmes. Learners build the capabilities that India’s applied-intelligence economy now asks for: engineering AI systems, turning data into decisions, leading technology change and applying computation to biology.",
      "Programmes run alongside a degree or a job. They are professional educational programmes, not BSc, BTech, MSc, MTech or MBA degrees, and lead to an institution-issued programme certificate and a portfolio of demonstrated work.",
    ],
    image: "moe",
    accent: "var(--sc-blue)",
    tone: "dark",
    formats: [
      {
        id: "fellowship",
        name: "OrbitIQ Frontier Fellowship",
        duration: "4 months",
        months: 4,
        bucket: "short",
        fee: 9999,
        founding: 4999,
        description:
          "An intensive format focused on one specialisation and a substantial project for an industry partner.",
        status: "verified",
      },
      {
        id: "professional",
        name: "Professional Programme",
        duration: "12 months",
        months: 12,
        bucket: "medium",
        fee: 29999,
        founding: 14999,
        description:
          "The complete programme: foundations, specialisation modules, partner studio projects and a defended capstone, scheduled around a degree or a working week.",
        status: "verified",
      },
    ],
    eligibility:
      "Learners enrolled in or completing an undergraduate degree, graduates, or working professionals. Each programme lists the technical background it assumes.",
    delivery:
      LIVE_ONLINE +
      " Sessions are scheduled to sit alongside a full-time degree or a working week.",
    structure: [
      {
        phase: "Foundations",
        body: "Mathematical, computational and domain foundations, taught from first principles.",
      },
      {
        phase: "Specialisation",
        body: "Professional-level modules with applied laboratories in every week.",
      },
      {
        phase: "Studio projects",
        body: "Team projects on real industry and research briefs, with code and design reviews.",
      },
      {
        phase: "Capstone",
        body: "An individual or team capstone presented and defended before mentors; presented to the industry partner where the brief came from.",
      },
    ],
    appliedLearning:
      "Every module includes applied laboratories and graded build exercises. Studio projects mirror professional engineering, analytics and research workflows, including version control, documentation and review.",
    mentorship:
      "Technical mentors review work at fixed checkpoints and give written feedback on code, analysis and reasoning, and help learners position their work for the next step in their career.",
    assessment: [
      {
        method: "Applied laboratories",
        body: "Exercises assessed for correctness, engineering quality and explanation.",
      },
      {
        method: "Technical evaluations",
        body: "Periodic assessments of conceptual understanding and problem-solving.",
      },
      {
        method: "Studio projects",
        body: "Team work assessed on contribution, technical quality and documentation.",
      },
      {
        method: "Capstone defence",
        body: "A live demonstration and question session on the final project.",
      },
    ],
    faqs: [
      {
        q: "Is this a degree?",
        a: "No. These are professional educational programmes leading to an institution-issued programme certificate. They are not BSc, BTech, MSc, MTech or MBA degrees.",
      },
      {
        q: "Can undergraduates and working professionals join the same programme?",
        a: "Yes, where the stated prerequisites are met. Mixed cohorts are deliberate: students bring fresh foundations, professionals bring real problems.",
      },
      {
        q: "Which formats are available for each programme?",
        a: "Every programme runs in two formats: a 4-month Frontier Fellowship and a 12-month Professional Programme.",
      },
      {
        q: "Will the programme count as university credit?",
        a: "Not automatically. Any credit recognition depends on your own university’s policies.",
      },
    ],
  },
  {
    slug: "research-discovery",
    n: "04",
    name: "OrbitIQ Research & Discovery Programmes",
    shortName: "Research & Discovery Programmes",
    audience:
      "Researchers · MSc/MTech graduates · Doctoral scholars · Medical and scientific professionals",
    audienceDetail:
      "Researchers who want stronger computational, methodological and communication capability for their own research.",
    purpose:
      "Scientific computing, research methodology, interdisciplinary investigation and research advancement.",
    intro: [
      "Research & Discovery Programmes are designed for people who already do research. They focus on the computational methods, experimental design and communication skills that research increasingly depends on.",
      "Learners work on their own research questions where possible. These are research-enrichment programmes, not doctoral degree programmes.",
    ],
    image: "chalkboard",
    accent: "var(--sc-teal)",
    tone: "dark",
    formats: [
      {
        id: "research-4",
        name: "Research Fellowship",
        duration: "4 months",
        months: 4,
        bucket: "short",
        fee: 9999,
        founding: 4999,
        description:
          "Method seminars, computational laboratories and one research project on your own question.",
        status: "verified",
      },
      {
        id: "research-12",
        name: "Research Programme",
        duration: "12 months",
        months: 12,
        bucket: "medium",
        fee: 29999,
        founding: 14999,
        description:
          "The full programme with an extended supervised project and a paper, poster or talk prepared for submission.",
        status: "verified",
      },
    ],
    eligibility:
      "Postgraduate learners, doctoral scholars, postdoctoral researchers, faculty members and research professionals. Some programmes assume programming experience; this is stated on each page.",
    delivery:
      "Live online research seminars, methods laboratories and supervised project consultations. Learners may bring their own research data and questions, subject to their institution’s policies.",
    structure: [
      {
        phase: "Methods seminars",
        body: "Critical treatment of methods, with discussion of published work.",
      },
      {
        phase: "Computational laboratories",
        body: "Hands-on work implementing methods on real research data.",
      },
      {
        phase: "Research project",
        body: "Application of the methods to the learner’s own question or a supplied problem.",
      },
      {
        phase: "Research communication",
        body: "A written report, talk or poster, reviewed by mentors.",
      },
    ],
    appliedLearning:
      "Learners apply each method to research problems, ideally their own, and document the work to the standard expected for peer review.",
    mentorship:
      "Research mentors discuss methodology, review analyses and give feedback on manuscripts and presentations.",
    assessment: [
      {
        method: "Methods laboratories",
        body: "Correct and well-justified application of research methods.",
      },
      {
        method: "Research project",
        body: "Assessed on rigour, reproducibility and interpretation.",
      },
      {
        method: "Communication output",
        body: "A report, poster or talk reviewed against academic standards.",
      },
    ],
    faqs: [
      {
        q: "Is this a PhD programme?",
        a: "No. Research & Discovery Programmes support researchers. They do not award doctoral degrees.",
      },
      {
        q: "Can I use my own research data?",
        a: "Where your institution permits it. You remain responsible for data-protection and ethics approvals.",
      },
      {
        q: "Will my work be published?",
        a: "Publication depends on external peer review. The programmes help you prepare work but cannot guarantee acceptance.",
      },
    ],
  },
  {
    slug: "executive-enterprise",
    n: "05",
    name: "ORBITIQ EXECUTIVE & ENTERPRISE ACADEMY",
    shortName: "Executive & Enterprise Academy",
    audience:
      "Corporate teams · Managers · Senior professionals · Entrepreneurs · Technology leaders",
    audienceDetail:
      "Corporate organisations, institutions, executive teams and working professionals adopting AI and advanced technology.",
    purpose:
      "Workforce capability development, AI adoption, technical transformation and executive education.",
    intro: [
      "The Executive & Enterprise Academy helps organisations build the capability to adopt AI responsibly and productively, from leadership understanding to hands-on engineering.",
      "Programmes are available as open-enrolment cohorts for individuals and as customised programmes designed with an organisation’s own teams and problems.",
    ],
    image: "pipeline",
    accent: "var(--sc-ivory)",
    tone: "light",
    formats: [
      {
        id: "executive-cohort",
        name: "Executive Cohort",
        duration: "4 months",
        months: 4,
        bucket: "short",
        fee: 9999,
        founding: 4999,
        description:
          "An open-enrolment cohort for leaders and professionals, built around a capability project.",
        status: "verified",
      },
      {
        id: "executive-programme",
        name: "Executive Programme",
        duration: "12 months",
        months: 12,
        bucket: "medium",
        fee: 29999,
        founding: 14999,
        description:
          "The complete programme: every module, a partner transformation project and a board-style review. Also available as a customised programme for your organisation.",
        status: "verified",
      },
    ],
    eligibility:
      "Executive programmes are designed for managers and leaders. Professional programmes assume relevant technical or analytical experience, stated on each page.",
    delivery:
      "Live online sessions, workshops and case-based discussion. Customised programmes can combine online delivery with formats agreed with the organisation.",
    structure: [
      {
        phase: "Orientation",
        body: "A shared understanding of the technology, its capabilities and its limits.",
      },
      {
        phase: "Applied workshops",
        body: "Case-based and hands-on sessions grounded in the participants’ context.",
      },
      {
        phase: "Capability project",
        body: "A team project or roadmap applied to a real organisational problem.",
      },
      {
        phase: "Review",
        body: "Presentation of the project to peers or the sponsoring leadership.",
      },
    ],
    appliedLearning:
      "Participants work on problems drawn from their own organisations wherever confidentiality permits.",
    mentorship:
      "Facilitators and technical mentors support teams through workshops and the capability project.",
    assessment: [
      {
        method: "Workshop participation",
        body: "Contribution to case discussions and applied exercises.",
      },
      {
        method: "Capability project",
        body: "A project, roadmap or prototype assessed for feasibility and rigour.",
      },
    ],
    faqs: [
      {
        q: "Can programmes be customised for our organisation?",
        a: "Yes. Customised programmes are designed with your team. Use the enterprise enquiry form to start a conversation.",
      },
      {
        q: "Do you work with our confidential data?",
        a: "Only under agreed confidentiality and data-handling terms. Many programmes use representative or synthetic data instead.",
      },
    ],
  },
];

export const divisionBySlug = (slug: string) => DIVISIONS.find((d) => d.slug === slug);
