import { paraglideVitePlugin } from "@inlang/paraglide-js";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

// oxlint-disable-next-line no-restricted-imports -- алиас @/ здесь ещё не работает
import inlang from "./project.inlang/settings.json" with { type: "json" };

/**
 * Страницы, переведённые на все языки: попадают в sitemap.xml со ссылками между версиями.
 * Добавляйте сюда новые страницы.
 */
const localizedPages = [
  "/",
  "/docs/installation",
  "/docs/components/badge",
  "/docs/components/button",
  "/docs/components/card",
  "/docs/components/checkbox",
  "/docs/components/dialog",
  "/docs/components/dropdown",
  "/docs/components/input",
  "/docs/components/label",
  "/docs/components/radio",
  "/docs/components/select",
  "/docs/components/switch",
  "/docs/components/tabs",
  "/docs/components/textarea",
  "/docs/components/toast",
  "/docs/components/tooltip",
];

/** Перенаправления: собираем, но в sitemap.xml не показываем. */
const redirectPages = ["/docs"];

/** Пробные страницы: тоже собираем без sitemap.xml. */
const betaPages = ["/docs/components/beta"];

const localizePath = (path: string, locale: string) =>
  locale === inlang.baseLocale ? path : `/${locale}${path === "/" ? "/" : path}`;

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const siteUrl = loadEnv(mode, process.cwd()).VITE_SITE_URL?.replace(/\/$/, "");

  return {
    devtools: {
      // Remove this `apply` property to enable devtools for build as well
      apply: "serve",
    },
    resolve: {
      // resolve the "@/*" alias from tsconfig
      tsconfigPaths: true,
      // библиотека лежит в packages/ui со своим node_modules, React должен быть один
      dedupe: ["react", "react-dom"],
    },
    plugins: [
      paraglideVitePlugin({
        project: "./project.inlang",
        outdir: "./src/paraglide",
        emitTsDeclarations: true,
        // Тот же формат, что у `pnpm i18n`, чтобы команды не перезаписывали файлы друг друга
        outputStructure: "message-modules",
        // Язык только из адреса: /docs/... — основной, /ru/docs/... — русский
        strategy: ["url", "baseLocale"],
      }),
      tanstackStart({
        router: { routesDirectory: "apps/routes" },
        prerender: { enabled: true, crawlLinks: true },
        pages: inlang.locales.flatMap((locale) => [
          ...localizedPages.map((path) => ({
            path: localizePath(path, locale),
            sitemap: {
              alternateRefs: [
                ...inlang.locales.map((hreflang) => ({
                  hreflang,
                  href: `${siteUrl}${localizePath(path, hreflang)}`,
                })),
                { hreflang: "x-default", href: `${siteUrl}${path}` },
              ],
            },
          })),
          ...[...redirectPages, ...betaPages].map((path) => ({
            path: localizePath(path, locale),
            sitemap: { exclude: true },
          })),
        ]),
        sitemap: { enabled: Boolean(siteUrl), host: siteUrl },
      }),
      react(),
      tailwindcss(),
    ],
  };
});
