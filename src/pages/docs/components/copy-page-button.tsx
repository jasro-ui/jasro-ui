import { Button } from "@jasro/button.tsx";
import type { RefObject } from "react";

import { MorphIcon } from "@/components/morph-icon.tsx";
import { useCopy } from "@/hooks/use-copy.ts";
import { m } from "@/paraglide/messages.js";

export function CopyPageButton({ contentRef }: { contentRef: RefObject<HTMLElement | null> }) {
  const page = useCopy();
  const link = useCopy();

  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        size="sm"
        iconOnly
        aria-label={m.copy_link()}
        onClick={() => link.copy(window.location.href)}
      >
        <MorphIcon icon="link" done={link.copied} />
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => page.copy(contentRef.current?.innerText ?? "")}
      >
        <MorphIcon icon="copy" done={page.copied} />
        {m.copy_page()}
      </Button>
    </div>
  );
}
