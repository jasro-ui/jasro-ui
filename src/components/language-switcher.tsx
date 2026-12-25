import { useLocation } from "@tanstack/react-router";

import { m } from "@/paraglide/messages.js";
import { getLocale, locales, localizeHref } from "@/paraglide/runtime.js";

const languageName = (locale: string) =>
  new Intl.DisplayNames([locale], { type: "language" }).of(locale) ?? locale;

/** Обычные ссылки с полной загрузкой: их видят поисковики, и `<html lang>` обновляется сам. */
export function LanguageSwitcher() {
  const pathname = useLocation({ select: (location) => location.pathname });

  return locales
    .filter((locale) => locale !== getLocale())
    .map((locale) => (
      <a
        key={locale}
        href={localizeHref(pathname, { locale })}
        hrefLang={locale}
        aria-label={m.switch_language({ language: languageName(locale) })}
        className="icon-button text-sm font-medium uppercase"
      >
        {locale}
      </a>
    ));
}
