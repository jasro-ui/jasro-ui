import type { ReactNode } from "react";
import { Button } from "../../button";

/** Two buttons share one line. A button alone takes the whole of it. */
export function Service({
  title,
  icon,
  onClick,
}: {
  title: string;
  icon: ReactNode;
  onClick: () => void;
}) {
  return (
    <Button variant="outline" size="lg" onClick={onClick} className="flex-1">
      {icon}
      {title}
    </Button>
  );
}
