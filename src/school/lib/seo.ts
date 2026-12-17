import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHost } from "@tanstack/react-start/server";
import { SCHOOL } from "../content/institution";
import { isSchoolHost, onSchoolHostInBrowser, SCHOOL_ORIGIN } from "@/lib/schoolHost";

/** Public base URL of the school for the current request: orbitiqschool.org or …/school. */
const schoolBase = createIsomorphicFn()
  .server(() => (isSchoolHost(getRequestHost({ xForwardedHost: true })) ? SCHOOL_ORIGIN : SCHOOL.siteUrl))
  .client(() => (onSchoolHostInBrowser() ? SCHOOL_ORIGIN : SCHOOL.siteUrl));

/** Route `head()` helper for titles, descriptions and Open Graph tags. */
export function seo(
  title: string,
  description: string,
  path = "",
  image = "/school/images/og-school.jpg",
) {
  const base = schoolBase();
  const full = title === SCHOOL.name ? title : `${title} — ${SCHOOL.name}`;
  const url = `${base}${path || (base === SCHOOL_ORIGIN ? "/" : "")}`;
  const desc = description.length > 200 ? `${description.slice(0, 197).trimEnd()}…` : description;
  return {
    meta: [
      { title: full },
      { name: "description", content: desc },
      { property: "og:title", content: full },
      { property: "og:description", content: desc },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: SCHOOL.name },
      { property: "og:image", content: `${base.replace(/\/school$/, "")}${image}` },
      { name: "theme-color", content: "#0b0c11" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "OrbitIQ Labs School of Applied Intelligence & Research" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${base.replace(/\/school$/, "")}${image}` },
      { name: "twitter:title", content: full },
      { name: "twitter:description", content: desc },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
