# CONTENT_REVIEW — OrbitIQ Labs School of Applied Intelligence & Research

Everything on `/school` that is not a verified fact is listed here. All content is edited centrally in `src/school/content/`.
Each item carries a `status` field (`verified | draft | proposed | pending | forthcoming | unavailable`) that controls how it is labelled on the site.

## 1. Missing assets

| Asset | Status | Current stand-in |
| --- | --- | --- |
| `/images/founder.png` | **Not in `/images/` at build time** | `public/school/images/founder-lecture.jpg` (copy of the existing parent-site photo `public/paintings/conference-talk.jpg`), plus `paintings/youtube-preview.png` (founder at podium) and `paintings/nihal.jpg` (portrait). To use the real file: add it to `public/school/images/founder.png` and change `founderLecture.src` in `src/school/content/media.ts`. |
| `/images/logo.png` | Not in `/images/`; taken from `references/logo.png` | Copied to `public/school/images/logo.png` and a 1200 px version, `logo-1200.png`. Please confirm this is the official school logo. |
| Faculty photographs | None | Placeholder cards marked "Appointment forthcoming". |
| Event photographs | None | Event galleries use OrbitIQ office photos and say so. |
| Student or online-learning photography | None | Parent-site illustrations, labelled "Illustrative" where they show people. |
| Open Graph image | Uses `wallwithlogo.png` | A purpose-made 1200×630 social image is recommended. |

## 2. Claims that must NOT be published until verified

- Faculty names, qualifications, academic advisory members (lists are empty: `faculty.ts`, `partnerships.ts → ACADEMIC_ADVISORY`).
- Partnerships, affiliations, accreditation, programme recognition, awards (all empty in `partnerships.ts`).
- Any UGC, AICTE or other regulator recognition. The site explicitly says there is none.
- Fees, intake dates, deadlines (`admissions.ts`, status `pending`).
- Scholarships awarded (the framework is `proposed`, and the site says none have been awarded).
- Student counts, outcomes, placements, salaries and testimonials. None are shown.
- Conference acceptances, sponsorship or travel support. The site uses only the approved conditional wording.
- Corporate clients. The industries list is labelled "not existing customers or partners".
- Any real event date, speaker or past event (all events are `proposed`, and the archive is empty).
- Any issue number or publication history (`publications.ts → issues: []`).

## 3. Draft content needing approval

- **Founder's message** (`leadership.ts → FOUNDER.message`). Draft text based on the brief, shown with a "Draft message · awaiting approval" label. Must not be quoted as a verified statement.
- **Mission and vision** (`institution.ts`). The proposed wording from the brief, labelled as draft.
- **All 35 programme descriptions** (`programmes.ts`): overviews, modules, topics, outcomes, example projects, career directions and prerequisites. The titles are the approved baseline. Everything else is a draft.
- **Division copy** (`divisions.ts`): intros, delivery, structure phases, assessment methods and FAQs.
- **Programme disclosure statement, draft privacy and draft terms** (`institution.ts → DISCLOSURE`, `routes/school.disclosures.tsx`). These need review by an education-sector legal adviser.
- **Draft news articles** (`news.ts`). Six articles describing the school itself, each labelled "Draft · not yet published". No dates are set.
- **Learning experience, careers, student life, research and enterprise copy**. Explanatory drafts.

## 4. Provisional programme details (assumptions)

| Division | Assumed format / duration | Status |
| --- | --- | --- |
| FutureLab | FutureLab Term, 12 weeks | proposed |
| Frontier Launchpad | Launchpad Programme, 6 months | proposed |
| Undergraduate | Undergraduate Programme, 12 months, part-time | proposed |
| Graduate & Professional | Frontier Fellowship 4 months · Graduate Programme 12 months · Advanced Graduate Programme 24 months (from the brief) | proposed |
| Research & Discovery | Research Programme, 16–24 weeks | proposed |
| Executive & Enterprise | Executive Cohort 6–10 weeks · Customised per engagement | proposed |

- Graduate programme 08 (Computational Life Sciences & Geospatial Intelligence) is offered as two tracks and lists only the Fellowship and Graduate formats. Confirm the formats, or split it into two programmes.
- All Graduate programmes 01–07 list all three formats. Format availability per programme is set in `programmes.ts → formats`.
- Every programme's admission status is `interest` or `upcoming` ("Registering interest" / "Intake to be announced").
- No weekly hours or mentor-to-learner ratios are stated anywhere.

## 5. Suggested but unverified initiatives (`initiatives.ts`, toggle with `active`)

Student Innovation Challenges · Technical Venture Development · Prototype Demonstrations · Interdisciplinary Build Projects · Research-to-Application Projects · Innovation Mentorship · Frontier Forum · The Frontier Review · Applied Intelligence Portfolio · Scholarship programme · Six Technical Societies · Student Showcase · OrbitIQ Research Notes · Frontier Signals · Student Edition.

## 6. Missing biographies and documents

- **Biographies.** Only the founder appears, using the name and title from the brief and two facts from orbitiqlabs.space. A fuller verified bio is needed.
- **Documents** (`publications.ts → DOCUMENTS`). No final files exist. When a PDF is ready, put it in `public/school/docs/` and set `file`, and the card will show a Download button. Missing documents: Prospectus, Academic Integrity Policy, Assessment Policy, Programme Guidelines, Student Handbook (including safeguarding for under-18s), Research Report, Institutional Report, Annual Review and Publications List.

## 7. Parent-company facts used (checked against orbitiqlabs.space, 9 Nov 2026)

Morbius: **Live**. Prometheus: **In Beta**. Parallax: **In Beta**. Aethel: **Under Development**. Positioning: "The Infrastructure of Autonomous Science." Contact: support@orbitiqlabs.space. Re-check these labels before launch (`institution.ts → PARENT_SYSTEMS`).

## 8. Integration points (no backend)

- Forms (admissions enquiry, contact, enterprise enquiry, mentor interest, newsletter) validate on the client and post JSON to `VITE_SCHOOL_FORMS_ENDPOINT` (the newsletter can use `VITE_SCHOOL_NEWSLETTER_ENDPOINT`). See `src/school/lib/submit.ts`.
- With no endpoint set, a form tells the user that online submission is not connected and offers a pre-filled email. It never shows a fake success message.
- Future: CRM, admissions system, LMS, student portal and document downloads.

## 9. Visual features added (all draft, review before launch)

- **Social feed** (`visual.ts → SOCIAL_POSTS`). Twelve preview posts from official OrbitIQ accounts only, with no like or comment counts. Captions restate facts from orbitiqlabs.space or school drafts. Replace them with live Instagram and LinkedIn embeds. There are no learner or third-party posts, and none should be added without consent.
- **Magazine flipbooks** (`components/Books.tsx`). The Frontier Review and Research Notes are *prototype layouts* with illustrative essays and are labelled that way. The Prospectus, Programme Catalogue and Admissions Guide are built from site data and are drafts.
- **Story reels** (`visual.ts → STORIES`). The cards describe planned films. Until a video file exists, play opens a "film coming soon" panel. No people are named except the founder.
- **Live ticker** (`visual.ts → TICKER`). Short status lines. Keep them factual.
- **Images.** 148 slots are listed in `IMAGE_GUIDE.md` and at `/school/image-guide`. The guide page is internal (noindex, not linked) and can be removed before launch.

## 10. Restructure & new features (all draft unless noted)

- **Academic structure.** There are now 5 divisions and 13 programmes, matching the founder's final list. Undergraduate and Graduate & Professional are merged into **OrbitIQ Undergraduate & Professional School** (formats: Frontier Fellowship 4 mo · Professional Programme 12 mo · Advanced Programme 24 mo, all proposed). Old division and programme URLs redirect to the new pages.
- **New programme fields** (`programmes.ts`): taglines, "Why now", per-module outcomes, signature experiences, tools, learning-mix percentages and capstones. **All are drafts.** The learning-mix percentages in particular are illustrative.
- **Undergraduate & Professional School image.** `division-undergraduate-professional.jpg` is the old poster and still reads "Undergraduate Programmes". It needs updated artwork.
- **Research roadmap** (`research.ts → RESEARCH_ROADMAP`). This is a draft pathway. "Designed in collaboration with" is **empty on purpose**. Microsoft, NVIDIA or AWS logos must not appear until a written agreement exists, because a logo implies partnership.
- **DeepTech section.** It describes the type of work only and names no products.
- **Sakuga VFX.** The submit check and success toast fire only on a real successful submission.

## 11. Homepage hero (founder-supplied claims)

- **"Building with programme support from"** NVIDIA Inception, Microsoft for Startups, MongoDB for Startups, E2B for Startups, Sarvam, Deepgram, Claude and Notion. **"Designed in collaboration with experts from"** Deloitte, Amazon, Wipfli and Illinois Tech. These lists were supplied by the founder (`partnerships.ts → SUPPORT_PROGRAMMES / EXPERT_COLLABORATORS`).
  - Keep only active memberships and real collaborations.
  - Check each brand's logo-usage rules. NVIDIA Inception in particular supplies an official member badge.
  - The "experts from" wording describes individuals, not the organisations endorsing the school.
- **Logos** are in `public/school/logos/`. Nine are Simple Icons SVGs; Deloitte, Wipfli, Illinois Tech, Sarvam and E2B are the founder's files, with backgrounds removed. The originals are in `_originals/logos/`.
- **Preview overlay copy** ("India doesn't need more spectators of AI. It needs builders.") and the headline ("Stop learning about AI. Start building it.") are drafts.

## 12. Homepage student community (draft copy)

- Headline "Your cohort is your campus." and the six community formats (cohort pods, paper circles, demo days, mentor hours, build nights, technical societies) are **draft copy describing planned formats**. A note under the grid says they will be confirmed with each cohort. Confirm the formats before launch.
- "Mentor hours … with people who ship AI at OrbitIQ Labs" implies OrbitIQ Labs staff will mentor. Confirm.
- Photos are existing OrbitIQ office photos. To replace one, drop `community-<id>.jpg` into `src/school/assets/slots/` (ids: `pods`, `paper-circles`, `demo-days`, `mentor-hours`, `build-nights`, `societies`).

## 13. Faculty profiles (founder-supplied)

Added as published profiles, exactly as supplied: Dr Shamantha Rai (Dean of Academics, Sahyadri College of Engineering and Management), B Karthik Udupa (SOC Analyst, Wipfli), Rithvik Shetty (Data Engineer, Novigo Solutions Pvt Ltd), Shrinidhi Upadhyaya (DevOps Engineer, Creyente Infotech).
- Confirm each person has agreed to be listed, and their role at the school.
- Faculty-page categories are my assumption: Dr Rai under Academic Faculty, the other three under Industry Practitioners.
- The italic focus lines (Academic leadership, Security operations, Data engineering, DevOps) are taken from their job titles. Confirm them.
- Employer names and the Wipfli logo appear next to the profiles. Check that each employer is comfortable with this.
- Cut-out portraits were made from the supplied photos (`public/school/faculty/*.webp`).

## 14. Homepage events (draft concepts)

The first four events were rewritten to match the supplied films. All four are proposed, with dates TBA and no speakers confirmed.
1. Thinking About Thinking: Metacognition in the Age of AI (Frontier Forum, `event1`)
2. What Is Intelligence, Really? From Prediction to Applied Intelligence (masterclass, `event2`)
3. Chasing Time: How Fast Can Anyone Really Learn? (discussion, `event3`)
4. Into Orbit: Building Intelligence for SpaceTech (workshop, `event4`)

Titles, summaries and formats are draft copy.

## 15. Inner-page visuals (illustrative content)

- **Learning · live-session mock:** the chat lines, notebook code and "RMSE" output are an illustration, labelled "Illustration" on the window. The participant tiles reuse existing OrbitIQ office photos.
- **Conferences · globe:** the arcs from south-west India to world cities are decorative and do not name or promise any venue. The caption reads "Illustrative · venues are chosen per project, by selection".
- **Student life · day dial:** uses the existing `COMMUNITY_DAY` rhythm, still labelled "An illustrative rhythm".
- **Careers · flip cards:** list career directions taken from programme content, as before. The section notes that these are not outcome statistics.
- **Hero and closing bands:** where a page's own hero image slot is still empty, the band now shows a real OrbitIQ office photo instead of the placeholder graphic. Fill the slot to replace it.

## 16. About page rebuild (new headings)

- **Story chapter titles are new draft copy.** The four chapters ("Infrastructure for autonomous science", "The scarcest resource is people", "Education keeps knowing apart from making", "The company develops technology. The school develops people.") split the existing story text into four parts.
- **Other new section headings:** "Five things that make this school different" and "One school, every stage of a life in learning". The hero badge reads "Est. by OrbitIQ Labs".
- **System panels:** they use the parent site's own artworks and the Morbius, Prometheus, Parallax and Aethel logos, recoloured white (`public/school/systems/`). Maturity labels are unchanged from orbitiqlabs.space.

## 17. Academics and division pages rebuild (new copy)

- New lines on the Academics page:
  - "Every format drawn to scale against a 24-month rule…"
  - the catalogue lead "Pick a division to filter…"
  - the tear-off calendar text "First intake · TBA" and "Cohort start · Soon". This is decorative; the real text still says the calendar is pending.
- New lines on the division pages:
  - the heading "Made by hand, reviewed by people who practise."
  - the structure heading, built from each division's phase names
  - the ribbon and ring captions
- Division names written in capitals in the data (Executive & Enterprise Academy) are displayed in title case. The data itself is unchanged.

## 18. Careers page rebuild (new copy)

- **New headings:**
  - "Practitioners, mentors and real teams."
  - "From a project to a venture."
  - "Supervised work inside the lab."
  - The hero trajectory labels: Learn → Build → Portfolio → Interview → Next: Opportunity. The last label is illustrative, not a promise; the disclaimers ticker sits under the hero.
- **Opportunities board:** the departure-board rows ("No open roles · TBA", "Internships · Soon", "Research projects · Soon") are decorative. Its accessible label reads: "There are no open opportunities right now…". Update or remove it once roles exist. When `OPPORTUNITIES` has entries, a real list replaces the board.
- **Portfolio folder:** the document cards (Capstone, Analysis, Defence, Review) illustrate the four kinds of portfolio entry. They use existing office photos.

## 19. Student Life page rebuild (new copy and illustrative visuals)

- **Hero cohort call:** an illustration that uses office photos. The discipline labels on the tiles (Biology, Commerce, Engineering, Design, Physics, Psychology, Geography, Computing, Pharmacy) show the range of backgrounds we expect. They do not describe enrolled learners.
- **Weekly timetable:** "A week in the cohort" places the existing `COMMUNITY_DAY` rhythm on an illustrative Mon–Sun timetable. It is labelled "An illustrative week. Schedules vary by programme."
- **Team section:** the "Biologist, Engineer, Designer, Analyst" figures are illustrative.
- **New headings and lines:**
  - "Learning has a rhythm."
  - "Work worth pinning up."
  - "Log in ✦ Show up ✦ Build together ✦ Present ✦ Find your people" (the moving banner)
  - the moments copy "Learner moments will join them once cohorts begin."
- **Society images:** some society themes had no photo, so they reuse existing images. Robotics uses the drone build photo, Earth & Geospatial uses `theme-discovery`, and Research & Communication uses `theme-editorial`. Add `theme-robotics`, `theme-earth` and `theme-writing` images to replace them.

## 20. Research & Innovation page rebuild (research record from the parent site)

- **Source:** books, papers, system figures and newsroom items are copied from the parent site (`src/routes/publications.tsx`, `src/components/research/ResearchPage.tsx` and `src/components/site/Research.tsx`) into `src/school/content/researchRecord.ts`. Every count on the page is computed from those lists.
- **Counts differ from the parent site.** The parent's own list holds 45 entries (4 books and 41 papers), while its code comment and page say 47 (4 + 43). The school page shows 45 and 41. Either add the two missing papers to the list, or correct the parent's text.
- **Faculty papers:** 39 of the papers are listed on the parent as "Rai, S. et al." (Dr Shamanth Rai). The school page describes them as faculty publications by Dr Shamantha Rai. Confirm the attribution, the spelling and that he is happy for them to appear.
- **Theme grouping:** the themes (AI/ML, Health, WSN, Accessibility, Agriculture, Drug discovery, FinTech) are assigned automatically from title keywords. The "related papers" under each research area are matched the same way.
- **System figures:** they are shown "as published on orbitiqlabs.space":
  - Morbius: 326 workflows, 22 disciplines, 60+ formats.
  - Prometheus: 2.4M+ papers, 91% insight precision, 85% time saved.
  - Parallax: Sharpe ratio 2.14 (backtest), drawdown under 12%, latency under 50ms.
  - Aethel: 5 domains, 6 modalities, ~22B active parameters.
  These are company claims and should stay verifiable.
- **Book covers:** copied to `public/school/books/`. The Amazon links are unchanged.
## 21. Faculty page rebuild (new copy and illustrative visuals)
- **Counts:** every number (5 confirmed, 5 organisations, 7 roles, 10 areas, 8 forthcoming, 13 seats, 39 faculty papers) is computed from `content/faculty.ts` and `content/researchRecord.ts`.
- **Hero lanyards:** the conference badges use the five confirmed cut-outs. The dashed "Your name here" badge is decorative and points to the mentor form.
- **New headings and lines:**
  - "The people at the front of the room."
  - "Confirmed faculty and mentors, each still working in research, engineering or academic leadership." Check that this is true for every confirmed person.
  - "Every seat, filled or still open." and "Seven kinds of teacher"
  - "Research by the people who teach it."
- **Appointments board:** open seats show only the field being recruited for (the existing placeholder specialisations). No names or affiliations are shown.
- **Ways to contribute:** each of the four ways is mapped to faculty roles: Teach → Academic Faculty and Industry Practitioners; Mentor projects → Technical Mentors; Supervise research → Research Supervisors and Research Scientists; Masterclasses → Visiting Experts. The "open seats" figures count placeholder profiles in those roles. Check that the mapping is right.
- **Faculty research:** the 39 "Rai, S. et al." papers are presented as Dr Shamantha Rai's (see §20 for the attribution check).
- **Expertise images:** they are illustrative stock and programme photos, not faculty photos. Behavioural science uses `theme-mathematics` (the brain illustration). Geospatial science has no photo, so it uses a drawn contour map. Add a `theme-earth` image to replace it.
- **Removed:** the faculty story reel (every card except the founder's was an empty placeholder) and the founder message block. The founder's profile, books and systems now sit in his dossier, and the full message is still on `/school/founder`.
## 22. Admissions page rebuild (new copy and illustrative visuals)
- **Hero envelope:** the status letter restates `ADMISSIONS_STATUS`, `FEES`, `ACADEMIC_CALENDAR` and `SCHOLARSHIPS`: applications not yet open, intake dates to be announced, fees to be published, scholarship framework proposed, register interest open now. The "To: Future learner · Anywhere · online" address is decorative. Update the letter when any status changes.
- **Counts:** 5 divisions, 13 programmes, 6 steps and 4 assessment stages are computed from content.
- **Process road:** each step links to the most relevant place:
  - Programme finder
  - Who each division is for (steps 2 and 3)
  - What to prepare
  - Assessment process
  - FAQ
- **Division picker:** the tab labels are the first two audience groups from each division's `audience` field. Format bars are drawn from each format's `bucket` value (short, medium or long) and are relative, not to scale. The duration text is shown beside each bar.
- **New headings and lines:**
  - "Four stages, never a speed test." (from the readiness-task copy)
  - "What we can't tell you yet."
  - "We publish fees and intake dates only once they are confirmed. Register interest and you will hear first."
  - "A clear answer, with next steps."
  - "Before you apply"
- **Fees and calendar visuals:** the "₹ —" price tag and the blank 12-month calendar stamped "TBA" are placeholders. They carry no figures or dates.
- **Removed:** the admissions story reel, because every card was an empty placeholder.
## 23. Enterprise page rebuild (For Organisations + Enterprise L&D)
- **Counts are computed from content.** The division has three open-enrolment programmes, so the heading now reads "Three executive & professional programmes". The old page said "Six".
- **Hero org chart:** the chart is illustrative. Its boxes are Leadership, Managers, Functions, Engineering, Data, R&D and Operations.
- **Offering-to-layer mapping:** the "For …" line and the layer list on the offering display are editorial. Please confirm:
  - Leadership: AI Leadership, Responsible AI
  - Managers & functions: AI for Business, Data Intelligence, Enterprise Learning
  - Technical teams: Technical Team Development, Corporate Workshops
  - Research & development: Scientific AI for R&D
  - The whole organisation: Customised Learning Programmes, Institutional Partnerships
- **New lines:**
  - "From a two-day workshop to a programme designed around your own teams and data." Corporate workshops are described as one to three days.
  - "Two ways to engage."
  - "Sectors we design programmes for."
  - "Build the capability to adopt AI well."
- **Format spec:** the two formats (Executive Cohort 6–10 weeks; Customised Enterprise Programme designed per engagement) and the rows beneath them are taken from the division's eligibility, delivery, applied-learning, mentorship and assessment fields.
- **Industry icons:** generic icons, not logos. The disclaimer "These are not existing customers or partners" is kept.
- **Anchors kept:** `#offerings`, `#custom` (Enterprise L&D), `#enquire`, `#institutional` and `offer-<id>`. New anchors: `#programmes` and `#industries`.
## 24. Events page rebuild
- **Counts:** 7 proposed events, 9 formats, 4 Frontier Forum themes and 0 held so far are computed from `content/events.ts`. The heading "Nine formats, one programme." matches the length of `EVENT_CATEGORIES`. Update it if the categories change.
- **Marquee sign:** "OrbitIQ School presents · Frontier Forum" is decorative. The themes board lists the four `kicker` labels, each with "Date TBA".
- **Tickets:** every ticket shows "Admit one · TBA · Date to be announced". No dates or speakers are shown.
- **Run of show:** this uses only the `agenda` arrays that already exist (Thinking About Thinking; What Is Intelligence, Really?). It is labelled "proposed".
- **New lines:**
  - "Every event is a proposed format with its theme and audience set."
  - "The archive starts here."
  - "Be in the room when it opens."
  - "Get in touch to hear about them first."
- **Archive:** the empty film strip is a placeholder. When an event has `past: true`, the archive switches back to the list view.
## 25. News & Media page rebuild
- **Hero broadsheet:** the hero shows the featured draft article as a front page. The masthead reads "OrbitIQ School · News & Media", the edition line reads "Draft edition · not yet published", and the page is stamped "Draft". No publication name has been invented.
- **Counts:** 6 drafts, 9 sections, 4 lab briefings and 0 published are computed from content. An article counts as published only once its `status` is `verified`.
- **From the lab:** shows the four OrbitIQ Labs newsroom briefings (`PARENT_NEWS`), which are already published on the company site.
- **Section index:** empty sections show "Nothing yet".
- **New lines:**
  - "Stories in the making."
  - "Each section fills only when there is something true to say."
  - "We do not fill sections with placeholder news."
  - "Journalists and editors can write to support@orbitiqlabs.space." Confirm this is the right address for press enquiries, or supply a dedicated one.
- **New anchors:** `#desk`, `#lab-news`, `#sections`, `#press` and `#newsletter`.
## 26. Reports & Publications page rebuild
- **Counts:** 14 documents, 5 readable drafts, 4 proposed publications and 0 final downloads are computed from `content/publications.ts`.
- **Board columns:** documents are grouped by what a reader can do today:
  - "Read the draft": the document has a `page`.
  - "In preparation": status `forthcoming`, no page.
  - "Once the school is running": status `unavailable`.
  The column notes ("Being written. Published before it is needed." and "Reports that can only describe activity once it has happened.") are new copy.
- **Filing cabinet hero:** decorative. The drawer labels are taken from the document categories.
- **Magazine rack:** each masthead is labelled "No issues yet". The cadence and section lists come from `EDITORIAL`.
- **"Already in print":** this links the school's unpublished documents to the published research record: 4 books and 41 papers (see §20 for the attribution check).
- **New lines:**
  - "Every document, and where it stands."
  - "Four mastheads, waiting for issue one."
  - "Need a document we haven't published?"
- **New anchors:** `#library`, `#publications` and `#published`.
## 27. Contact page rebuild
- **Contact details:** the only contact detail shown is `support@orbitiqlabs.space`, the one verified address. No postal address or phone number appears. A new copy button sits beside the address.
- **Switchboard hero:** decorative. It shows five subjects (Admissions, Organisations, Teaching & mentoring, News & media, Something else) all wired into "One inbox".
- **Subject router:** each subject links to its existing form: admissions enquiry, enterprise enquiry, mentor interest, a media email, or the general message form. "Something else" is new and covers research, conferences and anything else.
- **"Helpful to include" lists:** these are new draft copy, mostly taken from the matching form fields.
- **"What happens next":** the three steps are You write → We route it → We reply (by email). They make no promise about response time. Add a stated response time only once it can be met.
- **Office photos:** captioned as the OrbitIQ Labs office, with the line "It is not a campus." This keeps the online-first claim accurate.
- **New anchors:** `#route`, `#message` and `#office`.
## 28. Programme pages: dedicated rebuilds (one page per programme)
Each programme now has its own page component in `src/school/programmes/` and its own stylesheet in `src/school/styles/programmes/`. Programmes not yet rebuilt still use the original layout (`components/programme/LegacyProgrammePage.tsx`).

### 28.1 Programme 01: Science, Technology & Innovation (FutureLab)
- **Hero notebook:** decorative. The "Experiment no. 01: Does the warm drink cool faster in a steel or a paper cup?" question and its sticky notes ("fair test ✓", "controls: same water, same room") are illustrative.
- **Method loop:** each module is mapped to one step of the method: Question → Measure → Explain → Explore → Invent. The step labels are new. Module titles, outcomes and topics come unchanged from `programmes.ts`.
- **Lab log:** the three example questions are new illustrative copy, written to match the existing project titles:
  - "Which cup keeps a drink warm for longest?"
  - "How loud is my classroom, really?"
  - "Can I keep a plant watered while I am away?"
  Each also has a "What you try" line and a "Your evidence" line. They are labelled "example projects; they vary by cohort".
- **Showcase steps:** Spot → Prototype → Test → Present are taken from the overview and capstone copy.
- **12-week term grid:** the term is split evenly across the four division phases (Explore, Make, Create, Showcase), three weeks each. This split is labelled illustrative.
- **New lines:**
  - "Everyday materials and free tools. Nothing expensive to buy." Confirm that no paid kit is required. The tool list includes a micro:bit.
  - "Safe, supervised, and alongside school."
  - "Save a seat for the first term."
  - "FutureLab is about curiosity, not early specialisation…"
- **"What comes after FutureLab":** links to the Computing & AI programme (shown as "Alongside") and to the two Frontier Launchpad programmes (shown as "After FutureLab").

### 28.2 Programme 02: Computing & Artificial Intelligence (FutureLab)
- **Hero:** the code blocks ("when ▶ clicked · repeat 8 · move 10 steps…") and the console game are illustrative.
- **Level map:** the world names (Puzzle Peaks, Code Caves, Arcade Alley, Robot Lab, Maker Moon) and the "+100/200/300 XP" labels are decorative. Module titles, outcomes and topics are unchanged.
- **"Teach the machine":** a working demo. It is a nearest-average colour classifier that runs in the browser. It deliberately misjudges an in-between colour (magenta), to show "When AI gets it wrong". It is not a product claim.
- **Quest goals:** the three one-line goals under the projects are new copy:
  - "Make something people can play…"
  - "Collect your own pictures or sounds…"
  - "Break an AI on purpose…"
- **"The rules of the game":** the four rules use topic names from modules 4 and 5. The one-line explanations are new copy.
- **New lines:**
  - "Look inside the apps, games and AI you use every day."
  - "Screen time that makes something."
  - "Player one, get ready."
  - "Half the time is spent building."
  The last line is from the 50% "Building & labs" mix.

### 28.3 Programme 03: Artificial Intelligence & Data Science (Frontier Launchpad)
- **Hero notebook:** illustrative. It shows `city_air_quality.csv`, a linear regression and a score of 0.84. The figures are invented and are not results.
- **Curriculum cells:** the function names (`learn.python(data=True)` and so on) are decorative. Module titles, outcomes and topics are unchanged.
- **Overfitting lab:** a working demo. It is a least-squares polynomial fit on 12 fixed training points and 5 test points, and the errors shown are real for that small example. The verdict lines are new copy.
- **Datasets:** the file names and columns (`district_health.csv`, `monsoon_rainfall.csv`, `ball_by_ball.csv`, `city_air_quality.csv`) illustrate the existing "health, climate, cricket and cities" signature experience. They are labelled illustrative.
- **GenAI sprint steps:** Pick a use case → Prompt & retrieve → Build the tool → Evaluate the outputs → Demo it. Drawn from the Generative AI module topics.
- **Portfolio activity grid:** decorative.
- **Repository names:** `public-data-analysis`, `honest-prediction-model` and `llm-study-assistant` are illustrative.
- **Confusion matrix:** the figures (41/9/7/43) are example figures and are labelled as such.
- **Six-month plan:** the phase lengths are illustrative (Foundations about 1.5 months, Applied about 2.5, Project about 1.5, Presentation about 0.5). The "Board-exam weeks scheduled around" note restates the format description.
- **New lines:**
  - "Real data, from real India."
  - "Choose your degree with evidence."
  - "Start before your degree does."

### 28.4 Programme 04: Computer Science & Software Development (Frontier Launchpad)
- **Hero editor:** illustrative. It shows the code, the "14 tests passed / build 9.2s" log and `you-first-app.example`.
- **Commit graph:** the branch names (`feat/foundations` and so on), the commit hashes and the +/- line counts are decorative. Module titles, outcomes and topics are unchanged.
- **Algorithm gym:** a working demo. Bubble sort and bottom-up merge sort run on the same 16 numbers, and the step counts shown are real (120 and 64).
- **Stack layers:** the seven listed tools are grouped as Interface, Logic, Data, Workflow and Shipping. The grouping is editorial.
- **Review threads:** the mentor and learner comments on the three pull requests are illustrative and are labelled "Example projects and review threads".
- **Launch-day checklist:** the six items are drawn from the capstone and module copy.
- **Sprint board:** this grouping of modules and projects under the four Launchpad phases is illustrative.
- **New lines:**
  - "Not just syntax. The way engineers actually work."
  - "Work in Git from week one…"
  - "Find out if software suits you."
  - "Make your first commit."

### 28.5 Programme 05: Applied Artificial Intelligence (Undergraduate & Professional School)
- **Hero agent trace:** illustrative. It shows six spans, the timings, a "dosage guidance" retrieval example and the "eval passed" line.
- **Design doc:**
  - The "Problem" section shows `whyNow`.
  - "Non-goals" shows the division note that the programmes are not degrees.
  - "Mixed cohorts, on purpose" quotes the division FAQ.
- **Architecture scroll:** the six modules are shown as the layers of one system, each showing two of its topics. The ordering is editorial.
- **Evaluation clinic:** a working toggle demo. It has eight illustrative test cases and their failure modes (hallucinated policy, invented clause, wrong arithmetic, silent tool error, prompt leak, timeout). Each fix is mapped to the module it comes from. It is not a benchmark.
- **Formats:** the format comparator ticks each component (Foundations, Specialisation, Studio projects, Capstone, Extended project) per format. The ticks are inferred from the division's format descriptions. Please confirm, especially that the Fellowship omits Foundations, studio projects and the capstone.
- **Model cards:** the intended-use, evaluation and limitation lines are illustrative.
- **Capstone dashboard:** illustrative. It shows p95 latency 38 ms, eval score 92%, and an alert reading "Day 9: eval score dipped to 84%…".
- **New lines:**
  - "From model demos to systems people can trust."
  - "Every project ships with a model card."
  - "Roles that own the whole system."
  - "Build the systems that run the next decade."

### 28.6 Programme 06: Data Science & Business Analytics (Undergraduate & Professional School)
- **Hero dashboard:** illustrative. It shows the KPIs (92.4% on-time, ₹48 cost per order, 37% repeat customers), the forecast and the "Pune hub second shift" recommendation.
- **Value chain:** each module is framed by a question. The questions are new copy:
  - "What is really going on?"
  - "What will happen next?"
  - "Can we trust the data?"
  - "How will we know it worked?"
  - "What should we do?"
- **Messy-data lab:** a working toggle demo on six illustrative order rows.
- **A/B test:** a working demo. It computes a 95% normal-approximation confidence interval for the difference of two proportions at a 10% baseline. The verdict copy ("Ship it / Keep testing / Stop") is new.
- **Case library:** the four example questions (one each for retail, fintech, healthcare and logistics) are illustrative. The industries come from the "Case library" signature experience.
- **Decision memos:** the addressees and recommendations are illustrative.
- **Leadership-panel questions:** the four questions are new copy.
- **New lines:**
  - "Not more dashboards. Better decisions."
  - "Real data is never clean."
  - "Is the change real, or is it noise?"
  - "Turn data into decisions."

### 28.7 Programme 07: Business & Technology Management (Undergraduate & Professional School)
- **Hero venture canvas:** illustrative. It shows a clinic-reminders startup with "₹1,499 / clinic / month" pricing.
- **"Fluent in the boardroom and the build" pairs:** decorative. They pair market share with release cadence, unit economics with build vs buy, and so on.
- **Strategy canvas:** the area labels on the module blocks (Strategy, Customers, Engineering, Organisation, Ventures) are editorial.
- **RICE prioritiser:** a working demo. It has four illustrative features and computes reach × impact × confidence ÷ effort.
- **Unit economics:** a working demo. LTV is gross margin per month ÷ churn, and payback is CAC ÷ monthly gross margin. The verdict thresholds (1× and 3× LTV:CAC) are common rules of thumb.
- **Roadmap:** the three projects are shown as Now / Next / Later (Discover → Build → Decide). The one-line details are new copy.
- **Pitch deck:** the five-slide structure is illustrative.
- **New lines:**
  - "Fluent in the boardroom and the build."
  - "What do you build first?"
  - "Does the money actually work?"
  - "Pitch it. Defend it."
  - "The most balanced mix in the school." This is accurate: 35/30/15/20 is the most even of the 13 mixes.

### 28.8 Programme 08: Biotechnology & Computational Life Sciences (Undergraduate & Professional School)
- **Hero:** the DNA helix and genome browser are illustrative. The browser shows the chr17 coordinates and the TP53, MDM2 and CDKN1A gene labels.
- **"Wet lab → dry lab" pairs:** new copy. For example, "Run a PCR → Align a million reads".
- **Plasmid map:** "pOIQ-08" is a decorative construct name. The modules, outcomes and topics are unchanged.
- **Alignment lab:** a working demo. It slides one read against a fixed reference with ungapped scoring. The best offset (5) gives a 12/12 match.
- **Volcano plot:** simulated data. The up/down counts react to the thresholds, and the gene labels are illustrative.
- **Protein ribbon:** illustrative.
- **Journal-club critique questions:** new copy.
- **"Double most undergraduate programmes here":** checked. Research & inquiry is 20% here, against 10–15% for the other Undergraduate & Professional programmes.
- **FAQ:** says "No prior coding is required". This restates `whoShouldApply`.
- **New lines:**
  - "You already think like a biologist. Now compute like one."
  - "Where does this read belong?"
  - "Which genes actually changed?"
  - "Biology, now computable."

### 28.9 Programme 09: AI for Scientific Research (Research & Discovery)
- **Research loop (hero):** the AI-assisted vs researcher-led labelling of the six steps is editorial. Question and Experiment are shown as researcher-led.
- **Abstract:** the "Using artificial intelligence with the rigour science demands" title and the "Keywords" line are page framing. The keywords are the programme's `areas`.
- **Methods:** modules are numbered 2.1–2.5 as if in a paper. Topics are unchanged.
- **Audit demo:** an illustrative AI summary on soil microbial diversity with five claims. The verdicts are illustrative: 2 supported, 2 overstated and 1 invented citation.
- **PRISMA flow:** illustrative counts (2,140 → 1,388 → 164 → 37).
- **Disclosure statement:** an illustrative example, labelled as such.
- **Tool "used for" column:** editorial.
- **New lines:**
  - "Fluent is not the same as true."
  - "Say exactly what the AI did."
  - "References you will add to your CV."
  - "Bring your question. Leave with a method." Reused from the Research page CTA.

### 28.10 Programme 10: Computational Biology & Biomedical Data Science (Research & Discovery)
- **Hero UMAP:** simulated cells resolving into five illustrative clusters (T cells, B cells, Monocytes, NK cells, Epithelial).
- **"Data → computation → validation → clinical relevance" chain:** new copy.
- **Pipeline:** the input labels per module (FASTQ reads, Omics matrices, EHR & imaging, Labelled cohorts) are editorial.
- **Multi-omics layers:** illustrative. The line "Each layer alone is noisy; together, a pathway either holds up…" is new copy.
- **Validation demo:** a working demo on two simulated cohorts. The AUC is computed live: about 0.93 on the development cohort and 0.67 on the external hospital. The verdict copy is new.
- **Responsible-data cards:** they restate the Module 03/04 topics. The one-line explanations are new copy.
- **Reviewer checklist:** illustrative.
- **New lines:**
  - "Good on your data is not good enough."
  - "Evidence that holds up outside your lab."
- **Vivid visual layer (P09 and P10, revision):** visual only. P09 adds decorative citation stickers ("[1]", "p < 0.05" style marks). P10 adds an ECG heartbeat strip with a "72 bpm" sticker and an "n = 180 cells" sticker on the UMAP. "72 bpm" is decorative and not a data claim. "n = 180" matches the number of simulated points drawn.
### 28.11 Programme 11: AI Leadership & Digital Transformation (Executive & Enterprise)
- **Hero opportunity matrix:** illustrative bubbles (Demand forecasting, Autonomous pricing, Invoice triage, Support copilot, Contract review, Meeting notes, Chatbot on every page) and their placement are editorial.
- **Hype vs reality flip cards:** the four hype statements and their "reality" answers are new copy.
- **Readiness radar:** a working self-assessment over six dimensions (Strategy, Data, Talent, Technology, Governance, Culture). The scoring and the "start with your weakest dimension" advice copy are new.
- **Capstone Gantt roadmap:** the workstreams and quarters are illustrative.
- **Boardroom questions and "30% boardroom & review" stat:** the stat is the programme's mix; the questions are new copy.
- **New lines:**
  - "Lead the AI transformation, not just approve it." (adapted from the tagline)
  - "Read AI claims critically."
  - "Take a seat at the table."
  - "The seats where AI gets decided."
### 28.12 Programme 12: AI Engineering & Application Development (Executive & Enterprise)
- **Hero request trace:** illustrative. The "support-assistant" app, its six nodes (User, Retriever, LLM, Tools, Guardrail, Reply) and the "eval suite ✓", "injection blocked" and "traced" stickers are decorative.
- **Demo vs dependable toggle:** the five paired statements are new copy. They restate the overview, modules and signature experiences.
- **Curriculum stack:** the code line per module (for example `llm.generate(prompt, schema=Ticket)`) is illustrative pseudo-code, not a specific library API.
- **Red-team lab:** a working simulation. The three attacks, four defences, which defence blocks which attack, and all chat replies are illustrative. The "API key: sk-…" text is a fake, truncated placeholder.
- **Eval gate:** a working demo. The ten cases, the v1/v2/v3 results (6, 8 and 9 of 10 passing) and the CI steps are illustrative. A failed security case blocks deploy whatever the pass rate.
- **toolchain.json card:** lists the programme's `tools` unchanged.
- **Capstone release card:** the "Tests", "Monitoring" and "Security review" checks restate the capstone body. The production eval chart and its "alert · eval drop" sticker are illustrative.
- **New lines:**
  - "A demo is easy. Dependable is engineering."
  - "Four layers of a real AI application."
  - "Try to break it before users do."
  - "The suite decides what ships."
  - "Your next feature, shipped properly."
### 28.13 Programme 13: Data Analytics & Decision Intelligence (Executive & Enterprise)
- **Hero decision board:** illustrative. The KPI values (8,240 orders, 93% on-time, 69% capacity used), the chart and the "Decision: add a second shift ✓", "forecast" and "memo ready" stickers are decorative.
- **Decision chain (Data → Metric → Insight → Decision):** the four steps and their one-line descriptions are new copy.
- **Workbook curriculum:** the `=OUTCOME("…")` formula bar and the "Σ n topics → outcome" row are page framing. Module titles, topics and outcomes are unchanged.
- **Dashboard critique:** a working demo on illustrative data (five regions, ₹ lakh revenue, target 110). The "before" problems and "after" fixes are new copy. The headline ("3 of 5 regions are below target. North is furthest off, 16% short.") is computed from that data.
- **Forecast → decision memo:** a working demo. It uses simulated demand (8,000 orders/month at the start, capacity 12,000) with an uncertainty band that widens by 2.5% a month. The warehouse decision, memo wording and Hold / Plan / Act now verdicts are illustrative.
- **"Fields pane" tool icons:** decorative.
- **Capstone cards (Dashboard, Forecasting model, Decision memo, Capability plan):** they restate the capstone body. The "one real decision" sticker is new copy.
- **New lines:**
  - "Most organisations have data. Few decide with it." (adapted from `whyNow`)
  - "Start in the spreadsheet. End in the boardroom."
  - "Same data. Better dashboard."
  - "Forecast it, then decide."
  - "What you can do on Monday."
  - "Bring a decision. Leave with evidence."
