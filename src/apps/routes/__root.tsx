import { Heading } from "@jasro/typography.tsx";
import {
  createRootRoute,
  HeadContent,
  Link,
  Outlet,
  Scripts,
  useLocation,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import { SiteHeader } from "@/components/site-header.tsx";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll.ts";
import { m } from "@/paraglide/messages.js";
import { getLocale } from "@/paraglide/runtime.js";

import appCss from "@/apps/styles/index.css?url";

/**
 * Ставит тему до первой отрисовки, чтобы страница не мигала. Класс framed у страницы, которая открыта
 * внутри другой: так показываем блоки в окне телефона.
 */
const themeScript = `if (localStorage.getItem("theme") !== "light") document.documentElement.classList.add("dark");
if (window.self !== window.top) document.documentElement.classList.add("framed");`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { title: "Jasro" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
    ],
  }),
  shellComponent: RootDocument,
  component: RootLayout,
  notFoundComponent: NotFound,
});

function RootDocument({ children }: { children: ReactNode }) {
  return (
    // Класс темы добавляет themeScript, поэтому разметка сервера и браузера здесь различается
    <html lang={getLocale()} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootLayout() {
  useSmoothScroll();
  // Блок на весь экран показываем как отдельную страницу, без шапки сайта
  const isBlockView = useLocation({ select: ({ pathname }) => pathname.startsWith("/view/") });

  return (
    <div className="flex min-h-screen flex-col">
      {!isBlockView && <SiteHeader />}
      <Outlet />
    </div>
  );
}

function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
      <Heading level={1}>{m.not_found_title()}</Heading>
      <Link to="/" className="font-semibold text-primary underline underline-offset-4">
        {m.not_found_back()}
      </Link>
    </main>
  );
}
