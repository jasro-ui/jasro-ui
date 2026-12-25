import type { ComponentProps } from "react";

import "./button.css";

export interface ButtonProps extends ComponentProps<"button"> {
  variant?: "primary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`jasro-button ${className}`}
      data-variant={variant}
      data-size={size}
      {...props}
    />
  );
}
