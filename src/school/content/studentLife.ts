import type { Status } from "./types";
import type { MediaKey } from "./media";

export const SOCIETIES: {
  id: string;
  name: string;
  short: string;
  body: string;
  activities: string[];
  image: MediaKey;
  status: Status;
}[] = [
  {
    id: "ai-data",
    name: "Artificial Intelligence & Data Science Society",
    short: "AI & Data",
    body: "Reading groups on recent papers, model-building sprints and evaluation challenges.",
    activities: ["Paper reading circles", "Kaggle-style sprints", "Model evaluation challenges"],
    image: "moe",
    status: "proposed",
  },
  {
    id: "software",
    name: "Software Engineering Society",
    short: "Software",
    body: "Open-source contribution nights, code reviews and system-design discussions.",
    activities: ["Open-source sprints", "Peer code review", "System design clinics"],
    image: "pipeline",
    status: "proposed",
  },
  {
    id: "robotics",
    name: "Robotics & Autonomous Systems Society",
    short: "Robotics",
    body: "Simulation challenges, autonomy algorithms and hardware build logs.",
    activities: ["Simulation leagues", "Autonomy algorithm study", "Build logs"],
    image: "roboticLab",
    status: "proposed",
  },
  {
    id: "life-sciences",
    name: "Computational Life Sciences Society",
    short: "Life Sciences",
    body: "Bioinformatics workshops, journal clubs and protein-structure explorations.",
    activities: ["Journal clubs", "Bioinformatics workshops", "Structure challenges"],
    image: "multimodal",
    status: "proposed",
  },
  {
    id: "earth",
    name: "Earth & Geospatial Intelligence Society",
    short: "Earth & Geospatial",
    body: "Satellite-imagery projects, climate data stories and mapping challenges.",
    activities: ["Mapping challenges", "Climate data stories", "Imagery labs"],
    image: "layers",
    status: "proposed",
  },
  {
    id: "research-comms",
    name: "Research & Scientific Communication Society",
    short: "Research & Communication",
    body: "Writing workshops, talk rehearsals and the student editorial team.",
    activities: ["Writing workshops", "Talk rehearsals", "Editorial team"],
    image: "publications",
    status: "proposed",
  },
];

export const STUDENT_EVENTS = [
  "Technical seminars",
  "Masterclasses",
  "Research talks",
  "Online workshops",
  "Hackathons",
  "Project demonstrations",
];

export const COLLABORATION = [
  {
    title: "Interdisciplinary projects",
    body: "Teams formed across divisions so that a biologist, an engineer and a designer can work on the same problem.",
  },
  {
    title: "Peer learning",
    body: "Learners explain concepts to one another in structured peer sessions. Teaching is one of the fastest ways to learn.",
  },
  {
    title: "Study groups",
    body: "Small cohort groups that meet online between sessions to work through exercises together.",
  },
  {
    title: "Collaborative challenges",
    body: "Short team challenges that reward clear division of work and good communication.",
  },
];

export const STUDENT_PUBLICATIONS = [
  {
    title: "The Frontier Review",
    body: "Student contributions to the institutional magazine, selected through editorial review.",
  },
  {
    title: "Student Research Notes",
    body: "Short technical notes documenting student projects and findings.",
  },
  {
    title: "Student Editorial Features",
    body: "Opinion, interviews and explanatory pieces written and edited by learners.",
  },
];

export const RECOGNITION = [
  {
    title: "Research presentations",
    body: "Opportunities to present strong work at institutional forums.",
  },
  {
    title: "Technical project showcases",
    body: "Selected projects featured in the online Student Showcase.",
  },
  {
    title: "Merit awards",
    body: "Recognition for outstanding work in each programme, once criteria are published.",
  },
  {
    title: "Scholarships",
    body: "Scholarships will be listed here once the scholarship framework is established.",
  },
  {
    title: "Achievement recognition",
    body: "Acknowledgement of learner achievements beyond the programme.",
  },
];

export const COMMUNITY_DAY = [
  {
    time: "Morning",
    title: "Live session",
    body: "An instructor-led session with the cohort, recorded for revision.",
  },
  {
    time: "Afternoon",
    title: "Applied laboratory",
    body: "Guided exercises, with mentors available in the project channel.",
  },
  {
    time: "Evening",
    title: "Study group",
    body: "Peers work through problems together in small online groups.",
  },
  {
    time: "Weekly",
    title: "Society meet-up",
    body: "Technical societies host talks, sprints and reading groups.",
  },
  {
    time: "Monthly",
    title: "Showcase",
    body: "Learners demonstrate projects to the wider community.",
  },
];
