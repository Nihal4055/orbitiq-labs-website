import type { Status } from "./types";
import type { MediaKey } from "./media";

export type EventCategory =
  | "frontier-forum"
  | "masterclass"
  | "seminar"
  | "expert-talk"
  | "workshop"
  | "industry"
  | "demonstration"
  | "discussion"
  | "challenge";

export const EVENT_CATEGORIES: Record<EventCategory, string> = {
  "frontier-forum": "Frontier Forum",
  masterclass: "Scientific masterclasses",
  seminar: "Research seminars",
  "expert-talk": "Expert talks",
  workshop: "Technical workshops",
  industry: "Industry sessions",
  demonstration: "Student demonstrations",
  discussion: "Research discussions",
  challenge: "Innovation challenges",
};

export interface Speaker {
  name: string;
  role: string;
  status: Status;
}

export interface SchoolEvent {
  slug: string;
  title: string;
  /** Short theme label shown on the homepage event reel. */
  kicker?: string;
  /** Slot id of a looping film (`<id>.mp4` in the slots folder). */
  video?: string;
  category: EventCategory;
  summary: string;
  body: string[];
  format: string;
  /** ISO date when confirmed. Undefined renders as "Date to be announced". */
  date?: string;
  status: Status;
  image: MediaKey;
  speakers: Speaker[];
  agenda?: string[];
  gallery?: MediaKey[];
  past?: boolean;
}

/** All events are proposed formats. No dates or speakers are confirmed. */
export const EVENTS: SchoolEvent[] = [
  {
    slug: "thinking-about-thinking",
    title: "Thinking About Thinking: Metacognition in the Age of AI",
    kicker: "Metacognition",
    category: "frontier-forum",
    summary:
      "An opening Frontier Forum on how learners notice, question and improve their own reasoning, and why that matters more when AI can produce an answer in seconds.",
    body: [
      "Metacognition is the habit of watching your own thinking: knowing what you understand, spotting where you are guessing, and choosing how to learn next.",
      "This session asks what happens to that habit when an AI system can draft the answer for you, and how a school built around building and defending work can strengthen it instead of replacing it.",
    ],
    format: "Live online · Open to the public",
    status: "proposed",
    image: "athenaeum",
    video: "event1",
    speakers: [{ name: "Speakers to be announced", role: "", status: "pending" }],
    agenda: ["Opening remarks", "Keynote", "Panel discussion", "Audience questions"],
  },
  {
    slug: "what-is-intelligence",
    title: "What Is Intelligence, Really? From Prediction to Applied Intelligence",
    kicker: "Applied intelligence",
    category: "masterclass",
    summary:
      "A masterclass on the gap between producing outputs and understanding, and what it takes to turn intelligence into something that works on a real problem.",
    body: [
      "Models can predict the next word, the next frame or the next price. This masterclass asks what is missing between that and intelligence that reasons, adapts and can be trusted.",
      "It connects the idea to the school’s approach: learning that is only complete when it has been applied, tested and explained.",
    ],
    format: "Live online · Registration required",
    status: "proposed",
    image: "reasoningLoop",
    video: "event2",
    speakers: [{ name: "Speaker to be confirmed", role: "", status: "pending" }],
    agenda: [
      "What we mean by intelligence",
      "Prediction versus understanding",
      "Applying it",
      "Q&A",
    ],
  },
  {
    slug: "chasing-time",
    title: "Chasing Time: How Fast Can Anyone Really Learn?",
    kicker: "Time & mastery",
    category: "discussion",
    summary:
      "A conversation on speed, attention and the long arc of mastery: when to sprint, when to slow down, and how builders use time well.",
    body: [
      "Technology moves fast and learners feel pressure to keep up. This discussion looks at how people actually get good at hard things, and why deliberate practice beats rushing.",
      "Expect ideas you can use: planning deep work, learning in short cycles, and knowing when a skill has really landed.",
    ],
    format: "Live online discussion",
    status: "proposed",
    image: "chalkboard",
    video: "event3",
    speakers: [{ name: "Speakers to be confirmed", role: "", status: "pending" }],
  },
  {
    slug: "into-orbit-spacetech",
    title: "Into Orbit: Building Intelligence for SpaceTech",
    kicker: "SpaceTech",
    category: "workshop",
    summary:
      "A hands-on workshop on how AI helps plan missions, read satellite data and keep spacecraft on course, and where India’s space sector is heading.",
    body: [
      "Participants would work with open orbital and Earth-observation data to see how intelligent systems support space missions, from trajectory questions to image analysis.",
      "The session is designed for learners from any background who are curious about building for the space economy.",
    ],
    format: "Live online workshop · Laptop required",
    status: "proposed",
    image: "layers",
    video: "event4",
    speakers: [{ name: "Facilitator to be confirmed", role: "", status: "pending" }],
  },
  {
    slug: "industry-session-fintech",
    title: "Industry Session: Inside Quantitative Research",
    category: "industry",
    summary: "A session on how evidence-grounded quantitative research is done.",
    body: [
      "A practitioner-led look at research workflows, validation and the risks of overfitting in quantitative work.",
    ],
    format: "Live online",
    status: "proposed",
    image: "causal",
    speakers: [{ name: "Speaker to be confirmed", role: "", status: "pending" }],
  },
  {
    slug: "student-demo-day",
    title: "Student Demonstration Day",
    category: "demonstration",
    summary: "A showcase where learners present completed projects.",
    body: [
      "Learners from across divisions would demonstrate projects and answer questions from mentors and peers.",
    ],
    format: "Live online showcase",
    status: "proposed",
    image: "founderStage",
    speakers: [],
  },
  {
    slug: "frontier-challenge",
    title: "Frontier Challenge: Interdisciplinary Build Sprint",
    category: "challenge",
    summary: "A team challenge combining learners from different disciplines.",
    body: [
      "Teams would be given a real-world problem brief and a fixed time to build and present a solution.",
    ],
    format: "Online · Team-based",
    status: "proposed",
    image: "moe",
    speakers: [],
  },
];

export const eventBySlug = (slug: string) => EVENTS.find((e) => e.slug === slug);
