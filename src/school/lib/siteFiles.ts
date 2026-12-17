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
/** School page paths. `clean` drops the /school prefix (for orbitiqschool.org). */
export function schoolPaths(clean = false) {
  return [
    ...STATIC,
    ...DIVISIONS.map((d) => `/academics/${d.slug}`),
    ...PROGRAMMES.map((p) => `/programmes/${p.slug}`),
  ].map((p) => (clean ? p || "/" : `/school${p}`));
}
export function sitemapXml(origin: string, clean = false) {
  const day = new Date().toISOString().slice(0, 10);
  const home = clean ? "/" : "/school";
  const urls = schoolPaths(clean)
    .map((p) => {
      const pri = p === home ? "1.0" : p.includes("/programmes/") ? "0.9" : "0.7";
      return `  <url><loc>${origin}${p}</loc><lastmod>${day}</lastmod><priority>${pri}</priority></url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
export function robotsTxt(origin: string, clean = false) {
  const base = clean ? "" : "/school";
  return `User-agent: *\nAllow: ${base || "/"}\nDisallow: ${base}/image-guide\n\nSitemap: ${origin}/sitemap.xml\n`;
}
export function llmsTxt(origin: string, clean = false) {
  const base = clean ? origin : `${origin}/school`;
  const byDiv = DIVISIONS.map((d) => {
    const ps = PROGRAMMES.filter((p) => p.division === d.slug)
      .map((p) => `- [${p.title}](${base}/programmes/${p.slug}): ${p.short}`)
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
- [Home](${clean ? origin + "/" : base})
- [Academics & programme finder](${base}/academics)
- [Admissions, fees & eligibility](${base}/admissions)
- [About the school](${base}/about)
- [Research & innovation](${base}/research)
- [Contact](${base}/contact)

## Programmes
${byDiv}
`;
}
