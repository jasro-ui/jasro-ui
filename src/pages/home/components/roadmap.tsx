import { Badge } from "@jasro/badge.tsx";
import { Heading, Text } from "@jasro/typography.tsx";

import { SectionHeading } from "@/pages/home/components/section-heading.tsx";
import { m } from "@/paraglide/messages.js";

const platforms = [
  { title: () => "React", text: m.plan_react_text, ready: true },
  { title: m.plan_web_title, text: m.plan_web_text, ready: false },
  { title: () => "C++", text: m.plan_desktop_text, ready: false },
  { title: m.plan_mobile_title, text: m.plan_mobile_text, ready: false },
];

/** Платформы: что уже работает и что впереди. */
export function Roadmap() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pt-24 sm:px-6 sm:pt-32">
      <SectionHeading title={m.plan_title()} text={m.plan_text()} />
      <ul className="mt-12 border-b">
        {platforms.map(({ title, text, ready }, index) => (
          <li
            key={index}
            className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-t py-5 sm:grid-cols-[1fr_1fr_auto] sm:gap-x-12"
          >
            <Heading level={3} className={ready ? "" : "text-muted"}>
              {title()}
            </Heading>
            <Text muted className="max-sm:col-span-2 max-sm:row-start-2">
              {text()}
            </Text>
            <Badge variant={ready ? "primary" : "outline"}>
              {ready ? m.plan_now() : m.plan_next()}
            </Badge>
          </li>
        ))}
      </ul>
    </section>
  );
}
