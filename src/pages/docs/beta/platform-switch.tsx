import { platformOf, platforms } from "@/pages/docs/beta/frameworks.ts";
import { setPlatform, useFramework } from "@/pages/docs/beta/use-framework.ts";
import { m } from "@/paraglide/messages.js";

/** Переключатель платформы: на компьютере стоит в шапке, на узком экране на самой странице. */
export function PlatformSwitch({ className }: { className: string }) {
  const [framework] = useFramework();
  const current = platformOf(framework);

  return (
    <div
      role="group"
      aria-label={m.beta_platform_label()}
      className={`grid-cols-3 rounded-[10px] border bg-surface p-0.5 text-sm font-medium ${className}`}
    >
      {platforms.map((platform) => (
        <button
          key={platform.id}
          type="button"
          aria-pressed={platform === current}
          onClick={() => platform !== current && setPlatform(platform)}
          className="h-7.5 cursor-pointer rounded-lg px-3 whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 aria-pressed:bg-primary aria-pressed:text-primary-foreground"
        >
          {platform.title()}
        </button>
      ))}
    </div>
  );
}
