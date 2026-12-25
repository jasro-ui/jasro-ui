import { createRouter } from "@tanstack/react-router";

import { deLocalizeUrl, localizeUrl } from "@/paraglide/runtime.js";
import { routeTree } from "@/routeTree.gen.ts";

export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    // Маршруты в коде без языка, а в адресной строке с ним: /ru/docs/... ↔ /docs/...
    rewrite: {
      input: ({ url }) => deLocalizeUrl(url),
      output: ({ url }) => localizeUrl(url),
    },
  });
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
