import type { Status } from "./types";
import type { MediaKey } from "./media";

export type NewsCategory =
  | "institutional"
  | "academic"
  | "research"
  | "student"
  | "faculty"
  | "industry"
  | "media"
  | "press"
  | "events";

export const NEWS_CATEGORIES: Record<NewsCategory, string> = {
  institutional: "Institutional News",
  academic: "Academic Announcements",
  research: "Research News",
  student: "Student Achievements",
  faculty: "Faculty Highlights",
  industry: "Industry Developments",
  media: "Media Coverage",
  press: "Press Releases",
  events: "Events & Highlights",
};

export interface Article {
  slug: string;
  title: string;
  category: NewsCategory;
  dek: string;
  /** ISO date once published. */
  date?: string;
  author: string;
  image: MediaKey;
  body: { h?: string; p: string }[];
  status: Status;
  featured?: boolean;
}

/**
 * DRAFT editorial copy describing the school itself. Nothing here has been
 * published. Do not add media coverage, student achievements or faculty
 * news until they are real.
 */
export const ARTICLES: Article[] = [
  {
    slug: "introducing-the-school",
    title: "Introducing OrbitIQ Labs School of Applied Intelligence & Research",
    category: "institutional",
    dek: "OrbitIQ Labs is developing an educational initiative built around a simple idea: learners should be able to investigate, build and apply what they study.",
    author: "OrbitIQ Labs",
    image: "news1",
    status: "draft",
    featured: true,
    body: [
      {
        p: "OrbitIQ Labs, the DeepTech organisation building infrastructure for autonomous science, is developing the School of Applied Intelligence & Research as its educational initiative.",
      },
      {
        h: "Why a school",
        p: "Building research systems has shown the company how much depends on people who can combine conceptual depth with the ability to build, test and explain. The school is designed to develop that combination across disciplines and stages of life.",
      },
      {
        h: "Five divisions",
        p: "The school is organised into five divisions, from FutureLab for school learners to the Executive & Enterprise Academy for organisations. Each division offers professional educational programmes designed for its learners.",
      },
      {
        h: "Online first",
        p: "The school will begin online, with live instructor-led sessions, applied laboratories, mentor reviews and project work in cohorts.",
      },
      {
        h: "What it is not",
        p: "The school is an independent educational initiative. Its programmes lead to institution-issued programme certificates, not university degrees.",
      },
    ],
  },
  {
    slug: "six-divisions-explained",
    title: "How the five academic divisions are structured",
    category: "academic",
    dek: "From school learners to the executive suite: the reasoning behind the school’s academic architecture.",
    author: "Office of Academics",
    image: "news2",
    status: "draft",
    body: [
      {
        p: "The school’s catalogue of 15 programmes is organised into five divisions, each designed around a stage of learning rather than a single discipline.",
      },
      {
        h: "Breadth with focus",
        p: "A commerce student, a biologist and an engineer should each find a programme that builds on what they already know. Prerequisites are stated plainly on every programme page.",
      },
    ],
  },
  {
    slug: "why-online-first",
    title: "Why the school is starting online",
    category: "institutional",
    dek: "An online-first model is a deliberate choice about access, focus and quality.",
    author: "OrbitIQ Labs",
    image: "news3",
    status: "draft",
    body: [
      {
        p: "Starting online lets the school bring together learners from many cities and disciplines and invest in teaching, mentorship and projects rather than buildings.",
      },
      {
        p: "Live online delivery lets every learner work with mentors and industry partners from day one, wherever they are.",
      },
    ],
  },
  {
    slug: "parent-systems-status",
    title: "Morbius, Prometheus, Parallax and Aethel: where OrbitIQ Labs’ systems stand",
    category: "research",
    dek: "A plain summary of the maturity of the parent company’s research systems.",
    author: "OrbitIQ Labs",
    image: "orrery",
    status: "draft",
    body: [
      {
        p: "Morbius, the AI Co-Scientist for autonomous scientific discovery, is listed as Live. Prometheus (life-sciences research) and Parallax (quantitative research) are In Beta. Project Aethel, a scientific foundation model, is Under Development.",
      },
      {
        p: "Learners may encounter the ideas behind these systems in their programmes. Participation in company projects is selective and supervised.",
      },
    ],
  },
  {
    slug: "frontier-forum",
    title: "Frontier Forum: a series on science and technology",
    category: "events",
    dek: "Talks, masterclasses and discussions for learners and the public.",
    author: "OrbitIQ Labs",
    image: "athenaeum",
    status: "draft",
    body: [
      {
        p: "The Frontier Forum is a series of online talks and discussions for learners and the public, run each cohort season.",
      },
    ],
  },
  {
    slug: "founding-cohort-applications",
    title: "Founding-cohort applications are open",
    category: "academic",
    dek: "Fees, formats and how to apply for the school’s inaugural cohort.",
    author: "Admissions",
    image: "pathway",
    status: "draft",
    body: [
      {
        p: "Applications for the founding cohort are open. Every programme runs in a 4-month format (₹4,999, regular ₹9,999) and a 12-month format (₹14,999, regular ₹29,999), with live industry-partner projects from the first month.",
      },
    ],
  },
];

export const articleBySlug = (slug: string) => ARTICLES.find((a) => a.slug === slug);
