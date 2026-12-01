/**
 * Academic programme catalogue — final list (15 programmes, 5 divisions).
 *
 * Titles come from the founder's final list and must not be renamed casually.
 * Every programme runs in a 4-month and a 12-month format (see divisions.ts) and
 * carries the founding-cohort fees in admissions.ts.
 */
import type { MediaKey } from "./media";
import type { DivisionSlug } from "./divisions";
import { DIVISIONS } from "./divisions";
import type { Status } from "./types";

export type Stage =
  | "school"
  | "pre-university"
  | "undergraduate"
  | "graduate"
  | "professional"
  | "doctoral"
  | "executive";
export type Background =
  | "any"
  | "science"
  | "engineering"
  | "computing"
  | "commerce"
  | "business"
  | "arts"
  | "biology"
  | "pharmacy-medicine"
  | "mathematics-physics"
  | "geography-earth"
  | "psychology"
  | "design";
export type Interest =
  | "ai-data"
  | "software"
  | "business-finance"
  | "life-sciences"
  | "research"
  | "leadership"
  | "science-innovation";
export type Objective = "explore" | "career" | "specialise" | "research" | "lead" | "venture";
export type AdmissionStatus = "interest" | "upcoming" | "open" | "closed";

export const STAGES: Record<Stage, string> = {
  school: "School learners",
  "pre-university": "PU / Class 11–12",
  undergraduate: "Undergraduate",
  graduate: "Graduate / Postgraduate",
  professional: "Working professional",
  doctoral: "Doctoral & research",
  executive: "Executive / organisation",
};
export const BACKGROUNDS: Record<Background, string> = {
  any: "Any background",
  science: "Science (BSc / PU Science)",
  engineering: "Engineering (BE / BTech)",
  computing: "Computing (BCA / CS)",
  commerce: "Commerce (BCom)",
  business: "Business (BBA / MBA)",
  arts: "Arts & Humanities (BA)",
  biology: "Biology & Life Sciences",
  "pharmacy-medicine": "Pharmacy & Medical sciences",
  "mathematics-physics": "Mathematics & Physics",
  "geography-earth": "Geography & Earth sciences",
  psychology: "Psychology & Social sciences",
  design: "Design & Media",
};
export const INTERESTS: Record<Interest, string> = {
  "ai-data": "AI & Data",
  software: "Software & Computing",
  "business-finance": "Business & Technology Management",
  "life-sciences": "Life Sciences & Biomedicine",
  research: "Research & Scientific Discovery",
  leadership: "Leadership & Transformation",
  "science-innovation": "Science & Innovation",
};
export const OBJECTIVES: Record<Objective, string> = {
  explore: "Explore a field",
  career: "Build career-ready skills",
  specialise: "Specialise technically",
  research: "Advance my research",
  lead: "Lead transformation",
  venture: "Build a venture or product",
};
export const ADMISSION_LABEL: Record<AdmissionStatus, string> = {
  interest: "Founding cohort open",
  upcoming: "Next intake open",
  open: "Applications open",
  closed: "Applications closed",
};

export interface Module {
  title: string;
  /** One line: what the learner can do after this module. */
  outcome: string;
  topics: string[];
}

export interface Programme {
  slug: string;
  n: string;
  division: DivisionSlug;
  title: string;
  /** Strategic purpose, as approved. */
  short: string;
  /** One-line hero statement. */
  tagline: string;
  overview: string[];
  /** Why this capability matters now, for India's applied-intelligence future. */
  whyNow: string;
  whoShouldApply: string;
  areas: string[];
  modules: Module[];
  /** Three signature learning experiences. */
  signature: { title: string; body: string }[];
  /** Tools and technologies learners work with. */
  tools: string[];
  /** Approximate share of learning time (draft, sums to 100). */
  mix: { label: string; value: number }[];
  capstone: { title: string; body: string };
  outcomes: string[];
  projects: string[];
  careers: string[];
  prerequisites: string;
  stages: Stage[];
  backgrounds: Background[];
  interests: Interest[];
  objectives: Objective[];
  image: MediaKey;
  /** Format ids from the division. Omit to offer all of the division's formats. */
  formats?: string[];
  admission: AdmissionStatus;
  status: Status;
}

type Draft = Omit<Programme, "admission" | "status"> &
  Partial<Pick<Programme, "admission" | "status">>;
const P = (d: Draft): Programme => ({ admission: "open", status: "verified", ...d });

const MIX = (build: number, learn: number, research: number, present: number) => [
  { label: "Building & labs", value: build },
  { label: "Concepts & theory", value: learn },
  { label: "Research & inquiry", value: research },
  { label: "Presenting & review", value: present },
];

export const PROGRAMMES: Programme[] = [
  /* ───────────────────────────── 01 FutureLab ───────────────────────────── */
  P({
    slug: "futurelab-science-technology-innovation",
    n: "01",
    division: "futurelab",
    title: "Programme in Science, Technology & Innovation",
    short:
      "Broad introduction to scientific thinking, engineering, invention and emerging technologies.",
    tagline: "Ask why. Test it. Build what comes next.",
    overview: [
      "Learners discover how scientists and engineers ask questions, design fair tests and turn observations into explanations. Each week opens a real phenomenon, from motion and energy to materials, and connects it to the technologies built on it.",
      "The programme closes with an invention project: learners spot a real problem around them, then design, prototype, test and present a solution.",
    ],
    whyNow:
      "The next generation of Indian scientists and engineers starts with curiosity that is taught to become method. FutureLab gives school learners that method early.",
    whoShouldApply:
      "School learners who enjoy asking ‘why’, taking things apart and making things work.",
    areas: [
      "Scientific method",
      "Engineering design",
      "Energy & motion",
      "Materials",
      "Emerging technologies",
      "Invention",
    ],
    modules: [
      {
        title: "Thinking like a scientist",
        outcome: "Design and run a fair test",
        topics: ["Questions and hypotheses", "Variables and controls", "Lab notebooks"],
      },
      {
        title: "Measuring the world",
        outcome: "Turn observations into data and graphs",
        topics: ["Units and estimation", "Tables and graphs", "Spotting patterns"],
      },
      {
        title: "How things work",
        outcome: "Explain the science behind everyday machines",
        topics: ["Forces and energy", "Simple machines", "Circuits and sensors"],
      },
      {
        title: "Emerging technologies",
        outcome: "Describe how frontier tech is built on basic science",
        topics: ["Robotics", "Biotechnology", "Space and satellites"],
      },
      {
        title: "From problem to invention",
        outcome: "Prototype, test and improve a solution",
        topics: ["Finding a real problem", "Sketching and prototyping", "Testing and iterating"],
      },
    ],
    signature: [
      {
        title: "Kitchen-table experiments",
        body: "Weekly investigations with everyday materials, recorded in a real lab notebook.",
      },
      {
        title: "Inventors’ studio",
        body: "Guided design sprints that turn an idea into a working prototype.",
      },
      {
        title: "Family showcase",
        body: "Learners present their invention live to mentors, peers and families.",
      },
    ],
    tools: [
      "Lab notebook",
      "Sensors & micro:bit",
      "Tinkercad",
      "Spreadsheets",
      "Simple circuits",
      "Camera & video",
    ],
    mix: MIX(45, 25, 15, 15),
    capstone: {
      title: "Invention showcase",
      body: "A working prototype that solves a small, real problem, presented with the experiment that proves it works.",
    },
    outcomes: [
      "Design and run a simple fair test",
      "Record, graph and interpret experimental data",
      "Explain a scientific idea clearly to others",
      "Prototype and improve a solution to a real problem",
    ],
    projects: [
      "A home-science investigation with a full lab log",
      "A sensor-based gadget that measures something useful",
      "An invention prototype with a test report",
    ],
    careers: [
      "Science & engineering pathways",
      "Design & invention",
      "Research careers",
      "Technology entrepreneurship",
    ],
    prerequisites: "None beyond age-appropriate school science.",
    stages: ["school"],
    backgrounds: ["any"],
    interests: ["science-innovation"],
    objectives: ["explore"],
    image: "orrery",
    admission: "upcoming",
  }),
  P({
    slug: "futurelab-computing-artificial-intelligence",
    n: "02",
    division: "futurelab",
    title: "Programme in Computing & Artificial Intelligence",
    short:
      "Early exposure to programming, computational thinking, AI and practical technology development.",
    tagline: "Write your first program. Train your first AI.",
    overview: [
      "Learners write their first programs, learn to break problems into steps and build small apps and games. They then look inside simple AI systems to see how machines learn from examples.",
      "Responsible use of AI runs through every module: learners test where systems fail and discuss fairness, privacy and safety.",
    ],
    whyNow:
      "Every career the next generation enters will involve working with AI. Learning to build it, not only use it, is the new literacy.",
    whoShouldApply: "School learners curious about how apps, games and AI tools are actually made.",
    areas: [
      "Computational thinking",
      "Programming",
      "Apps & games",
      "AI literacy",
      "Responsible AI",
      "Digital making",
    ],
    modules: [
      {
        title: "Computational thinking",
        outcome: "Break any problem into steps a computer can follow",
        topics: ["Decomposition", "Algorithms", "Debugging"],
      },
      {
        title: "First programs",
        outcome: "Write and debug small interactive programs",
        topics: ["Variables and loops", "Conditions and events", "Scratch to Python"],
      },
      {
        title: "Apps & games",
        outcome: "Build and share a small app or game",
        topics: ["User input", "Game logic", "Publishing your work"],
      },
      {
        title: "Inside an AI",
        outcome: "Train and test a simple machine-learning model",
        topics: ["Learning from examples", "Image and sound classifiers", "When AI gets it wrong"],
      },
      {
        title: "Build with AI",
        outcome: "Use AI responsibly inside a working project",
        topics: ["Prompting well", "Checking AI answers", "Privacy and safety"],
      },
    ],
    signature: [
      {
        title: "Code clubs",
        body: "Live pair-programming sessions where learners build together.",
      },
      {
        title: "Teach the machine",
        body: "Learners train classifiers on data they collect themselves.",
      },
      { title: "Demo day", body: "Every learner ships and demos a working app or AI project." },
    ],
    tools: ["Scratch", "Python", "Teachable Machine", "p5.js", "Jupyter", "GitHub basics"],
    mix: MIX(50, 25, 10, 15),
    capstone: {
      title: "A smart app of your own",
      body: "An app or game that uses a model the learner trained, with an honest note on where it fails.",
    },
    outcomes: [
      "Write and debug programs in Python",
      "Explain how a machine-learning model is trained",
      "Identify the limits and risks of AI tools",
      "Build and present a small intelligent application",
    ],
    projects: [
      "An interactive game or story",
      "A trained image or sound classifier",
      "A ‘where does the AI fail’ investigation",
    ],
    careers: [
      "Computer science pathways",
      "AI & data science pathways",
      "Game & app development",
      "Digital creativity",
    ],
    prerequisites: "None. Comfortable using a computer and the internet.",
    stages: ["school"],
    backgrounds: ["any"],
    interests: ["ai-data", "software"],
    objectives: ["explore"],
    image: "reasoningLoop",
    admission: "upcoming",
  }),

  /* ───────────────────────────── 02 Frontier Launchpad ───────────────────────────── */
  P({
    slug: "launchpad-artificial-intelligence-data-science",
    n: "01",
    division: "frontier-launchpad",
    title: "Programme in Artificial Intelligence & Data Science",
    short: "AI foundations, data analysis, machine learning, generative AI and applied projects.",
    tagline: "From data to models to real AI applications, before your degree begins.",
    overview: [
      "A rigorous introduction to how data is collected, analysed and used to train intelligent systems. Learners program in Python, apply statistics to real datasets, build machine-learning models and create generative-AI applications.",
      "It gives an accurate picture of what studying AI and data science involves, and leaves learners with a portfolio that shows it.",
    ],
    whyNow:
      "India is building one of the world’s largest AI workforces. Learners who start with real foundations at the pre-university stage enter their degrees ahead.",
    whoShouldApply:
      "PU and Class 11–12 learners, and recent school graduates, considering AI, data science, computer science or quantitative degrees.",
    areas: [
      "Python",
      "Statistics",
      "Data analysis",
      "Machine learning",
      "Generative AI",
      "AI ethics",
    ],
    modules: [
      {
        title: "Python for data",
        outcome: "Clean, explore and visualise a real dataset",
        topics: ["Programming fundamentals", "pandas and plotting", "Reproducible notebooks"],
      },
      {
        title: "Statistics that matter",
        outcome: "Quantify uncertainty and avoid false conclusions",
        topics: ["Distributions and sampling", "Correlation vs causation", "Hypothesis testing"],
      },
      {
        title: "Machine learning",
        outcome: "Train, evaluate and improve predictive models",
        topics: ["Regression and classification", "Train/test splits", "Overfitting"],
      },
      {
        title: "Generative AI",
        outcome: "Build an application on top of a language model",
        topics: ["How LLMs work", "Prompting and retrieval", "Evaluating outputs"],
      },
      {
        title: "Applied project",
        outcome: "Take a question from data to presented answer",
        topics: ["Choosing a problem", "Building the model", "Presenting findings"],
      },
    ],
    signature: [
      {
        title: "Real public datasets",
        body: "Learners work with open Indian datasets on health, climate, cricket and cities.",
      },
      {
        title: "GenAI build sprint",
        body: "A weekend sprint to build and evaluate an LLM-powered tool.",
      },
      {
        title: "Portfolio from day one",
        body: "Every notebook and model is published to a personal portfolio.",
      },
    ],
    tools: [
      "Python",
      "pandas",
      "scikit-learn",
      "Jupyter",
      "Hugging Face",
      "OpenAI / open-source LLM APIs",
      "GitHub",
    ],
    mix: MIX(50, 25, 10, 15),
    capstone: {
      title: "Data-to-decision project",
      body: "An end-to-end analysis or AI application on a real dataset, with an honest evaluation and a live presentation.",
    },
    outcomes: [
      "Analyse and visualise a real dataset in Python",
      "Train and evaluate a machine-learning model",
      "Build a small generative-AI application",
      "Explain statistical uncertainty and AI limitations",
    ],
    projects: [
      "A public-data analysis report",
      "A prediction model with an honest evaluation",
      "An LLM-powered study or research assistant",
    ],
    careers: [
      "BTech / BSc in AI, data science or CS",
      "Statistics & mathematics degrees",
      "Data analysis",
      "AI research pathways",
    ],
    prerequisites: "Class 10 mathematics. No programming experience required.",
    stages: ["pre-university"],
    backgrounds: ["science", "commerce", "any"],
    interests: ["ai-data"],
    objectives: ["explore", "career"],
    image: "moe",
  }),
  P({
    slug: "launchpad-computer-science-software-development",
    n: "02",
    division: "frontier-launchpad",
    title: "Programme in Computer Science & Software Development",
    short:
      "Programming, software engineering, web technologies, databases and application development.",
    tagline: "Ship real software before you sit in your first lecture.",
    overview: [
      "Learners move from writing small programs to building complete web applications backed by a database. They learn the data structures and algorithms behind software and the engineering habits professionals rely on.",
      "By the end, every learner has designed, built and deployed an application of their own.",
    ],
    whyNow:
      "Software is the infrastructure of the digital economy. Learners who can build and ship it carry that capability into any degree or career.",
    whoShouldApply:
      "PU and Class 11–12 learners, and school graduates, who enjoy programming or want to find out whether software engineering suits them.",
    areas: [
      "Programming",
      "Data structures",
      "Algorithms",
      "Web technologies",
      "Databases",
      "Software engineering",
    ],
    modules: [
      {
        title: "Programming foundations",
        outcome: "Write structured, tested programs",
        topics: ["Control flow and functions", "Problem-solving patterns", "Testing your code"],
      },
      {
        title: "Data structures & algorithms",
        outcome: "Choose the right structure and algorithm for a problem",
        topics: ["Lists, maps and trees", "Searching and sorting", "Complexity intuition"],
      },
      {
        title: "Web technologies",
        outcome: "Build responsive, interactive web interfaces",
        topics: ["HTML, CSS and JavaScript", "React basics", "APIs"],
      },
      {
        title: "Databases",
        outcome: "Model data and query it with SQL",
        topics: ["Relational design", "SQL", "Connecting an app to a database"],
      },
      {
        title: "Application development",
        outcome: "Design, build and deploy a full application",
        topics: ["Git and code review", "Deployment", "Documentation"],
      },
    ],
    signature: [
      {
        title: "Build in public",
        body: "Learners work in Git from the first week, with real pull requests and reviews.",
      },
      {
        title: "Algorithm gym",
        body: "Weekly problem sets that sharpen reasoning, not just syntax.",
      },
      { title: "Launch day", body: "Every learner deploys a live application with a public URL." },
    ],
    tools: [
      "Python",
      "JavaScript",
      "React",
      "SQL / PostgreSQL",
      "Git & GitHub",
      "VS Code",
      "Vercel",
    ],
    mix: MIX(55, 25, 5, 15),
    capstone: {
      title: "Your first full-stack application",
      body: "A deployed web application with a database, written in a reviewed codebase and demoed live.",
    },
    outcomes: [
      "Write structured, tested programs",
      "Choose appropriate data structures and algorithms",
      "Build and deploy a database-backed web application",
      "Collaborate using Git and code review",
    ],
    projects: [
      "An algorithm visualiser",
      "A full-stack web application",
      "A team project using pull requests and review",
    ],
    careers: [
      "Computer science & engineering degrees",
      "Software development",
      "Product engineering",
      "Competitive programming",
    ],
    prerequisites: "Class 10 mathematics. Some programming exposure helpful but not required.",
    stages: ["pre-university"],
    backgrounds: ["science", "any"],
    interests: ["software"],
    objectives: ["explore", "career"],
    image: "pipeline",
  }),

  P({
    slug: "launchpad-business-economics-financial-technology",
    n: "03",
    division: "frontier-launchpad",
    title: "Programme in Business, Economics & Financial Technology",
    short:
      "Economics, finance, entrepreneurship, financial technology and the data skills that connect them.",
    tagline: "Understand how money moves, then build what moves it.",
    overview: [
      "Learners explore how markets, businesses and money actually work: supply and demand, inflation, budgets, banking and investing, and the financial technology now running underneath all of them.",
      "Every concept is tested on a live problem. Learners model a small business, analyse real market data, design a fintech product and work with an OrbitIQ industry partner on its pricing, marketing or finances.",
    ],
    whyNow:
      "India is building the world’s most advanced digital payments system. Learners who understand both the economics and the technology behind it are ready for commerce, finance and entrepreneurship degrees.",
    whoShouldApply:
      "PU and Class 11–12 learners from commerce, science or humanities who are curious about business, finance, markets or starting something of their own.",
    areas: [
      "Economics",
      "Personal & corporate finance",
      "Entrepreneurship",
      "Digital payments",
      "Fintech",
      "Business analytics",
    ],
    modules: [
      {
        title: "How economies work",
        outcome: "Explain markets, prices and policy with real data",
        topics: [
          "Supply, demand and prices",
          "Inflation and interest rates",
          "Reading economic data",
        ],
      },
      {
        title: "Money, finance & investing",
        outcome: "Read financial statements and compare investments",
        topics: ["Budgets and compounding", "Financial statements", "Risk and return"],
      },
      {
        title: "Entrepreneurship & business models",
        outcome: "Design and test a small business model",
        topics: ["Customer discovery", "Unit economics", "Pricing and marketing"],
      },
      {
        title: "Financial technology",
        outcome: "Explain how digital payments and fintech products work",
        topics: [
          "UPI and digital payments",
          "Lending, credit and risk",
          "Blockchain, with its limits",
        ],
      },
      {
        title: "Data for business decisions",
        outcome: "Turn business data into a recommendation",
        topics: [
          "Spreadsheets and charts",
          "Intro to Python for data",
          "Presenting a recommendation",
        ],
      },
    ],
    signature: [
      {
        title: "Market simulation",
        body: "Teams run a simulated market, set prices and watch supply and demand respond.",
      },
      {
        title: "Partner business sprint",
        body: "Learners work on the pricing, marketing or finances of a real OrbitIQ industry partner.",
      },
      {
        title: "Fintech pitch day",
        body: "Teams design a fintech product and pitch it to mentors from industry.",
      },
    ],
    tools: [
      "Excel / Google Sheets",
      "Python",
      "Canva",
      "UPI sandbox apps",
      "Notion",
      "Public market data",
    ],
    mix: MIX(40, 30, 10, 20),
    capstone: {
      title: "A business or fintech plan that holds up",
      body: "A business or fintech product plan with a financial model, market evidence and a pitch, presented to industry mentors.",
    },
    outcomes: [
      "Explain how markets, prices and interest rates behave",
      "Read financial statements and model a budget",
      "Design and test a small business model",
      "Explain how digital payments and fintech products work",
    ],
    projects: [
      "A market simulation report",
      "A financial model for a small business",
      "A fintech product pitch",
    ],
    careers: [
      "Commerce, economics & finance degrees",
      "BBA & management programmes",
      "Fintech & banking",
      "Entrepreneurship",
    ],
    prerequisites: "Class 10 mathematics. No prior commerce or programming knowledge needed.",
    stages: ["pre-university"],
    backgrounds: ["commerce", "science", "any"],
    interests: ["business-finance"],
    objectives: ["explore", "venture"],
    image: "causal",
  }),
  /* ───────────────────────────── 03 Undergraduate & Professional School ───────────────────────────── */
  P({
    slug: "up-applied-artificial-intelligence",
    n: "01",
    division: "undergraduate-professional",
    title: "Graduate Programme in Applied Artificial Intelligence",
    short:
      "Advanced AI engineering, agentic systems, machine learning, deployment and intelligent applications.",
    tagline: "Engineer the AI systems that will run the next decade.",
    overview: [
      "An advanced programme for learners who want to build AI systems that work reliably in production and in research. It covers modern model architectures, fine-tuning, retrieval, agentic systems and rigorous evaluation, through to deployment and monitoring.",
      "The programme draws directly on how OrbitIQ Labs builds agentic research systems, where every output must be traceable, tested and honest about its limits.",
    ],
    whyNow:
      "Organisations across India are moving from AI pilots to AI in production. The scarce skill is engineering systems that are reliable, evaluated and safe to deploy.",
    whoShouldApply:
      "Undergraduates in later years, graduates and engineers with programming and ML fundamentals who want to build advanced AI systems.",
    areas: [
      "Deep learning",
      "Foundation models",
      "Agentic systems",
      "Evaluation",
      "MLOps",
      "Intelligent applications",
    ],
    modules: [
      {
        title: "Machine learning foundations",
        outcome: "Build and evaluate models with mathematical confidence",
        topics: ["Linear algebra and optimisation", "Supervised learning", "Model evaluation"],
      },
      {
        title: "Deep learning",
        outcome: "Train and debug modern neural architectures",
        topics: ["Training dynamics", "CNNs and transformers", "Efficient inference"],
      },
      {
        title: "Foundation models",
        outcome: "Fine-tune and ground large models for a domain",
        topics: ["Fine-tuning and adapters", "Retrieval-augmented generation", "Multimodal models"],
      },
      {
        title: "Agentic AI systems",
        outcome: "Design multi-step, tool-using agents that can be trusted",
        topics: ["Planning and tool use", "Multi-agent design", "Failure analysis"],
      },
      {
        title: "Evaluation & safety",
        outcome: "Prove what a system does, and where it fails",
        topics: ["Benchmark design", "Robustness and red-teaming", "Responsible deployment"],
      },
      {
        title: "Deployment & MLOps",
        outcome: "Ship and operate AI in production",
        topics: ["Serving and monitoring", "Cost and latency", "Governance"],
      },
    ],
    signature: [
      {
        title: "Agent engineering lab",
        body: "Build and stress-test multi-agent systems modelled on research workflows.",
      },
      {
        title: "Evaluation clinics",
        body: "Mentor-led reviews where every claim about a model must be backed by tests.",
      },
      {
        title: "DeepTech exposure",
        body: "Selected learners may be considered for supervised work in OrbitIQ Labs environments.",
      },
    ],
    tools: [
      "Python",
      "PyTorch",
      "Hugging Face",
      "LangGraph",
      "vector databases",
      "Docker",
      "FastAPI",
      "Weights & Biases",
    ],
    mix: MIX(50, 25, 10, 15),
    capstone: {
      title: "A production-grade AI system",
      body: "An agentic or model-based system deployed with monitoring and a full evaluation suite, defended before mentors.",
    },
    outcomes: [
      "Fine-tune and deploy foundation models",
      "Design and evaluate agentic AI systems",
      "Build rigorous evaluation and monitoring",
      "Operate AI systems responsibly in production",
    ],
    projects: [
      "A fine-tuned domain model",
      "A multi-agent system with an evaluation harness",
      "A deployed AI application with monitoring",
    ],
    careers: [
      "AI / ML engineering",
      "Applied AI research",
      "AI platform engineering",
      "Technical leadership in AI",
    ],
    prerequisites: "Python proficiency and working knowledge of machine learning fundamentals.",
    stages: ["undergraduate", "graduate", "professional"],
    backgrounds: ["engineering", "computing", "science", "mathematics-physics"],
    interests: ["ai-data", "software"],
    objectives: ["specialise", "career"],
    image: "moe",
  }),
  P({
    slug: "up-data-science-business-analytics",
    n: "02",
    division: "undergraduate-professional",
    title: "Programme in Data Science & Business Analytics",
    short:
      "Applied statistics, predictive modelling, data engineering, business intelligence and decision science.",
    tagline: "Turn data into decisions that change outcomes.",
    overview: [
      "For learners who want to lead data work in organisations. The programme combines statistical depth and modern data engineering with the communication and product sense needed to change real decisions.",
      "Learners work on realistic problems across marketing, operations, finance and product, from raw data to a recommendation leaders act on.",
    ],
    whyNow:
      "Every sector in India is generating more data than it can use. Organisations need people who can turn it into decisions, not just dashboards.",
    whoShouldApply:
      "Undergraduates, graduates and analysts from engineering, science, commerce or economics moving into data science.",
    areas: [
      "Applied statistics",
      "Predictive modelling",
      "Data engineering",
      "Business intelligence",
      "Experimentation",
      "Decision science",
    ],
    modules: [
      {
        title: "Applied statistics",
        outcome: "Model data and reason about uncertainty",
        topics: ["Regression and GLMs", "Bayesian thinking", "Diagnostics"],
      },
      {
        title: "Predictive modelling",
        outcome: "Build and interpret predictive models",
        topics: ["Classification and forecasting", "Feature engineering", "Interpretability"],
      },
      {
        title: "Data engineering",
        outcome: "Build reliable data pipelines",
        topics: ["SQL at scale", "Pipelines and orchestration", "Data quality"],
      },
      {
        title: "Business intelligence",
        outcome: "Design metrics and dashboards that inform decisions",
        topics: ["Metrics design", "Dashboards", "Data storytelling"],
      },
      {
        title: "Decision science",
        outcome: "Estimate the effect of a decision before scaling it",
        topics: ["A/B testing", "Causal inference", "Optimisation"],
      },
    ],
    signature: [
      {
        title: "Decision rooms",
        body: "Learners present recommendations to mentors playing the leadership team.",
      },
      {
        title: "Messy-data labs",
        body: "Real, imperfect datasets that must be cleaned, joined and trusted.",
      },
      {
        title: "Case library",
        body: "Business cases from retail, fintech, healthcare and logistics.",
      },
    ],
    tools: ["Python", "SQL", "dbt", "Power BI / Tableau", "scikit-learn", "Airflow", "Excel"],
    mix: MIX(45, 25, 10, 20),
    capstone: {
      title: "Analytics strategy for a real problem",
      body: "A complete analysis, pipeline and dashboard ending in a recommendation, presented to a mock leadership panel.",
    },
    outcomes: [
      "Build and interpret statistical and ML models",
      "Engineer reliable data pipelines",
      "Design experiments and estimate causal effects",
      "Communicate analysis that drives decisions",
    ],
    projects: [
      "A forecasting system for operations",
      "A causal analysis of an intervention",
      "A decision dashboard with a recommendation memo",
    ],
    careers: [
      "Data science",
      "Business & product analytics",
      "Decision science",
      "Analytics leadership",
    ],
    prerequisites: "Quantitative coursework; basic programming helpful.",
    stages: ["undergraduate", "graduate", "professional"],
    backgrounds: ["engineering", "science", "commerce", "business", "mathematics-physics"],
    interests: ["ai-data", "business-finance"],
    objectives: ["career", "specialise"],
    image: "causal",
  }),
  P({
    slug: "up-business-technology-management",
    n: "03",
    division: "undergraduate-professional",
    title: "Programme in Business & Technology Management",
    short:
      "Technology strategy, digital transformation, product management, innovation and technology-led organisations.",
    tagline: "Lead at the point where business meets technology.",
    overview: [
      "For learners who want to lead technology products, ventures and transformations. The programme combines strategy and management with enough technical depth to work credibly with engineers and data teams.",
      "Learners take a product or transformation from opportunity to plan, with a prototype and a business case.",
    ],
    whyNow:
      "Technology-led organisations need leaders who understand both the business and the build. That combination is rare, and increasingly decisive.",
    whoShouldApply:
      "Undergraduates, graduates, managers and founders from any discipline interested in product, strategy or technology leadership.",
    areas: [
      "Technology strategy",
      "Digital transformation",
      "Product management",
      "Innovation",
      "Technology for managers",
      "Ventures",
    ],
    modules: [
      {
        title: "Technology strategy",
        outcome: "Analyse how technology reshapes a market",
        topics: ["Platforms and ecosystems", "Build vs buy", "Competitive dynamics"],
      },
      {
        title: "Product management",
        outcome: "Take a product from discovery to roadmap",
        topics: ["Customer discovery", "Prioritisation", "Product metrics"],
      },
      {
        title: "Technology for managers",
        outcome: "Work credibly with engineering and data teams",
        topics: [
          "How software and AI are built",
          "No-code prototyping",
          "Reading technical trade-offs",
        ],
      },
      {
        title: "Digital transformation",
        outcome: "Plan and govern an organisational change",
        topics: ["Operating models", "Change management", "AI adoption"],
      },
      {
        title: "Innovation & ventures",
        outcome: "Build a credible business case or venture plan",
        topics: ["Business models", "Unit economics", "Pitching"],
      },
    ],
    signature: [
      {
        title: "Product studio",
        body: "Teams run real customer discovery and ship a working prototype.",
      },
      {
        title: "Boardroom simulations",
        body: "Learners defend strategy and investment decisions under questioning.",
      },
      {
        title: "Founder conversations",
        body: "Sessions on building technology organisations from the inside.",
      },
    ],
    tools: [
      "Figma",
      "Notion",
      "No-code builders",
      "Excel financial models",
      "Analytics dashboards",
      "AI assistants",
    ],
    mix: MIX(35, 30, 15, 20),
    capstone: {
      title: "A product or transformation plan",
      body: "A validated product concept or transformation roadmap with prototype, business case and pitch.",
    },
    outcomes: [
      "Develop a technology strategy",
      "Lead product decisions with evidence",
      "Plan and govern a digital transformation",
      "Build and pitch a credible business case",
    ],
    projects: [
      "A customer-discovery report",
      "A working product prototype",
      "A transformation roadmap and pitch",
    ],
    careers: [
      "Product management",
      "Technology consulting",
      "Digital transformation leadership",
      "Startup founding",
    ],
    prerequisites: "None beyond current undergraduate enrolment or a completed degree.",
    stages: ["undergraduate", "graduate", "professional"],
    backgrounds: ["any", "business", "commerce", "engineering", "arts"],
    interests: ["business-finance", "leadership"],
    objectives: ["lead", "venture", "career"],
    image: "pathway",
  }),
  P({
    slug: "up-biotechnology-computational-life-sciences",
    n: "04",
    division: "undergraduate-professional",
    title: "Programme in Biotechnology & Computational Life Sciences",
    short:
      "Bioinformatics, computational biology, biological data science and AI-assisted life-science research.",
    tagline: "Where biology becomes computation, and computation becomes discovery.",
    overview: [
      "For life-science learners who want to work with biological data computationally. Learners start with programming and statistics, then move through genomics, protein structure and biological data science to AI-assisted research.",
      "The programme draws on the scientific context of OrbitIQ Labs’ work on agentic intelligence for the life sciences.",
    ],
    whyNow:
      "India’s biotechnology and pharmaceutical sectors are becoming data-driven. Biologists who can compute, and computational people who understand biology, are in short supply.",
    whoShouldApply:
      "BSc Biology, Biotechnology, Microbiology, BPharm and allied undergraduates and graduates, and life-science professionals. No prior coding required.",
    areas: [
      "Bioinformatics",
      "Computational biology",
      "Genomics",
      "Protein structure",
      "Biological data science",
      "AI for life sciences",
    ],
    modules: [
      {
        title: "Programming for biologists",
        outcome: "Write code to handle biological data",
        topics: ["Python and R", "Biological file formats", "Reproducible notebooks"],
      },
      {
        title: "Bioinformatics",
        outcome: "Align, annotate and compare sequences",
        topics: ["Sequence alignment", "Genomic databases", "Phylogenetics"],
      },
      {
        title: "Biological data science",
        outcome: "Analyse omics data with correct statistics",
        topics: ["Transcriptomics", "Statistical testing", "Visualising omics"],
      },
      {
        title: "Structural & computational biology",
        outcome: "Model proteins and molecular interactions",
        topics: ["Protein structure", "AI structure prediction", "Docking"],
      },
      {
        title: "AI-assisted life-science research",
        outcome: "Use AI to accelerate a research question, with verification",
        topics: ["Literature agents", "ML on biological data", "Validation and provenance"],
      },
    ],
    signature: [
      {
        title: "Dry-lab sessions",
        body: "Weekly computational labs on real genomic and protein datasets.",
      },
      {
        title: "Research journal club",
        body: "Learners critique recent computational biology papers.",
      },
      {
        title: "AI-for-biology studio",
        body: "Applying agentic research tools to a life-science question.",
      },
    ],
    tools: ["Python", "R / Bioconductor", "Biopython", "BLAST", "AlphaFold", "PyMOL", "Jupyter"],
    mix: MIX(45, 25, 20, 10),
    capstone: {
      title: "A computational biology study",
      body: "An end-to-end analysis of a real biological dataset, written up as a research note and defended.",
    },
    outcomes: [
      "Analyse sequence and omics data with code",
      "Apply correct statistics to biological data",
      "Run structural and molecular modelling workflows",
      "Use AI tools in life-science research responsibly",
    ],
    projects: [
      "A genome-annotation exercise",
      "A differential-expression analysis",
      "A structure-based study of a target protein",
    ],
    careers: [
      "Bioinformatics",
      "Computational biology",
      "Biotech & pharma data science",
      "Life-science research",
    ],
    prerequisites: "Undergraduate study in a life-science, pharmacy or related discipline.",
    stages: ["undergraduate", "graduate", "professional"],
    backgrounds: ["biology", "pharmacy-medicine", "science"],
    interests: ["life-sciences", "ai-data"],
    objectives: ["specialise", "career", "research"],
    image: "multimodal",
  }),

  /* ───────────────────────────── 04 Research & Discovery ───────────────────────────── */
  P({
    slug: "research-ai-for-scientific-research",
    n: "01",
    division: "research-discovery",
    title: "Programme in AI for Scientific Research",
    short:
      "AI-assisted literature discovery, scientific reasoning, hypothesis development, research automation and computational experimentation.",
    tagline: "Put AI to work inside your research loop, with the rigour science demands.",
    overview: [
      "For researchers who want to use AI in their own work: literature discovery, scientific reasoning, hypothesis development, research automation and computational experiments, with the verification discipline that research requires.",
      "The programme draws directly on OrbitIQ Labs’ work on infrastructure for autonomous scientific discovery.",
    ],
    whyNow:
      "AI is changing how research is done. Researchers who learn to use it rigorously will set the pace of discovery in Indian science.",
    whoShouldApply:
      "Researchers, MSc/MTech graduates, doctoral scholars, faculty and medical and scientific professionals in any discipline.",
    areas: [
      "Literature discovery",
      "Scientific reasoning",
      "Hypothesis development",
      "Research automation",
      "Computational experiments",
      "Verification",
    ],
    modules: [
      {
        title: "AI in the research loop",
        outcome: "Know where AI helps research, and where it harms it",
        topics: ["Provenance and traceability", "Ethics and disclosure", "Failure modes"],
      },
      {
        title: "AI-assisted literature discovery",
        outcome: "Run a systematic review with AI, and audit it",
        topics: ["Search and synthesis agents", "Evidence graphs", "Audit trails"],
      },
      {
        title: "Scientific reasoning & hypotheses",
        outcome: "Generate and stress-test hypotheses with AI support",
        topics: ["Hypothesis generation", "Confound detection", "Experimental design"],
      },
      {
        title: "Research automation",
        outcome: "Automate repeatable parts of your workflow",
        topics: ["Agentic workflows", "Data pipelines", "Reproducibility"],
      },
      {
        title: "Computational experimentation",
        outcome: "Apply ML to your own research data",
        topics: ["Small-data methods", "Simulation", "Interpretability"],
      },
    ],
    signature: [
      {
        title: "Bring your research",
        body: "Every lab is applied to the learner’s own question where possible.",
      },
      {
        title: "Audit everything",
        body: "AI-generated claims are traced to evidence before they are used.",
      },
      {
        title: "Research Notes",
        body: "Strong work may be considered for OrbitIQ Research Notes after review.",
      },
    ],
    tools: [
      "Python",
      "Research agents",
      "Zotero",
      "Jupyter",
      "scikit-learn / PyTorch",
      "Knowledge graphs",
      "LaTeX",
    ],
    mix: MIX(35, 20, 35, 10),
    capstone: {
      title: "An AI-accelerated research study",
      body: "A study on the researcher’s own question using AI tools, with a full audit of every AI-assisted step.",
    },
    outcomes: [
      "Integrate AI tools into a research workflow with verification",
      "Run and audit an AI-assisted literature review",
      "Generate and evaluate hypotheses with AI support",
      "Report AI use transparently in publications",
    ],
    projects: [
      "An AI-assisted systematic review with audit",
      "An automated analysis pipeline for your data",
      "A methods note on AI use",
    ],
    careers: [
      "Academic research",
      "Industrial R&D",
      "Research-software roles",
      "Scientific AI roles",
    ],
    prerequisites: "Active research involvement. Basic programming helpful.",
    stages: ["doctoral", "graduate", "professional"],
    backgrounds: [
      "science",
      "biology",
      "engineering",
      "mathematics-physics",
      "pharmacy-medicine",
      "any",
    ],
    interests: ["research", "ai-data"],
    objectives: ["research"],
    image: "reasoningLoop",
  }),
  P({
    slug: "research-computational-biology-biomedical-data-science",
    n: "02",
    division: "research-discovery",
    title: "Programme in Computational Biology & Biomedical Data Science",
    short:
      "Genomics, bioinformatics, biomedical datasets, computational biology and AI applications in healthcare research.",
    tagline: "Advanced computation for the questions that matter in health.",
    overview: [
      "For life-science, biomedical and clinical researchers who need advanced computational methods, from genomics and multi-omics to clinical data and AI in healthcare research.",
      "The scientific context reflects OrbitIQ Labs’ work on agentic intelligence for life-sciences research.",
    ],
    whyNow:
      "Healthcare research in India is generating genomic and clinical data at scale. Turning it into evidence requires researchers who can compute rigorously.",
    whoShouldApply:
      "Doctoral and postdoctoral researchers, MSc/MTech graduates, and medical and scientific professionals in biology, biotechnology, pharmacy and medicine.",
    areas: [
      "Genomics",
      "Bioinformatics",
      "Biomedical datasets",
      "Computational biology",
      "AI in healthcare research",
      "Validation",
    ],
    modules: [
      {
        title: "Genomics at scale",
        outcome: "Run and adapt genomic pipelines",
        topics: ["Sequencing pipelines", "Variant analysis", "Single-cell methods"],
      },
      {
        title: "Multi-omics integration",
        outcome: "Combine data types into one biological picture",
        topics: ["Transcriptomics and proteomics", "Integration methods", "Pathway analysis"],
      },
      {
        title: "Biomedical datasets",
        outcome: "Work with clinical and imaging data responsibly",
        topics: ["Clinical data standards", "Imaging data", "Privacy and ethics"],
      },
      {
        title: "AI in healthcare research",
        outcome: "Build and validate biomedical ML models",
        topics: ["Clinical prediction", "Bias and fairness", "External validation"],
      },
    ],
    signature: [
      {
        title: "Your data, your question",
        body: "Projects use the researcher’s own data where institutional policy allows.",
      },
      {
        title: "Validation first",
        body: "Every model is tested against external or held-out evidence.",
      },
      {
        title: "Clinical-research clinics",
        body: "Sessions on taking computational results toward clinical relevance.",
      },
    ],
    tools: ["Python", "R / Bioconductor", "Nextflow", "Scanpy", "PyTorch", "Cloud compute", "Git"],
    mix: MIX(40, 20, 30, 10),
    capstone: {
      title: "A biomedical data science study",
      body: "A validated computational study on a biomedical question, written up to the standard of a manuscript.",
    },
    outcomes: [
      "Run and adapt advanced omics pipelines",
      "Integrate multi-omics and clinical evidence",
      "Validate biomedical ML models responsibly",
      "Communicate computational findings to clinicians",
    ],
    projects: [
      "A multi-omics integration study",
      "A clinical prediction model with external validation",
      "A manuscript-ready analysis",
    ],
    careers: [
      "Computational biology research",
      "Biomedical data science",
      "Pharma & biotech R&D",
      "Translational research",
    ],
    prerequisites: "Life-science or biomedical research background and basic programming.",
    stages: ["doctoral", "graduate", "professional"],
    backgrounds: ["biology", "pharmacy-medicine", "science"],
    interests: ["life-sciences", "research"],
    objectives: ["research", "specialise"],
    image: "multimodal",
  }),

  P({
    slug: "pg-product-management-ai",
    n: "03",
    division: "research-discovery",
    title: "Postgraduate Programme in Product Management & AI",
    short:
      "Product discovery, strategy, AI product design, experimentation and launch, for people who decide what gets built.",
    tagline: "Decide what AI should build, and prove it was worth building.",
    overview: [
      "For graduates, postgraduates and professionals moving into product roles. Learners take an AI product from a fuzzy problem to a launched feature: discovery, strategy, specification, evaluation, experiments and go-to-market.",
      "The work is real. Learners run discovery with users, write specifications that engineers can build from, design evaluations for AI features and run launch experiments with OrbitIQ industry partners.",
    ],
    whyNow:
      "Every product now has an AI feature on its roadmap. The people who can judge which ones are worth building, and measure whether they work, are in short supply.",
    whoShouldApply:
      "Postgraduates, recent graduates and working professionals from engineering, business, design or science who want to lead products.",
    areas: [
      "Product discovery",
      "Product strategy",
      "AI product design",
      "Experimentation",
      "Metrics",
      "Go-to-market",
    ],
    modules: [
      {
        title: "Product discovery",
        outcome: "Find a problem worth solving, with evidence",
        topics: ["User interviews", "Jobs to be done", "Opportunity sizing"],
      },
      {
        title: "Strategy & roadmaps",
        outcome: "Turn a strategy into a prioritised roadmap",
        topics: ["North-star metrics", "Prioritisation", "Roadmaps and trade-offs"],
      },
      {
        title: "Designing AI products",
        outcome: "Specify an AI feature engineers can build and evaluate",
        topics: ["What models can and cannot do", "Writing AI specs", "Evaluation design"],
      },
      {
        title: "Experiments & analytics",
        outcome: "Run and read product experiments",
        topics: ["A/B testing", "Product analytics", "Reading results honestly"],
      },
      {
        title: "Launch & growth",
        outcome: "Take a product to market and grow it",
        topics: ["Go-to-market", "Pricing", "Responsible AI in launch"],
      },
    ],
    signature: [
      {
        title: "Discovery in the field",
        body: "Learners interview real users from OrbitIQ’s industry partners before writing a line of spec.",
      },
      {
        title: "Spec to eval",
        body: "Every AI feature spec ships with the evaluation that proves it works.",
      },
      {
        title: "Launch review",
        body: "Products are reviewed by mentors playing the leadership team, against the metrics set at the start.",
      },
    ],
    tools: [
      "Figma",
      "Notion & Jira",
      "Mixpanel / Amplitude",
      "SQL",
      "LLM APIs",
      "Experimentation tools",
    ],
    mix: MIX(40, 25, 15, 20),
    capstone: {
      title: "An AI product, from problem to launch plan",
      body: "A product with discovery evidence, a specification, an evaluation suite, an experiment plan and a launch strategy, reviewed by an industry panel.",
    },
    outcomes: [
      "Run product discovery and size an opportunity",
      "Write AI product specifications with evaluations",
      "Design and interpret product experiments",
      "Build a go-to-market plan for an AI product",
    ],
    projects: [
      "A discovery report from real user interviews",
      "An AI feature specification with an eval suite",
      "An experiment readout and launch plan",
    ],
    careers: ["Product management", "AI product management", "Product strategy", "Founding roles"],
    prerequisites: "A bachelor’s degree in any discipline, or equivalent work experience.",
    stages: ["graduate", "professional"],
    backgrounds: ["any", "engineering", "business", "design"],
    interests: ["ai-data", "business-finance", "leadership"],
    objectives: ["career", "lead", "venture"],
    image: "pathway",
  }),
  /* ───────────────────────────── 05 Executive & Enterprise ───────────────────────────── */
  P({
    slug: "exec-ai-leadership-digital-transformation",
    n: "01",
    division: "executive-enterprise",
    title: "Executive Programme in AI Leadership & Digital Transformation",
    short:
      "AI strategy, organisational transformation, implementation planning and technology leadership.",
    tagline: "Lead the AI transformation, not just approve it.",
    overview: [
      "For leaders responsible for AI and digital strategy. The programme builds an accurate understanding of what AI can and cannot do, and the leadership needed to adopt it well: strategy, operating models, implementation planning and governance.",
    ],
    whyNow:
      "Indian organisations are deciding now how AI will reshape them. Leaders who understand it deeply will make those decisions well.",
    whoShouldApply: "CXOs, directors, founders, senior managers and technology leaders.",
    areas: [
      "AI strategy",
      "Organisational transformation",
      "Implementation planning",
      "Technology leadership",
      "Governance",
      "Change management",
    ],
    modules: [
      {
        title: "What AI can and cannot do",
        outcome: "Read AI claims critically",
        topics: ["Capabilities and limits", "Case studies", "Hype vs reality"],
      },
      {
        title: "AI strategy",
        outcome: "Map and prioritise AI opportunities",
        topics: ["Opportunity mapping", "Build, buy or partner", "Data as an asset"],
      },
      {
        title: "Implementation planning",
        outcome: "Turn strategy into a funded roadmap",
        topics: ["Pilots to production", "Business cases", "Measuring value"],
      },
      {
        title: "Leading transformation",
        outcome: "Bring people and operating models with you",
        topics: ["Operating models", "Talent and culture", "Governance and risk"],
      },
    ],
    signature: [
      {
        title: "Live demonstrations",
        body: "See agentic AI systems working, and failing, in front of you.",
      },
      { title: "Peer boardroom", body: "Leaders stress-test each other’s AI strategies." },
      {
        title: "Your organisation",
        body: "The capstone is built on the participant’s own organisation.",
      },
    ],
    tools: [
      "AI capability maps",
      "Readiness assessments",
      "Business-case models",
      "Governance frameworks",
      "AI assistants",
    ],
    mix: MIX(25, 30, 15, 30),
    capstone: {
      title: "An AI transformation roadmap",
      body: "A prioritised, costed roadmap for the participant’s own organisation, presented to peers.",
    },
    outcomes: [
      "Assess AI opportunities realistically",
      "Develop an AI strategy and implementation plan",
      "Lead organisational change for AI adoption",
      "Govern AI risk at leadership level",
    ],
    projects: ["An AI opportunity assessment", "A transformation roadmap", "A governance charter"],
    careers: ["Executive leadership", "Transformation leadership", "Board & advisory roles"],
    prerequisites: "Senior leadership or management experience.",
    stages: ["executive", "professional"],
    backgrounds: ["any", "business", "commerce", "engineering"],
    interests: ["leadership"],
    objectives: ["lead"],
    image: "pathway",
  }),
  P({
    slug: "prof-ai-engineering-application-development",
    n: "02",
    division: "executive-enterprise",
    title: "Professional Programme in AI Engineering & Application Development",
    short: "Building, integrating and deploying AI applications and agentic workflows.",
    tagline: "Ship AI features your organisation can depend on.",
    overview: [
      "For software teams and engineers building AI into products and internal workflows. It covers LLM application architecture, retrieval, agentic workflows, integration with existing systems, evaluation and production operations.",
    ],
    whyNow:
      "Every software team is now expected to ship AI. The difference between a demo and a dependable feature is engineering discipline.",
    whoShouldApply: "Software engineers, technical teams and engineering leads.",
    areas: [
      "LLM applications",
      "Retrieval",
      "Agentic workflows",
      "Integration",
      "Evaluation",
      "LLMOps",
    ],
    modules: [
      {
        title: "LLM application architecture",
        outcome: "Design reliable LLM-powered features",
        topics: ["Models and APIs", "Structured output", "Prompt engineering"],
      },
      {
        title: "Retrieval & knowledge",
        outcome: "Ground models in your organisation’s data",
        topics: ["RAG pipelines", "Vector search", "Chunking and evaluation"],
      },
      {
        title: "Agentic workflows",
        outcome: "Automate multi-step work with agents",
        topics: ["Tool use", "Orchestration", "Human-in-the-loop"],
      },
      {
        title: "Integration & deployment",
        outcome: "Ship AI into existing systems securely",
        topics: ["APIs and services", "Security and prompt injection", "Monitoring"],
      },
    ],
    signature: [
      {
        title: "Team build sprints",
        body: "Teams build an AI feature on a realistic internal use case.",
      },
      { title: "Red-team day", body: "Attack each other’s applications to find failure modes." },
      { title: "Eval-driven development", body: "No feature ships without an evaluation suite." },
    ],
    tools: [
      "Python / TypeScript",
      "LLM APIs",
      "LangGraph",
      "vector databases",
      "Docker",
      "Observability tools",
    ],
    mix: MIX(55, 20, 10, 15),
    capstone: {
      title: "An AI feature in production shape",
      body: "A deployed AI application or agentic workflow with tests, monitoring and a security review.",
    },
    outcomes: [
      "Build production-quality LLM applications",
      "Design retrieval and agentic pipelines",
      "Integrate AI securely into existing systems",
      "Evaluate and monitor AI features",
    ],
    projects: [
      "A RAG application with evaluation",
      "An agentic workflow for a team use case",
      "A security review of an AI feature",
    ],
    careers: ["AI engineering", "Full-stack AI development", "Platform engineering"],
    prerequisites: "Professional programming experience.",
    stages: ["professional", "executive"],
    backgrounds: ["computing", "engineering"],
    interests: ["ai-data", "software"],
    objectives: ["career", "specialise"],
    image: "moe",
  }),
  P({
    slug: "prof-data-analytics-decision-intelligence",
    n: "03",
    division: "executive-enterprise",
    title: "Professional Programme in Data Analytics & Decision Intelligence",
    short:
      "Business intelligence, analytics, predictive decision-making and organisational data capabilities.",
    tagline: "Build an organisation that decides with data.",
    overview: [
      "For professionals and teams who want to turn data into better decisions: business intelligence, analytics, forecasting, predictive decision-making and the organisational capabilities that make data useful.",
    ],
    whyNow:
      "Most organisations have data; few have the capability to decide with it. Building that capability is now a competitive necessity.",
    whoShouldApply: "Analysts, managers, functional leaders and data teams.",
    areas: [
      "Business intelligence",
      "Analytics",
      "Forecasting",
      "Predictive decisions",
      "Data capability",
      "Storytelling",
    ],
    modules: [
      {
        title: "Analytics foundations",
        outcome: "Analyse business data independently",
        topics: ["SQL", "Spreadsheets to Python", "Data quality"],
      },
      {
        title: "Business intelligence",
        outcome: "Build dashboards people actually use",
        topics: ["Metric design", "Dashboards", "Self-service BI"],
      },
      {
        title: "Predictive decision-making",
        outcome: "Forecast and model decisions before making them",
        topics: ["Forecasting", "Scenario models", "Decision framing"],
      },
      {
        title: "Organisational data capability",
        outcome: "Build the team, process and governance around data",
        topics: ["Data governance", "Analytics operating models", "Data literacy"],
      },
    ],
    signature: [
      {
        title: "Your data, safely",
        body: "Teams work on representative versions of their own business problems.",
      },
      { title: "Dashboard critiques", body: "Before-and-after redesigns of real reporting." },
      { title: "Decision memos", body: "Every analysis ends in a decision, not a chart." },
    ],
    tools: [
      "SQL",
      "Excel",
      "Power BI / Tableau",
      "Python",
      "Forecasting libraries",
      "AI assistants",
    ],
    mix: MIX(45, 25, 10, 20),
    capstone: {
      title: "A decision-intelligence system",
      body: "A dashboard and forecasting model for a real decision, with a memo and a capability plan.",
    },
    outcomes: [
      "Analyse business data independently",
      "Build dashboards that inform decisions",
      "Forecast and model decisions",
      "Plan an organisational data capability",
    ],
    projects: [
      "A decision dashboard",
      "A forecast-driven recommendation",
      "A data capability plan",
    ],
    careers: ["Business analytics", "Operations analytics", "Decision-support leadership"],
    prerequisites: "Comfort with spreadsheets.",
    stages: ["professional", "executive"],
    backgrounds: ["any", "commerce", "business", "engineering"],
    interests: ["ai-data", "business-finance"],
    objectives: ["career", "lead"],
    image: "causal",
  }),
];

/** Old URLs → new slugs, so links shared before the restructure keep working. */
export const LEGACY_PROGRAMME_SLUGS: Record<string, string> = {
  "grad-applied-artificial-intelligence": "up-applied-artificial-intelligence",
  "grad-data-science-business-analytics": "up-data-science-business-analytics",
  "grad-business-technology-management": "up-business-technology-management",
  "ug-biotechnology-computational-life-sciences": "up-biotechnology-computational-life-sciences",
  "ug-artificial-intelligence-data-science": "up-applied-artificial-intelligence",
  "ug-business-entrepreneurship-technology-management": "up-business-technology-management",
  "ug-business-analytics-financial-technology": "up-data-science-business-analytics",
};
export const LEGACY_DIVISION_SLUGS: Record<string, string> = {
  undergraduate: "undergraduate-professional",
  "graduate-professional": "undergraduate-professional",
};

export const programmeBySlug = (slug: string) => PROGRAMMES.find((p) => p.slug === slug);
export const programmesByDivision = (d: DivisionSlug) => PROGRAMMES.filter((p) => p.division === d);

export function formatsFor(p: Programme) {
  const div = DIVISIONS.find((d) => d.slug === p.division)!;
  if (!p.formats) return div.formats;
  return div.formats.filter((f) => p.formats!.includes(f.id));
}

/** Featured on the homepage. Edit freely. */
export const FEATURED_PROGRAMME_SLUGS = [
  "up-applied-artificial-intelligence",
  "up-biotechnology-computational-life-sciences",
  "launchpad-artificial-intelligence-data-science",
  "up-data-science-business-analytics",
  "research-ai-for-scientific-research",
  "prof-ai-engineering-application-development",
  "futurelab-computing-artificial-intelligence",
  "exec-ai-leadership-digital-transformation",
];
