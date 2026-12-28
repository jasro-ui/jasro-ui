import { Tab, Tabs, TabsList } from "@jasro/tabs.tsx";

import { type Platform, platformOf, platforms } from "@/pages/docs/platform/frameworks.ts";
import { setPlatform, useFramework } from "@/pages/docs/platform/use-framework.ts";
import { m } from "@/paraglide/messages.js";

/** Переключатель платформы в шапке: действует на всю документацию. */
export function PlatformSwitch({ className }: { className?: string }) {
  const [framework] = useFramework();

  return (
    <Tabs
      value={platformOf(framework)}
      onValueChange={(platform: Platform) => setPlatform(platform)}
      className={className}
    >
      <TabsList aria-label={m.platform_label()} className="max-lg:w-full">
        {platforms.map((platform) => (
          <Tab key={platform.id} value={platform} className="max-lg:flex-1">
            {platform.title()}
          </Tab>
        ))}
      </TabsList>
    </Tabs>
  );
}
