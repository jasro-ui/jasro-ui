import type { ComponentProps } from "react";

import "./input.css";

export type InputProps = ComponentProps<"input">;

export function Input({ className = "", ...props }: InputProps) {
  return <input className={`jasro-input ${className}`} {...props} />;
}
