import type { FAQItem, Status } from "./types";

export const ADMISSIONS_STATUS = {
  status: "verified" as Status,
  headline: "Applications are open for the founding cohort.",
  body: "Every programme runs in a 4-month and a 12-month format. Founding-cohort learners pay an inaugural fee and work on live projects with our industry partners from the first month.",
};

export const APPLICATION_STEPS = [
  {
    n: "01",
    title: "Explore programmes",
    body: "Use the programme finder to identify programmes that suit your stage, background and goals.",
  },
  {
    n: "02",
    title: "Choose a division",
    body: "Confirm the division and, where relevant, the programme format that fits you.",
  },
  {
    n: "03",
    title: "Check eligibility",
    body: "Review the prerequisites stated on the programme page.",
  },
  {
    n: "04",
    title: "Submit an application",
    body: "Complete the online application with your academic background and a short statement of interest.",
  },
  {
    n: "05",
    title: "Assessment",
    body: "Depending on the programme, a short task, conversation or portfolio review.",
  },
  {
    n: "06",
    title: "Admission decision",
    body: "You receive a decision with any conditions and the next steps for enrolment.",
  },
];

export const ASSESSMENT_PROCESS = [
  {
    title: "Application review",
    body: "Academic background, prerequisites and statement of interest.",
  },
  {
    title: "Readiness task",
    body: "For technical programmes, a short task that shows how you approach a problem. It is not a speed test.",
  },
  {
    title: "Conversation",
    body: "For advanced, research and executive programmes, a conversation about your goals and prior work.",
  },
  {
    title: "Decision",
    body: "Decisions are based on readiness and fit, and are shared with you along with your next steps for enrolment.",
  },
];

/** Fees for every programme. The founding (inaugural) cohort pays the reduced fee. */
export const FEE_PLANS = [
  { months: 4, label: "4-month programme", fee: 5000, founding: 2850 },
  { months: 12, label: "12-month programme", fee: 15000, founding: 7500 },
] as const;
export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export const FEES = {
  status: "verified" as Status,
  text: "Founding-cohort fees: the 4-month programme is ₹2,850 (regular fee ₹5,000) and the 12-month programme is ₹7,500 (regular fee ₹15,000). The same fees apply to every programme.",
};

export const SCHOLARSHIPS = {
  status: "verified" as Status,
  intro: "Scholarships reduce the founding-cohort fee further for learners who show exceptional ability, need or research promise.",
  concepts: [
    {
      title: "Merit scholarships",
      body: "Recognition for outstanding applicants based on demonstrated ability.",
    },
    {
      title: "Access scholarships",
      body: "Need-based support so that financial circumstances are not the deciding factor.",
    },
    {
      title: "Research scholarships",
      body: "Support for promising researchers in the Research & Discovery division.",
    },
    {
      title: "Early-learner scholarships",
      body: "Support for FutureLab and Launchpad learners from under-served schools.",
    },
  ],
};

export const ACADEMIC_CALENDAR = {
  status: "verified" as Status,
  text: "Programmes run in cohorts with fixed start dates. Your cohort calendar, session times and partner-project schedule are shared at enrolment.",
};

export const ADMISSIONS_FAQ: FAQItem[] = [
  {
    q: "When do applications open?",
    a: "Applications for the founding cohort are open now. Apply through the form on this page and admissions will confirm your cohort start date.",
  },
  {
    q: "Are the programmes degrees?",
    a: "No. They are professional educational programmes leading to an institution-issued programme certificate.",
  },
  {
    q: "Can I apply from a different discipline?",
    a: "Yes, where you meet the programme’s stated prerequisites. Many programmes are designed for learners from commerce, arts, life sciences and design.",
  },
  {
    q: "Are programmes online?",
    a: "Yes. The school currently operates online, with live instructor-led sessions and project work.",
  },
  {
    q: "What are the fees?",
    a: "Founding cohort: ₹2,850 for the 4-month programme (regular ₹5,000) and ₹7,500 for the 12-month programme (regular ₹15,000).",
  },
  {
    q: "Will I work on real industry projects?",
    a: "Yes. Every learner works on live briefs from OrbitIQ’s industry partners, such as building a website, running marketing, analysing data or developing a product, as part of the programme.",
  },
  {
    q: "Do you guarantee placements or internships?",
    a: "No. Career support is provided, but employment and internships depend on performance, selection and availability.",
  },
  {
    q: "How do I contact admissions?",
    a: "Use the enquiry form on this page, or email support@orbitiqlabs.space.",
  },
];
