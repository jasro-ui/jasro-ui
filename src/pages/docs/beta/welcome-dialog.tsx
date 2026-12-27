import { Button } from "@jasro/button.tsx";
import { ArrowLeftIcon, GlobeIcon, MonitorIcon, SmartphoneIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { type Framework, isReady, type Platform, platforms } from "@/pages/docs/beta/frameworks.ts";
import { markAsked, useFramework, wasAsked } from "@/pages/docs/beta/use-framework.ts";
import { m } from "@/paraglide/messages.js";

const details = {
  web: { icon: GlobeIcon, text: m.welcome_web_text },
  desktop: { icon: MonitorIcon, text: m.welcome_desktop_text },
  mobile: { icon: SmartphoneIcon, text: m.welcome_mobile_text },
};

const optionClass =
  "w-full cursor-pointer rounded-xl border text-left transition-colors hover:border-primary hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2";

/**
 * Окно первого захода: сначала платформа, затем язык. Появляется один раз. Если его пропустить
 * или закрыть, остаётся текущий выбор, а у нового посетителя это React.
 */
export function WelcomeDialog() {
  const [, setFramework] = useFramework();
  const [platform, setPlatform] = useState<Platform>();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const open = useCallback(() => {
    dialogRef.current?.showModal();
    titleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!wasAsked()) open();
  }, [open]);

  function goTo(next: Platform | undefined) {
    setPlatform(next);
    titleRef.current?.focus();
  }

  function choose(framework: Framework) {
    setFramework(framework);
    dialogRef.current?.close();
  }

  return (
    <>
      <Button variant="outline" size="sm" onClick={open}>
        {m.welcome_again()}
      </Button>

      <dialog
        ref={dialogRef}
        aria-labelledby="welcome-title"
        onClose={() => {
          markAsked();
          setPlatform(undefined);
        }}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        className="m-auto max-h-[calc(100svh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-hidden rounded-2xl border bg-background text-foreground backdrop:bg-black/50 open:flex open:flex-col"
      >
        <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:min-h-109 sm:p-6">
          <h2
            ref={titleRef}
            id="welcome-title"
            tabIndex={-1}
            className="text-2xl font-semibold tracking-tight outline-none"
          >
            {platform ? m.welcome_framework_title() : m.welcome_platform_title()}
          </h2>
          <p className="mt-2 leading-6 text-muted-foreground">
            {platform ? m.welcome_framework_text() : m.welcome_platform_text()}
          </p>

          {platform ? (
            <ul className="mt-6 grid grid-cols-2 gap-2">
              {platform.frameworks.map((name) => (
                <li key={name}>
                  <button
                    type="button"
                    onClick={() => choose(name)}
                    className={`flex h-12 items-center justify-between gap-2 px-3.5 text-sm font-medium ${optionClass}`}
                  >
                    {name}
                    {isReady(name) && (
                      <span className="text-xs font-normal text-muted-foreground">
                        {m.beta_ready()}
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="mt-6 flex flex-col gap-3">
              {platforms.map((item) => {
                const { icon: Icon, text } = details[item.id];
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => goTo(item)}
                      className={`flex items-center gap-4 p-4 ${optionClass}`}
                    >
                      <Icon className="size-6 shrink-0" strokeWidth={1.5} />
                      <span>
                        <span className="block font-medium">{item.title()}</span>
                        <span className="mt-0.5 block text-sm text-muted-foreground">{text()}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex shrink-0 items-center justify-between border-t px-5 py-3 sm:px-6">
          {platform && (
            <Button variant="ghost" className="-ml-3" onClick={() => goTo(undefined)}>
              <ArrowLeftIcon />
              {m.welcome_back()}
            </Button>
          )}
          <Button
            variant="ghost"
            className="-mr-3 ml-auto"
            onClick={() => dialogRef.current?.close()}
          >
            {m.welcome_skip()}
          </Button>
        </div>
      </dialog>
    </>
  );
}
