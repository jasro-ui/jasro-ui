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
  "/themes",
  "/blocks/login",
  "/blocks/signup",
  "/blocks/verify-code",
  "/blocks/forgot-password",
  "/blocks/reset-password",
  "/blocks/dashboard",
  "/blocks/settings",
  "/blocks/hero",
  "/blocks/pricing",
  "/blocks/testimonials",
  "/blocks/faq",
  "/blocks/contact",
  "/blocks/footer",
  "/docs/installation",
  "/docs/colors",
  "/docs/components/accordion",
  "/docs/components/alert",
  "/docs/components/avatar",
  "/docs/components/badge",
  "/docs/components/breadcrumb",
  "/docs/components/button",
  "/docs/components/card",
  "/docs/components/carousel",
  "/docs/components/checkbox",
  "/docs/components/combobox",
  "/docs/components/command",
  "/docs/components/context-menu",
  "/docs/components/date-picker",
  "/docs/components/dialog",
  "/docs/components/dropdown",
  "/docs/components/file-upload",
  "/docs/components/hover-card",
  "/docs/components/input",
  "/docs/components/input-otp",
  "/docs/components/kbd",
  "/docs/components/label",
  "/docs/components/menubar",
  "/docs/components/pagination",
  "/docs/components/popover",
  "/docs/components/progress",
  "/docs/components/radio",
  "/docs/components/scroll-area",
  "/docs/components/select",
  "/docs/components/separator",
  "/docs/components/sheet",
  "/docs/components/skeleton",
  "/docs/components/slider",
  "/docs/components/switch",
  "/docs/components/table",
  "/docs/components/tabs",
  "/docs/components/textarea",
  "/docs/components/toast",
  "/docs/components/toggle-group",
  "/docs/components/tooltip",
  "/docs/components/typography",
];

/** Перенаправления и блоки на весь экран: собираем, но в sitemap.xml не показываем. */
const hiddenPages = [
  "/docs",
  "/blocks",
  // Другие варианты блоков: своей страницы у них нет
  "/view/login-split",
  "/view/login-code",
  "/view/login-steps",
  "/view/login-social",
  "/view/signup-split",
  "/view/signup-social",
  "/view/signup-steps",
  "/view/signup-company",
  "/view/verify-code-split",
  "/view/verify-email",
  "/view/verify-code-app",
  "/view/verify-code-setup",
  "/view/forgot-password-split",
  "/view/forgot-password-phone",
  "/view/forgot-password-code",
  "/view/forgot-password-dialog",
  "/view/reset-password-split",
  "/view/reset-password-strength",
  "/view/reset-password-current",
  "/view/reset-password-expired",
  "/view/dashboard-analytics",
  "/view/dashboard-table",
  "/view/dashboard-board",
  "/view/dashboard-mail",
  "/view/settings-team",
  "/view/settings-billing",
  "/view/settings-notifications",
  "/view/settings-security",
  "/view/hero-split",
  "/view/hero-image",
  "/view/hero-form",
  "/view/hero-features",
  "/view/pricing-compare",
  "/view/pricing-single",
  "/view/pricing-slider",
  "/view/pricing-questions",
  "/view/testimonials-single",
  "/view/testimonials-carousel",
  "/view/testimonials-wall",
  "/view/testimonials-story",
  "/view/faq-split",
  "/view/faq-grid",
  "/view/faq-topics",
  "/view/faq-search",
  "/view/contact-split",
  "/view/contact-cards",
  "/view/contact-support",
  "/view/contact-call",
  "/view/footer-line",
  "/view/footer-subscribe",
  "/view/footer-action",
  "/view/footer-large",
  ...localizedPages
    .filter((path) => path.startsWith("/blocks/"))
    .map((path) => path.replace("/blocks/", "/view/")),
];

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
          ...hiddenPages.map((path) => ({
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
