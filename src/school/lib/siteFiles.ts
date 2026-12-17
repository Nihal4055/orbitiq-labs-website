/**
 * robots.txt, sitemap.xml and llms.txt for the school's own domain.
 * Served by src/server.ts when a request arrives on a school host.
 */
import { PROGRAMMES } from "../content/programmes";
import { DIVISIONS } from "../content/divisions";
import { SHOW_FACULTY } from "../content/navigation";

const STATIC = [
  "",
  "/about",
  "/founder",
  "/academics",
  "/admissions",
  "/careers",
  "/student-life",
  "/learning",
  "/research",
  "/conferences",
  "/enterprise",
  "/events",
  "/news",
  "/publications",
  "/reports",
  "/recognition",
  "/contact",
  "/disclosures",
  ...(SHOW_FACULTY ? ["/faculty"] : []),
];
export function schoolPaths() {
  return [
    ...STATIC,
    ...DIVISIONS.map((d) => `/academics/${d.slug}`),
    ...PROGRAMMES.map((p) => `/programmes/${p.slug}`),
  ].map((p) => `/school${p}`);
}
export function sitemapXml(origin: string) {
  const day = new Date().toISOString().slice(0, 10);
  const urls = schoolPaths()
    .map((p) => {
      const pri = p === "/school" ? "1.0" : p.includes("/programmes/") ? "0.9" : "0.7";
      return `  <url><loc>${origin}${p}</loc><lastmod>${day}</lastmod><priority>${pri}</priority></url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
export function robotsTxt(origin: string) {
  return `User-agent: *\nAllow: /school\nDisallow: /school/image-guide\n\nSitemap: ${origin}/sitemap.xml\n`;
}
export function llmsTxt(origin: string) {
  const byDiv = DIVISIONS.map((d) => {
    const ps = PROGRAMMES.filter((p) => p.division === d.slug)
      .map((p) => `- [${p.title}](${origin}/school/programmes/${p.slug}): ${p.short}`)
      .join("\n");
    return `### ${d.name}\n${d.audience}. ${d.purpose}\n${ps}`;
  }).join("\n\n");
  return `# OrbitIQ Labs School of Applied Intelligence & Research

> An educational initiative of OrbitIQ Labs, the DeepTech company building AI for scientific discovery. Live, online, project-led programmes in AI, data, software, business, life sciences and research, from school learners to executives. Every learner works on live projects for OrbitIQ industry partners.

- Formats: every programme runs as a 4-month or a 12-month programme.
- Founding-cohort fees: ₹4,999 for 4 months (regular ₹9,999); ₹14,999 for 12 months (regular ₹29,999).
- The founding cohort starts on 1 January 2027. Applications are open.
- Programmes lead to an institution-issued certificate; they are not university degrees.
- Admissions: admissions@orbitiqlabs.space

## Key pages
- [Home](${origin}/school)
- [Academics & programme finder](${origin}/school/academics)
- [Admissions, fees & eligibility](${origin}/school/admissions)
- [About the school](${origin}/school/about)
- [Research & innovation](${origin}/school/research)
- [Contact](${origin}/school/contact)

## Programmes
${byDiv}
`;
}
