import { Text } from "@jasro/typography.tsx";

import { CodeBlock } from "@/pages/docs/components/docs-content.tsx";
import {
  commandFor,
  packageManagers,
  usePackageManager,
} from "@/pages/docs/platform/use-package-manager.ts";
import { m } from "@/paraglide/messages.js";

/** Команда jasro-ui с выбором менеджера пакетов: `init`, `add button`. */
export function PackageCommand({ children }: { children: string }) {
  const [manager, setManager] = usePackageManager();

  return (
    <div className="w-full overflow-hidden rounded-2xl border">
      <div
        role="group"
        aria-label={m.package_manager()}
        className="flex gap-5 border-b px-4 text-sm font-medium"
      >
        {packageManagers.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === manager}
            onClick={() => setManager(name)}
            className="cursor-pointer py-2.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 aria-pressed:text-foreground"
          >
            {name}
          </button>
        ))}
      </div>
      <CodeBlock className="rounded-none! border-0!">{commandFor(manager, children)}</CodeBlock>
      {/* В Yarn 1 нет команды dlx */}
      {manager === "yarn" && (
        <Text size="xs" muted className="border-t px-4 py-2.5">
          {m.package_manager_yarn()}
        </Text>
      )}
    </div>
  );
}
