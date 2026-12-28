import { Button } from "@jasro/button.tsx";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@jasro/dialog.tsx";
import { Text } from "@jasro/typography.tsx";
import { ArrowLeftIcon, GlobeIcon, MonitorIcon, SmartphoneIcon } from "lucide-react";
import { useRef, useState } from "react";

import { isReady, type Platform, platforms } from "@/pages/docs/platform/frameworks.ts";
import { keepChoice, useFramework, useHasChoice } from "@/pages/docs/platform/use-framework.ts";
import { m } from "@/paraglide/messages.js";

const details = {
  web: { icon: GlobeIcon, text: m.welcome_web_text },
  desktop: { icon: MonitorIcon, text: m.welcome_desktop_text },
  mobile: { icon: SmartphoneIcon, text: m.welcome_mobile_text },
};

const optionClass =
  "w-full cursor-pointer rounded-xl border text-left transition-colors hover:border-primary hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2";

/**
 * Окно первого захода в документацию: сначала платформа, затем язык. Появляется, пока выбор не
 * сохранён. Если его пропустить или закрыть, сохранится React.
 */
export function WelcomeDialog() {
  const [, setFramework] = useFramework();
  const [platform, setPlatform] = useState<Platform>();
  const open = !useHasChoice();
  const titleRef = useRef<HTMLHeadingElement>(null);

  function goTo(next: Platform | undefined) {
    setPlatform(next);
    titleRef.current?.focus();
  }

  return (
    <Dialog open={open} onOpenChange={(next) => !next && keepChoice()}>
      <DialogContent
        initialFocus={titleRef}
        className="flex max-h-[calc(100svh-2rem)] max-w-lg flex-col overflow-hidden p-0"
      >
        <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:min-h-109 sm:p-6">
          <DialogTitle
            ref={titleRef}
            tabIndex={-1}
            className="text-2xl/8 tracking-tight outline-none"
          >
            {platform ? m.welcome_framework_title() : m.welcome_platform_title()}
          </DialogTitle>
          <DialogDescription className="text-base/7">
            {platform ? m.welcome_framework_text() : m.welcome_platform_text()}
          </DialogDescription>

          {platform ? (
            <ul className="mt-6 grid grid-cols-2 gap-2">
              {platform.frameworks.map((name) => (
                <li key={name}>
                  <button
                    type="button"
                    onClick={() => setFramework(name)}
                    className={`flex h-12 items-center justify-between gap-2 px-3.5 text-sm font-medium ${optionClass}`}
                  >
                    {name}
                    {isReady(name) && (
                      <span className="text-xs font-normal text-muted-foreground">
                        {m.framework_ready()}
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
                        <Text as="span" size="sm" muted className="mt-0.5 block">
                          {text()}
                        </Text>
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
          <Button variant="ghost" className="-mr-3 ml-auto" onClick={keepChoice}>
            {m.welcome_skip()}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
