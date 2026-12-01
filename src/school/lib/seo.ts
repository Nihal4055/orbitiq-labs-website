import { SCHOOL } from "../content/institution";

/** Route `head()` helper for titles, descriptions and Open Graph tags. */
export function seo(
  title: string,
  description: string,
  path = "",
  image = "/school/images/wallwithlogo.png",
) {
  const full = title === SCHOOL.name ? title : `${title} — ${SCHOOL.name}`;
  const url = `${SCHOOL.siteUrl}${path}`;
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
      { property: "og:image", content: `${SCHOOL.siteUrl.replace(/\/school$/, "")}${image}` },
      { name: "theme-color", content: "#0b0c11" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: full },
      { name: "twitter:description", content: desc },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
