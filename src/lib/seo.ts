import { baseLocale, getLocale, type Locale, locales, localizeHref } from "@/paraglide/runtime.js";

/** Адрес сайта, например https://example.com. Без него canonical и hreflang не выводятся. */
const SITE_URL = import.meta.env.VITE_SITE_URL;

interface SeoOptions {
  /** Путь без языка, например `/docs/installation`. */
  path: string;
  title: string;
  description: string;
}

/** Теги для `head` маршрута: заголовок, описание и ссылки между языковыми версиями. */
export function seo({ path, title, description }: SeoOptions) {
  const meta = [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:locale", content: getLocale() },
  ];
  if (!SITE_URL) return { meta };

  const urlFor = (locale: Locale) => new URL(localizeHref(path, { locale }), SITE_URL).href;

  return {
    meta: [...meta, { property: "og:url", content: urlFor(getLocale()) }],
    links: [
      { rel: "canonical", href: urlFor(getLocale()) },
      ...locales.map((locale) => ({ rel: "alternate", hrefLang: locale, href: urlFor(locale) })),
      { rel: "alternate", hrefLang: "x-default", href: urlFor(baseLocale) },
    ],
  };
}
