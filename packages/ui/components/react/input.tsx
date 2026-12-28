"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";

// On touch screens the text is 16px: phones zoom the page when a focused field has smaller text.
const base = `h-8 w-full rounded-(--jasro-radius) border border-strong bg-faint px-2.5 pb-px text-sm
  font-normal text-fg transition duration-(--jasro-speed-fast) placeholder:text-muted
  enabled:hover:not-focus-visible:not-aria-invalid:border-field focus-visible:border-primary
  focus-visible:ring-3 focus-visible:ring-primary/18 focus-visible:outline-hidden
  aria-invalid:border-danger aria-invalid:bg-danger/6
  aria-invalid:focus-visible:ring-danger/18 disabled:cursor-not-allowed disabled:opacity-50
  pointer-coarse:h-10 pointer-coarse:text-base`;

export type InputProps = ComponentProps<"input">;

export function Input({ className, ...props }: InputProps) {
  return <input className={twMerge(base, className)} {...props} />;
}

export interface PasswordInputProps extends Omit<InputProps, "type"> {
  /** The name of the button for screen readers. */
  showLabel?: string;
}

/** A field with an eye: it shows the password so that one can check it. */
export function PasswordInput({
  showLabel = "Show the password",
  className,
  disabled,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative w-full">
      <Input
        type={visible ? "text" : "password"}
        spellCheck={false}
        autoCapitalize="off"
        disabled={disabled}
        // Edge draws an eye of its own.
        className={twMerge("pr-9 pointer-coarse:pr-11 [&::-ms-reveal]:hidden", className)}
        {...props}
      />
      <button
        type="button"
        aria-label={showLabel}
        aria-pressed={visible}
        disabled={disabled}
        onClick={() => setVisible(!visible)}
        className="absolute inset-y-0 right-0 grid w-9 cursor-pointer place-items-center rounded-(--jasro-radius) text-muted transition-colors duration-(--jasro-speed-fast) hover:text-fg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-50 pointer-coarse:w-11"
      >
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
          <path
            d="M1.5 8S3.75 3.5 8 3.5 14.5 8 14.5 8 12.25 12.5 8 12.5 1.5 8 1.5 8Z M8 9.75a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5Z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          {/* The line that crosses the eye is drawn and erased. */}
          <path
            d="M2.5 13.5l11-11"
            pathLength="1"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeDasharray="1 2"
            strokeDashoffset={visible ? 0 : 1.2}
            className="transition-[stroke-dashoffset] duration-(--jasro-speed) motion-reduce:transition-none"
          />
        </svg>
      </button>
    </div>
  );
}
