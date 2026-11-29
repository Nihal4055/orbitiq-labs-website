import type { Status } from "./types";

/**
 * Proposed initiatives. Set `active: false` to hide an initiative from the site
 * without deleting its content.
 */
export interface Initiative {
  id: string;
  title: string;
  body: string;
  status: Status;
  active: boolean;
  group: "innovation" | "institutional" | "community";
}

export const INITIATIVES: Initiative[] = [
  {
    id: "innovation-challenges",
    group: "innovation",
    title: "Student Innovation Challenges",
    body: "Time-boxed challenges in which teams tackle a defined technical or scientific problem and present working solutions.",
    status: "proposed",
    active: true,
  },
  {
    id: "venture-development",
    group: "innovation",
    title: "Technical Venture Development",
    body: "Guidance for learners turning a project into a product or venture: customer discovery, prototyping and planning.",
    status: "proposed",
    active: true,
  },
  {
    id: "prototype-demos",
    group: "innovation",
    title: "Prototype Demonstrations",
    body: "Regular online sessions where learners demonstrate prototypes and receive structured feedback.",
    status: "proposed",
    active: true,
  },
  {
    id: "build-projects",
    group: "innovation",
    title: "Interdisciplinary Build Projects",
    body: "Projects that deliberately combine learners from different divisions and disciplines.",
    status: "proposed",
    active: true,
  },
  {
    id: "research-to-application",
    group: "innovation",
    title: "Research-to-Application Projects",
    body: "Projects that take a research result and ask what it would take to apply it in practice.",
    status: "proposed",
    active: true,
  },
  {
    id: "innovation-mentorship",
    group: "innovation",
    title: "Innovation Mentorship",
    body: "Mentor support for learners developing original technical ideas beyond their programme.",
    status: "proposed",
    active: true,
  },

  {
    id: "frontier-forum",
    group: "institutional",
    title: "Frontier Forum",
    body: "A public series of talks and discussions on science, technology and their consequences.",
    status: "proposed",
    active: true,
  },
  {
    id: "frontier-review",
    group: "institutional",
    title: "The Frontier Review",
    body: "The institutional digital magazine on technology, science and interdisciplinary ideas.",
    status: "proposed",
    active: true,
  },
  {
    id: "applied-portfolio",
    group: "institutional",
    title: "Applied Intelligence Portfolio",
    body: "A structured record of each learner’s demonstrated work across programmes.",
    status: "proposed",
    active: true,
  },
  {
    id: "scholarships",
    group: "institutional",
    title: "Scholarship programme",
    body: "A merit- and need-based scholarship framework, to be published once established.",
    status: "proposed",
    active: true,
  },

  {
    id: "societies",
    group: "community",
    title: "Technical Societies",
    body: "Six learner-led societies organised around shared technical interests.",
    status: "proposed",
    active: true,
  },
  {
    id: "showcase",
    group: "community",
    title: "Student Showcase",
    body: "An online showcase of completed student projects.",
    status: "proposed",
    active: true,
  },
];

export const activeInitiatives = (group?: Initiative["group"]) =>
  INITIATIVES.filter((i) => i.active && (!group || i.group === group));

export const CAREER_PILLARS = [
  {
    id: "development",
    title: "Technical capability development",
    body: "Every programme is designed around skills that can be demonstrated, not just listed.",
  },
  {
    id: "portfolio",
    title: "Professional portfolio",
    body: "The Applied Intelligence Portfolio records projects, code, analyses and presentations with mentor commentary.",
  },
  {
    id: "resume",
    title: "Resume and profile preparation",
    body: "Guidance on presenting technical work in resumes, GitHub profiles and professional networks.",
  },
  {
    id: "interviews",
    title: "Technical interviews",
    body: "Practice in problem-solving, system design and research interviews, with feedback.",
  },
  {
    id: "exposure",
    title: "Industry exposure",
    body: "Sessions with practitioners on how the work is actually done in industry and research.",
  },
  {
    id: "projects",
    title: "Applied project experience",
    body: "Substantial projects framed around real problems, documented to professional standards.",
  },
  {
    id: "entrepreneurship",
    title: "Entrepreneurship",
    body: "Support for learners who want to build products or ventures from their work.",
  },
  {
    id: "guidance",
    title: "Career guidance",
    body: "Conversations about pathways, further study and how to position your work.",
  },
  {
    id: "opportunities",
    title: "Internship and employment opportunities",
    body: "Opportunities at OrbitIQ Labs or elsewhere may be shared when available, subject to selection.",
  },
];

export const CAREER_DISCLAIMERS = [
  "Employment is not guaranteed.",
  "Internships are subject to selection and availability.",
  "Participation in commercial projects is selective.",
  "Career outcomes depend on skills, performance, market requirements and available opportunities.",
];

/** Configurable opportunity list. Empty until real roles exist. */
export interface Opportunity {
  id: string;
  title: string;
  team: string;
  type: "Internship" | "Research assistantship" | "Full-time" | "Project";
  location: string;
  summary: string;
  status: "open" | "closed";
  applyHref?: string;
}
export const OPPORTUNITIES: Opportunity[] = [];
