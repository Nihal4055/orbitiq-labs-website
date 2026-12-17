import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { isSchoolHost, SCHOOL_ORIGIN, SCHOOL_PRIMARY_HOST, toPublicPath } from "./lib/schoolHost";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

/**
 * School domain (orbitiqschool.org, see src/lib/schoolHost.ts). The school is served
 * from the root there; the router rewrite in src/router.tsx maps "/academics" to the
 * /school/academics route. This wrapper only:
 *  - sends www.orbitiqschool.org to orbitiqschool.org,
 *  - sends old /school/... page links to the clean URL (orbitiqschool.org/academics),
 *  - serves robots.txt, sitemap.xml and llms.txt that list only the school.
 */
const IS_FILE = /\.[a-z0-9]{2,5}$/i;
async function schoolDomain(request: Request): Promise<Response | null> {
  const url = new URL(request.url);
  const host = (request.headers.get("x-forwarded-host") ?? url.host).split(":")[0].toLowerCase();
  if (!isSchoolHost(host)) return null;
  const isPage = request.method === "GET" && !IS_FILE.test(url.pathname);

  if (host === `www.${SCHOOL_PRIMARY_HOST}` && isPage) {
    return Response.redirect(`${SCHOOL_ORIGIN}${toPublicPath(url.pathname)}${url.search}`, 301);
  }
  const origin = host === `www.${SCHOOL_PRIMARY_HOST}` ? SCHOOL_ORIGIN : `https://${host}`;
  const { robotsTxt, sitemapXml, llmsTxt } = await import("./school/lib/siteFiles");
  const text = (body: string, type: string) =>
    new Response(body, {
      headers: {
        "content-type": `${type}; charset=utf-8`,
        "cache-control": "public, max-age=3600",
      },
    });
  if (url.pathname === "/robots.txt") return text(robotsTxt(origin, true), "text/plain");
  if (url.pathname === "/sitemap.xml") return text(sitemapXml(origin, true), "application/xml");
  if (url.pathname === "/llms.txt") return text(llmsTxt(origin, true), "text/plain");
  if (isPage && (url.pathname === "/school" || url.pathname.startsWith("/school/"))) {
    return Response.redirect(`${origin}${toPublicPath(url.pathname)}${url.search}`, 301);
  }
  return null;
}
export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const school = await schoolDomain(request);
      if (school) return school;
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
