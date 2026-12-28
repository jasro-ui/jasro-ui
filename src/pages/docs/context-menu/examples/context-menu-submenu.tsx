import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSubmenu,
  ContextMenuSubmenuTrigger,
  ContextMenuTrigger,
} from "@jasro/context-menu.tsx";
import { useState } from "react";

export default function ContextMenuSubmenuExample() {
  const [grid, setGrid] = useState(true);

  return (
    <ContextMenu>
      <ContextMenuTrigger className="grid h-32 w-full max-w-sm place-items-center rounded-lg border border-dashed px-4 text-center text-sm text-muted">
        Grid is {grid ? "on" : "off"}
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuCheckboxItem checked={grid} onCheckedChange={setGrid}>
          Show grid
        </ContextMenuCheckboxItem>
        <ContextMenuSubmenu>
          <ContextMenuSubmenuTrigger>Export as</ContextMenuSubmenuTrigger>
          <ContextMenuContent side="right" sideOffset={4}>
            <ContextMenuItem>PNG</ContextMenuItem>
            <ContextMenuItem>SVG</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenuSubmenu>
      </ContextMenuContent>
    </ContextMenu>
  );
}
