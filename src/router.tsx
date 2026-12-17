import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHost } from "@tanstack/react-start/server";
import { routeTree } from "./routeTree.gen";
import { isSchoolHost, onSchoolHostInBrowser, schoolRewrite } from "./lib/schoolHost";

/** True when the page is served on the school's own domain (orbitiqschool.org). */
const onSchoolHost = createIsomorphicFn()
  .server(() => isSchoolHost(getRequestHost({ xForwardedHost: true })))
  .client(() => onSchoolHostInBrowser());

export const getRouter = () => {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    // On orbitiqschool.org the school lives at the root: "/" shows /school,
    // "/academics" shows /school/academics, and links are written without /school.
    rewrite: onSchoolHost() ? schoolRewrite : undefined,
  });
  return router;
};
