/**
 * The OrbitIQ industry-partner model.
 *
 * Every enrolled learner works on live growth briefs for OrbitIQ's industry
 * partners: websites, portfolios, social media, ads and marketing, data, product
 * and AI. Partners grow with the learners' work and, in return, support the
 * school through sponsorship, investment and projects.
 *
 * "Bhandare Builders" is the founder's example of the kind of partner brief a
 * cohort takes on. It is shown as an example, not as a signed partner.
 */
export const PARTNER_EXAMPLE = {
  name: "Bhandare Builders",
  sector: "Real estate & construction",
  brief:
    "Grow enquiries for a new residential project and bring the business fully online, from its website to its weekly marketing.",
  goals: ["More qualified site-visit enquiries", "A brand people trust online", "Faster sales follow-up"],
};

export interface Squad {
  id: string;
  name: string;
  /** What the squad ships for the partner. */
  ships: string[];
  /** The growth number the partner watches. */
  metric: string;
  /** Example growth curve (index, not a reported result). */
  curve: number[];
  /** Programme slugs whose learners usually lead this squad. */
  from: string[];
  colour: string;
}

export const SQUADS: Squad[] = [
  {
    id: "web",
    name: "Website & product",
    ships: ["A fast project website", "Enquiry forms wired to sales", "A project showcase page"],
    metric: "Enquiries from the website",
    curve: [10, 12, 15, 22, 30, 41, 55, 63],
    from: ["launchpad-computer-science-software-development", "prof-ai-engineering-application-development"],
    colour: "#7fc8ff",
  },
  {
    id: "brand",
    name: "Brand & portfolio",
    ships: ["A portfolio of completed projects", "Brand guidelines", "Photography and walkthrough scripts"],
    metric: "Time visitors spend on the portfolio",
    curve: [20, 22, 26, 31, 38, 44, 49, 52],
    from: ["up-business-technology-management", "futurelab-science-technology-innovation"],
    colour: "#ffc94d",
  },
  {
    id: "social",
    name: "Social media",
    ships: ["A content calendar", "Weekly reels and posts", "Community replies within a day"],
    metric: "Followers and saves per post",
    curve: [8, 11, 14, 20, 27, 35, 46, 58],
    from: ["up-business-technology-management", "futurelab-computing-artificial-intelligence"],
    colour: "#ff6b9a",
  },
  {
    id: "ads",
    name: "Ads & growth marketing",
    ships: ["Search and social campaigns", "Landing-page A/B tests", "A cost-per-enquiry report"],
    metric: "Cost per qualified enquiry (lower is better)",
    curve: [60, 54, 50, 43, 37, 33, 29, 26],
    from: ["up-data-science-business-analytics", "up-business-technology-management"],
    colour: "#ff6b4a",
  },
  {
    id: "data",
    name: "Data & analytics",
    ships: ["A sales dashboard", "A demand forecast", "A weekly decision memo"],
    metric: "Decisions backed by a number",
    curve: [5, 9, 16, 24, 33, 42, 52, 60],
    from: ["up-data-science-business-analytics", "prof-data-analytics-decision-intelligence"],
    colour: "#6fe0a8",
  },
  {
    id: "ai",
    name: "AI & automation",
    ships: ["An enquiry-answering assistant", "Automatic lead scoring", "Follow-up reminders for sales"],
    metric: "Leads answered within five minutes",
    curve: [12, 18, 27, 38, 50, 61, 70, 78],
    from: ["up-applied-artificial-intelligence", "launchpad-artificial-intelligence-data-science"],
    colour: "#b892ff",
  },
];

/** The exchange that makes the model work, in order. */
export const PARTNER_LOOP = [
  { k: "Brief", body: "A partner business brings a real growth problem and its numbers." },
  { k: "Build", body: "Learner squads design, build and run the work, reviewed by mentors." },
  { k: "Grow", body: "The partner ships what learners make and grows with it." },
  { k: "Return", body: "Partners sponsor, invest in and bring new briefs to the school." },
];

export const PARTNER_CONTRAST = [
  {
    k: "A typical course",
    v: ["Mock case studies", "Graded by a rubric", "Work ends at submission"],
  },
  {
    k: "At OrbitIQ",
    v: [
      "Live briefs from partner businesses",
      "Judged by the partner’s growth",
      "Work ships and stays in your portfolio",
    ],
  },
];
