import type { Status } from "./types";
import type { MediaKey } from "./media";

export interface EditorialProperty {
  slug: string;
  title: string;
  kind: "Magazine" | "Technical notes" | "Newsletter" | "Student publication";
  description: string;
  sections: string[];
  cadence: string;
  image: MediaKey;
  status: Status;
  /** Issue archive. Empty until real issues are published. Never invent issue numbers. */
  issues: { title: string; date: string; href?: string }[];
}

export const EDITORIAL: EditorialProperty[] = [
  {
    slug: "the-frontier-review",
    title: "The Frontier Review",
    kind: "Magazine",
    description:
      "An institutional digital magazine covering technology, science, interdisciplinary ideas, research perspectives and innovation.",
    sections: [
      "Long-form essays",
      "Interviews",
      "Interdisciplinary perspectives",
      "Visual explainers",
      "Book and paper reviews",
    ],
    cadence: "Periodic issues",
    image: "athenaeum",
    status: "proposed",
    issues: [],
  },
  {
    slug: "orbitiq-research-notes",
    title: "OrbitIQ Research Notes",
    kind: "Technical notes",
    description:
      "A publication and technical-note series for research insights, methods, selected student work and technical explorations.",
    sections: ["Methods notes", "Reproductions", "Selected student work", "Technical explorations"],
    cadence: "Published as notes are ready",
    image: "chalkboard",
    status: "proposed",
    issues: [],
  },
  {
    slug: "frontier-signals",
    title: "Frontier Signals",
    kind: "Newsletter",
    description:
      "A newsletter highlighting significant developments across AI, science, research and emerging technologies.",
    sections: ["Signals of the month", "Papers worth reading", "School updates", "Upcoming events"],
    cadence: "Monthly",
    image: "globalNetwork",
    status: "proposed",
    issues: [],
  },
  {
    slug: "student-edition",
    title: "Student Edition",
    kind: "Student publication",
    description:
      "A student-led editorial space featuring research discussions, projects, opinion pieces and technical explorations.",
    sections: ["Project stories", "Opinion", "Research discussions", "Explainers"],
    cadence: "Each cohort",
    image: "scholar",
    status: "proposed",
    issues: [],
  },
];

export const editorialBySlug = (slug: string) => EDITORIAL.find((e) => e.slug === slug);

export type DocCategory =
  | "Institutional Reports"
  | "Programme Brochures"
  | "Academic Policies"
  | "Admissions Documents"
  | "Programme Guidelines"
  | "Student Handbook"
  | "Research Reports"
  | "Publications"
  | "Annual Review"
  | "Privacy & Data Policies"
  | "Terms & Conditions";

export const DOC_CATEGORIES: DocCategory[] = [
  "Institutional Reports",
  "Programme Brochures",
  "Academic Policies",
  "Admissions Documents",
  "Programme Guidelines",
  "Student Handbook",
  "Research Reports",
  "Publications",
  "Annual Review",
  "Privacy & Data Policies",
  "Terms & Conditions",
];

export interface InstitutionDoc {
  id: string;
  title: string;
  category: DocCategory;
  description: string;
  updated?: string;
  /** PDF in /public/school/docs/<id>.pdf. */
  file?: string;
  /** Internal page that also holds the document, if any. */
  page?: string;
  status: Status;
}

const DOC_LIST: InstitutionDoc[] = [
  {
    id: "prospectus",
    title: "School Prospectus",
    category: "Programme Brochures",
    description: "An overview of the school, its five divisions and its 15 programmes.",
    status: "forthcoming",
  },
  {
    id: "catalogue",
    title: "Programme Catalogue",
    category: "Programme Brochures",
    description: "Programme-by-programme details, prerequisites and formats.",
    page: "/school/academics",
    status: "draft",
  },
  {
    id: "academic-policy",
    title: "Academic Integrity Policy",
    category: "Academic Policies",
    description: "Standards for original work, collaboration and the use of AI tools.",
    status: "forthcoming",
  },
  {
    id: "assessment-policy",
    title: "Assessment Policy",
    category: "Academic Policies",
    description: "How learners are assessed and how certificates are issued.",
    status: "forthcoming",
  },
  {
    id: "admissions-guide",
    title: "Admissions Guidelines",
    category: "Admissions Documents",
    description: "Eligibility, application steps and assessment process.",
    page: "/school/admissions",
    status: "draft",
  },
  {
    id: "programme-guidelines",
    title: "Programme Guidelines",
    category: "Programme Guidelines",
    description: "Expectations for sessions, projects and mentor reviews.",
    status: "forthcoming",
  },
  {
    id: "handbook",
    title: "Student Handbook",
    category: "Student Handbook",
    description: "Community guidelines, online conduct, safeguarding and support.",
    status: "forthcoming",
  },
  {
    id: "research-report",
    title: "Research & Innovation Report",
    category: "Research Reports",
    description: "Student research, conference work and innovation projects.",
    status: "unavailable",
  },
  {
    id: "institutional-report",
    title: "Institutional Report",
    category: "Institutional Reports",
    description: "Progress of the school against its stated plans.",
    status: "unavailable",
  },
  {
    id: "annual-review",
    title: "Annual Review",
    category: "Annual Review",
    description: "A yearly account of the school’s academic and community activity.",
    status: "unavailable",
  },
  {
    id: "publications-list",
    title: "Publications List",
    category: "Publications",
    description: "Research outputs involving the school’s learners and mentors.",
    status: "unavailable",
  },
  {
    id: "privacy",
    title: "Privacy & Data Policy",
    category: "Privacy & Data Policies",
    description: "How the school collects, uses and protects personal data.",
    page: "/school/disclosures#privacy",
    status: "draft",
  },
  {
    id: "terms",
    title: "Terms & Conditions",
    category: "Terms & Conditions",
    description: "Terms governing programmes and the use of this website.",
    page: "/school/disclosures#terms",
    status: "draft",
  },
  {
    id: "disclosure",
    title: "Programme Disclosure Statement",
    category: "Terms & Conditions",
    description: "The school’s educational status, certificates and the limits of its claims.",
    page: "/school/disclosures",
    status: "draft",
  },
];
/** Every institutional document is published as /public/school/docs/<id>.pdf. */
export const DOCUMENTS: InstitutionDoc[] = DOC_LIST.map((d) => ({
  ...d,
  file: `/school/docs/${d.id}.pdf`,
  status: "verified",
}));
