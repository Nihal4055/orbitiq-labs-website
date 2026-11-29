import type { Status } from "./types";
import type { MediaKey } from "./media";

export const FOUNDER = {
  status: "verified" as Status,
  name: "Shetty Nihal Naveen",
  title: "Founder & Chief Scientist, OrbitIQ Labs",
  image: "founderStage" as MediaKey,
  portrait: "founderPortrait" as MediaKey,
  stage: "founderLecture" as MediaKey,
  /** Verified from the parent site. */
  facts: [
    "Founder & Chief Scientist of OrbitIQ Labs, a DeepTech organisation building infrastructure for autonomous scientific discovery.",
    "Leads OrbitIQ Labs’ research portfolio, including Morbius, Prometheus, Parallax and Project Aethel.",
  ],
  message: {
    /** DRAFT — awaiting founder approval. Must not be presented as a verified quotation. */
    status: "draft" as Status,
    eyebrow: "A message from the founder",
    headline: "Building a Different Future for Applied Education.",
    lead: "Education should not end with the ability to explain a concept. It should create the ability to investigate, build and apply it. OrbitIQ Labs School of Applied Intelligence & Research was built to bring that philosophy into a multidisciplinary educational environment — where scientific thinking, technical creation and real-world application work together.",
    body: [
      "At OrbitIQ Labs we build systems that help scientists move from a question to evidence to a result. Doing that work has taught us how much capability depends on people who can think across disciplines, write code that others can trust and defend a conclusion with evidence.",
      "Too often, education separates understanding from making. Students learn about technology without building it, and learn about research without doing it. The school is our attempt to close that gap for learners at every stage, from school students meeting computation for the first time to researchers and organisations adopting AI in their own work.",
      "We are starting online, deliberately. It lets us bring together learners from different cities and disciplines and focus on what matters most: rigorous teaching, real projects and honest feedback.",
      "We will grow carefully, and we will be clear about what we are and what we are not. What we promise is a serious education in applied intelligence, connected to an organisation that builds the technology it teaches.",
    ],
  },
};

export const LEADERSHIP_NOTE = {
  status: "pending" as Status,
  text: "The school’s academic leadership brings together OrbitIQ Labs’ research team, academic leaders and practitioners from industry.",
};
