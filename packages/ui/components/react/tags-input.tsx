"use client";

import { type ComponentProps, useEffect, useId, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Badge } from "./badge";
import { Button } from "./button";

// The frame looks like Input, but it grows when the tags need one more line.
const frame = `flex min-h-8 w-full cursor-text flex-wrap items-center gap-1 rounded-(--jasro-radius)
  border border-strong bg-faint p-[3px] text-sm font-normal text-fg
  transition-[border-color,box-shadow] duration-(--jasro-speed-fast)
  not-has-focus-visible:not-has-aria-invalid:not-has-disabled:hover:border-field
  has-[input:focus-visible]:border-primary has-[input:focus-visible]:ring-3
  has-[input:focus-visible]:ring-primary/18 has-aria-invalid:border-danger
  has-aria-invalid:bg-danger/6 has-[input:disabled]:cursor-not-allowed
  has-[input:disabled]:opacity-50 pointer-coarse:min-h-10 pointer-coarse:text-base`;

export interface TagsInputProps extends Omit<
  ComponentProps<"input">,
  "defaultValue" | "max" | "onChange" | "value"
> {
  /** The tags, if you keep the state. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (tags: string[]) => void;
  /** How many tags there may be. */
  max?: number;
  /** Returns the text of an error if the tag does not fit. */
  validate?: (tag: string) => string | undefined;
  /** The name of the button that removes a tag. */
  removeLabel?: (tag: string) => string;
}

/** A field where words turn into tags: Enter or a comma adds one, Backspace removes the last. */
export function TagsInput({
  value,
  defaultValue = [],
  onValueChange,
  max = Infinity,
  validate,
  removeLabel = (tag) => `Remove ${tag}`,
  name,
  required,
  disabled,
  placeholder,
  className,
  onKeyDown,
  onBlur,
  ...props
}: TagsInputProps) {
  const [inner, setInner] = useState(defaultValue);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const errorId = useId();
  const tags = value ?? inner;

  // A form does not send while there is a wrong word in the field.
  useEffect(() => {
    input.current?.setCustomValidity(error);
  }, [error]);

  function change(next: string[]) {
    setInner(next);
    onValueChange?.(next);
  }

  /** Adds everything that is typed or pasted. The words that do not fit stay in the field. */
  function add(typed: string) {
    const next = [...tags];
    const wrong: string[] = [];
    let problem = "";
    for (const tag of typed.split(/[,\n]/).map((word) => word.trim())) {
      if (!tag || next.includes(tag)) continue;
      const reason = validate?.(tag);
      if (reason) problem ||= reason;
      if (reason || next.length >= max) wrong.push(tag);
      else next.push(tag);
    }
    if (next.length > tags.length) change(next);
    setText(wrong.join(", "));
    setError(problem);
  }

  return (
    <div className={twMerge("grid w-full gap-2", className)}>
      <div
        className={frame}
        onClick={(event) => {
          if (event.target === event.currentTarget) input.current?.focus();
        }}
      >
        {/* The field is first in the page, so a Label around it belongs to it, not to a button. */}
        <input
          ref={input}
          value={text}
          disabled={disabled}
          required={required && tags.length === 0}
          readOnly={tags.length >= max && !text}
          placeholder={tags.length === 0 ? placeholder : undefined}
          autoComplete="off"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => {
            const { value: typed } = event.target;
            if (/[,\n]/.test(typed)) return add(typed);
            setText(typed);
            setError("");
          }}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            if (event.nativeEvent.isComposing) return;
            if (event.key === "Enter" && text.trim()) {
              event.preventDefault();
              add(text);
            } else if (event.key === "Backspace" && !text && tags.length > 0) {
              change(tags.slice(0, -1));
            }
          }}
          onBlur={(event) => {
            onBlur?.(event);
            add(text);
          }}
          className="order-last h-6 w-0 min-w-20 flex-1 bg-transparent px-1.5 outline-hidden placeholder:text-muted disabled:cursor-not-allowed"
          {...props}
        />
        {tags.map((tag) => (
          <Badge key={tag} variant="soft" className="h-6 max-w-full pr-0.5">
            <span className="truncate">{tag}</span>
            <Button
              variant="ghost"
              size="xs"
              iconOnly
              disabled={disabled}
              aria-label={removeLabel(tag)}
              onClick={() => {
                change(tags.filter((other) => other !== tag));
                // The button goes away with its tag, so the focus returns to the field.
                input.current?.focus();
              }}
              className="size-5 pointer-coarse:size-6"
            >
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="m4.5 4.5 7 7m0-7-7 7"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </Button>
            {name && <input type="hidden" name={name} value={tag} disabled={disabled} />}
          </Badge>
        ))}
      </div>
      <p id={errorId} role="alert" className="text-sm font-normal text-danger empty:hidden">
        {error}
      </p>
    </div>
  );
}
