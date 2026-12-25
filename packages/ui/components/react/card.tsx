import type { ComponentProps } from "react";

import "./card.css";

export type CardProps = ComponentProps<"div">;

export function Card({ className = "", ...props }: CardProps) {
  return <div className={`jasro-card ${className}`} {...props} />;
}
