import { Button } from "@jasro/button.tsx";
import {
  Dropdown,
  DropdownContent,
  DropdownRadioGroup,
  DropdownRadioItem,
  DropdownTrigger,
} from "@jasro/dropdown.tsx";
import { Text } from "@jasro/typography.tsx";
import { ChevronDownIcon } from "lucide-react";
import type { ReactNode } from "react";

import { CodeBlock } from "@/pages/docs/components/docs-content.tsx";
import { type Framework, isReady, platformOf } from "@/pages/docs/platform/frameworks.ts";
import { useFramework } from "@/pages/docs/platform/use-framework.ts";
import { m } from "@/paraglide/messages.js";

/** Выпадающий список фреймворков текущей платформы. Выбор общий для всех примеров сайта. */
export function FrameworkSelect() {
  const [framework, setFramework] = useFramework();

  return (
    <Dropdown>
      <DropdownTrigger
        aria-label={m.framework_change({ name: framework })}
        render={<Button variant="ghost" size="sm" className="-mr-2 self-center" />}
      >
        {framework}
        <ChevronDownIcon className="text-muted-foreground" />
      </DropdownTrigger>
      <DropdownContent align="end">
        <DropdownRadioGroup
          value={framework}
          onValueChange={(value: Framework) => setFramework(value)}
        >
          {platformOf(framework).frameworks.map((name) => (
            <DropdownRadioItem key={name} value={name} closeOnClick>
              {name}
            </DropdownRadioItem>
          ))}
        </DropdownRadioGroup>
      </DropdownContent>
    </Dropdown>
  );
}

/** Карточка с заголовком и выбором фреймворка справа. */
export function FrameworkCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="w-full overflow-hidden rounded-2xl border">
      <div className="flex h-10 items-center justify-between border-b px-4 text-sm font-medium">
        {title}
        <FrameworkSelect />
      </div>
      {children}
    </div>
  );
}

/** Заглушка для фреймворка, который ещё не готов: кнопка переключает сайт на React. */
export function FrameworkMissing({ text, action }: { text: string; action: string }) {
  const [, setFramework] = useFramework();

  return (
    <div className="flex min-h-44 flex-col items-center justify-center gap-4 p-6 text-center">
      <Text size="sm" muted className="max-w-sm text-balance">
        {text}
      </Text>
      <Button variant="outline" size="sm" onClick={() => setFramework("React")}>
        {action}
      </Button>
    </div>
  );
}

/** Код примера для выбранного фреймворка. Если такого кода ещё нет, предлагает React. */
export function FrameworkCode({
  code,
  reactView,
}: {
  code: Partial<Record<Framework, string>>;
  /** Показать вместо обычного кода на React. */
  reactView?: ReactNode;
}) {
  const [framework] = useFramework();
  const current = code[framework];

  if (framework === "React" && reactView) return reactView;

  return (
    <>
      {current === undefined ? (
        <FrameworkMissing
          text={m.framework_missing({ name: framework })}
          action={m.framework_show_react()}
        />
      ) : (
        <>
          <CodeBlock className="rounded-none! border-0!">{current}</CodeBlock>
          {!isReady(framework) && (
            <Text size="xs" muted className="border-t px-4 py-2.5">
              {m.framework_sample({ name: framework })}
            </Text>
          )}
        </>
      )}
    </>
  );
}
