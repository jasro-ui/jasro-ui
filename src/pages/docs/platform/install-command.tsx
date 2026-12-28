import { Text } from "@jasro/typography.tsx";

import { CodeBlock } from "@/pages/docs/components/docs-content.tsx";
import { platformOf } from "@/pages/docs/platform/frameworks.ts";
import { useFramework } from "@/pages/docs/platform/use-framework.ts";
import { m } from "@/paraglide/messages.js";

/** Команда установки компонента: в вебе она одна для всех фреймворков. */
export function InstallCommand({ name }: { name: string }) {
  const [framework] = useFramework();

  if (platformOf(framework).id !== "web")
    return <Text>{m.install_missing({ name: framework })}</Text>;
  return (
    <>
      <CodeBlock>{`npx jasro-ui add ${name}`}</CodeBlock>
      {framework !== "React" && <Text>{m.install_react_only()}</Text>}
    </>
  );
}
