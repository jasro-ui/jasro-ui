import { Heading, Text } from "@jasro/typography.tsx";

import { AccentText } from "@/pages/home/components/accent-text.tsx";

/** Заголовок раздела главной: название слева, пояснение справа. */
export function SectionHeading({ title, text }: { title: string; text: string }) {
  return (
    <div className="grid items-end gap-4 lg:grid-cols-2 lg:gap-12">
      <Heading className="sm:text-4xl/11">
        <AccentText>{title}</AccentText>
      </Heading>
      <Text muted className="max-w-xl">
        {text}
      </Text>
    </div>
  );
}
