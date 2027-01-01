import type { ComponentProps } from "react";
import { Text } from "../../typography";
import { Card } from "../../card";

/** What to show when no product fits. */
export function CatalogNothing({ children }: ComponentProps<"div">) {
  return (
    <Card className="grid justify-items-center gap-4 border-dashed bg-transparent px-4 py-16 text-center">
      <Text muted>Nothing fits. Try to change what you are looking for.</Text>
      {children}
    </Card>
  );
}
