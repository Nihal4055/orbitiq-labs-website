import type { LocationRewrite } from "@tanstack/react-router";

/**
 * The school's own domain.
 *
 * On these hosts the school is served from the root: orbitiqschool.org/ is the
 * school home page and orbitiqschool.org/academics is /school/academics. The app's
 * routes stay under /school; the router rewrite below maps between the two.
 * Extra hosts (e.g. a vercel.app preview) can be added with VITE_SCHOOL_HOSTS,
 * comma-separated, at build time.
 */
export const SCHOOL_PRIMARY_HOST = "orbitiqschool.org";
export const SCHOOL_ORIGIN = `https://${SCHOOL_PRIMARY_HOST}`;

const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
const EXTRA = (env.VITE_SCHOOL_HOSTS ?? "")
  .split(",")
  .map((h) => h.trim().toLowerCase())
  .filter(Boolean);
const HOSTS = new Set([SCHOOL_PRIMARY_HOST, `www.${SCHOOL_PRIMARY_HOST}`, ...EXTRA]);

export function isSchoolHost(host: string | null | undefined) {
  if (!host) return false;
  return HOSTS.has(host.split(":")[0].trim().toLowerCase());
}

/** Browser-side check. On the server use the request host instead. */
export function onSchoolHostInBrowser() {
  return typeof window !== "undefined" && isSchoolHost(window.location.hostname);
}

/** /school/academics → /academics, /school → / */
export function toPublicPath(internal: string) {
  if (internal === "/school") return "/";
  if (internal.startsWith("/school/")) return internal.slice("/school".length);
  return internal;
}

/** /academics → /school/academics, / → /school */
export function toInternalPath(pub: string) {
  if (pub === "/school" || pub.startsWith("/school/")) return pub;
  return pub === "/" ? "/school" : `/school${pub}`;
}

/** Router rewrite used only on the school domain. */
export const schoolRewrite: LocationRewrite = {
  input: ({ url }) => {
    url.pathname = toInternalPath(url.pathname);
    return url;
  },
  output: ({ url }) => {
    url.pathname = toPublicPath(url.pathname);
    return url;
  },
};
