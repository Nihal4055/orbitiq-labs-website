import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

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
 * School domain. When the request host is listed in SCHOOL_HOSTS (comma-separated,
 * e.g. "orbitiqschool.com,www.orbitiqschool.com"), the site behaves as the school's
 * own website: "/" and every parent-company page redirect to /school, and robots.txt,
 * sitemap.xml and llms.txt describe only the school.
 */
const SCHOOL_HOSTS = ((typeof process !== "undefined" ? process.env.SCHOOL_HOSTS : undefined) ?? "")
  .split(",")
  .map((h) => h.trim().toLowerCase())
  .filter(Boolean);
const PASS =
  /^\/(school|assets|_build|_server|logos|paintings|sakuga-vfx|favicon)|\.[a-z0-9]{2,5}$/i;
async function schoolDomain(request: Request): Promise<Response | null> {
  const url = new URL(request.url);
  const host = (request.headers.get("x-forwarded-host") ?? url.host).split(":")[0].toLowerCase();
  if (!SCHOOL_HOSTS.includes(host)) return null;
  const origin = `https://${host}`;
  const { robotsTxt, sitemapXml, llmsTxt } = await import("./school/lib/siteFiles");
  const text = (body: string, type: string) =>
    new Response(body, {
      headers: {
        "content-type": `${type}; charset=utf-8`,
        "cache-control": "public, max-age=3600",
      },
    });
  if (url.pathname === "/robots.txt") return text(robotsTxt(origin), "text/plain");
  if (url.pathname === "/sitemap.xml") return text(sitemapXml(origin), "application/xml");
  if (url.pathname === "/llms.txt") return text(llmsTxt(origin), "text/plain");
  if (!PASS.test(url.pathname)) return Response.redirect(`${origin}/school`, 301);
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
