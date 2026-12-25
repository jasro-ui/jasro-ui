import { Button } from "@jasro/button.tsx";
import { CheckIcon, CopyIcon, LinkIcon } from "lucide-react";
import type { RefObject } from "react";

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
        aria-label={m.copy_link()}
        onClick={() => link.copy(window.location.href)}
      >
        {link.copied ? <CheckIcon size={16} /> : <LinkIcon size={16} />}
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => page.copy(contentRef.current?.innerText ?? "")}
      >
        {page.copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
        {m.copy_page()}
      </Button>
    </div>
  );
}
