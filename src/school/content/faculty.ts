import type { Status } from "./types";
import type { MediaKey } from "./media";

export type FacultyCategory =
  | "academic"
  | "research-scientist"
  | "technical-mentor"
  | "industry"
  | "visiting"
  | "supervisor"
  | "advisor";

export const FACULTY_CATEGORIES: { id: FacultyCategory; label: string; description: string }[] = [
  {
    id: "academic",
    label: "Academic Faculty",
    description: "Lead programme design and teach core modules.",
  },
  {
    id: "research-scientist",
    label: "Research Scientists",
    description: "Bring active research practice into seminars and projects.",
  },
  {
    id: "technical-mentor",
    label: "Technical Mentors",
    description: "Review code, models and analyses at project checkpoints.",
  },
  {
    id: "industry",
    label: "Industry Practitioners",
    description: "Teach applied sessions grounded in professional practice.",
  },
  {
    id: "visiting",
    label: "Visiting Experts",
    description: "Deliver masterclasses and Frontier Forum talks.",
  },
  {
    id: "supervisor",
    label: "Research Supervisors",
    description: "Guide extended research and advanced projects.",
  },
  {
    id: "advisor",
    label: "Academic Advisors",
    description: "Advise on curriculum, standards and academic direction.",
  },
];

export interface Profile {
  id: string;
  status: Status;
  category: FacultyCategory;
  name?: string;
  designation?: string;
  specialisation?: string;
  background?: string;
  bio?: string;
  interests?: string[];
  image?: MediaKey;
  /** Current employer, shown under the name on the faculty wall. */
  organisation?: string;
  links?: { label: string; href: string }[];
}

/**
 * Only verified people may appear with names. Everything else is a CMS-ready
 * placeholder rendered as an "Appointment forthcoming" card.
 */
export const PROFILES: Profile[] = [
  {
    id: "founder",
    status: "verified",
    category: "research-scientist",
    name: "Shetty Nihal Naveen",
    designation: "Founder & Chief Scientist, OrbitIQ Labs",
    specialisation: "AI for autonomous scientific discovery",
    background:
      "Founder of OrbitIQ Labs and lead of its research portfolio: Morbius, Prometheus, Parallax and Project Aethel.",
    bio: "Leads the scientific direction of OrbitIQ Labs and the educational vision of the school.",
    interests: [
      "Autonomous scientific discovery",
      "Agentic AI",
      "Scientific machine learning",
      "Foundation models for science",
    ],
    image: "founderPortrait",
    links: [{ label: "OrbitIQ Labs", href: "https://www.orbitiqlabs.space/" }],
  },
  /* Founder-supplied names and roles (Nov 2026). See CONTENT_REVIEW.md §13. */
  {
    id: "shamantha",
    status: "verified",
    category: "academic",
    name: "Dr Shamantha Rai",
    designation: "Dean of Academics, Sahyadri College of Engineering and Management",
    specialisation: "Academic leadership",
    organisation: "Sahyadri College of Engineering and Management",
  },
  {
    id: "karthik",
    status: "verified",
    category: "industry",
    name: "B Karthik Udupa",
    designation: "SOC Analyst, Wipfli",
    specialisation: "Security operations",
    organisation: "Wipfli",
  },
  {
    id: "rithvik",
    status: "verified",
    category: "industry",
    name: "Rithvik Shetty",
    designation: "Data Engineer, Novigo Solutions Pvt Ltd",
    specialisation: "Data engineering",
    organisation: "Novigo Solutions Pvt Ltd",
  },
  {
    id: "shrinidhi",
    status: "verified",
    category: "industry",
    name: "Shrinidhi Upadhyaya",
    designation: "DevOps Engineer, Creyente Infotech",
    specialisation: "DevOps",
    organisation: "Creyente Infotech",
  },
  {
    id: "ph-academic-ai",
    status: "pending",
    category: "academic",
    specialisation: "Artificial Intelligence & Data Science",
  },
  {
    id: "ph-academic-cs",
    status: "pending",
    category: "academic",
    specialisation: "Computer Science & Software Engineering",
  },
  {
    id: "ph-research-life",
    status: "pending",
    category: "research-scientist",
    specialisation: "Computational Life Sciences",
  },
  {
    id: "ph-mentor-robotics",
    status: "pending",
    category: "technical-mentor",
    specialisation: "Robotics & Autonomous Systems",
  },
  {
    id: "ph-industry-fintech",
    status: "pending",
    category: "industry",
    specialisation: "Financial Technology & Quantitative Analytics",
  },
  {
    id: "ph-visiting-geo",
    status: "pending",
    category: "visiting",
    specialisation: "Geospatial Science & Earth Observation",
  },
  {
    id: "ph-supervisor-sci",
    status: "pending",
    category: "supervisor",
    specialisation: "Scientific Computing",
  },
  { id: "ph-advisor", status: "pending", category: "advisor", specialisation: "Academic Advisory" },
];

export const EXPERTISE_AREAS = [
  "Artificial intelligence & machine learning",
  "Software & systems engineering",
  "Computational life sciences",
  "Scientific & high-performance computing",
  "Quantitative finance & analytics",
  "Robotics & autonomy",
  "Geospatial science & Earth observation",
  "Behavioural science & human-centred design",
  "Research methodology & scientific communication",
  "Technology leadership & enterprise transformation",
];
