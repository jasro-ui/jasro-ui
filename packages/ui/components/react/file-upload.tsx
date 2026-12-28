"use client";

import {
  type ComponentProps,
  type DragEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { twMerge } from "tailwind-merge";

const zone = `flex w-full cursor-pointer flex-col items-center justify-center gap-1
  rounded-(--jasro-radius-xl) border border-dashed border-field bg-faint px-4 py-8 text-center
  text-sm text-fg transition-colors duration-(--jasro-speed-fast) hover:bg-soft
  has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary
  has-aria-invalid:border-danger data-dragging:border-primary data-dragging:bg-soft
  has-disabled:cursor-not-allowed has-disabled:opacity-50 has-disabled:hover:bg-faint`;

const removeButton = `-mr-1 grid size-8 shrink-0 cursor-pointer place-items-center
  rounded-(--jasro-radius-sm) text-muted transition-colors duration-(--jasro-speed-fast)
  hover:bg-soft hover:text-fg focus-visible:outline-2 focus-visible:-outline-offset-2
  focus-visible:outline-primary pointer-coarse:size-10`;

const defaultLabels = {
  remove: (name: string) => `Remove ${name}`,
  tooBig: (name: string, limit: string) => `${name} is bigger than ${limit}`,
  wrongType: (name: string) => `${name} is a file of another type`,
};

export interface FileUploadProps extends Omit<
  ComponentProps<"input">,
  "children" | "defaultValue" | "onChange" | "type" | "value"
> {
  /** The main text of the area. */
  label?: ReactNode;
  /** The small text under it: which files and how big. */
  hint?: ReactNode;
  /** The chosen files, if you keep the state. */
  files?: File[];
  onFilesChange?: (files: File[]) => void;
  /** The biggest size of one file in bytes. */
  maxSize?: number;
  /** The texts of the errors and of the remove button. */
  labels?: Partial<typeof defaultLabels>;
}

/** An area for files: drop them or click to choose. It does not send them, that is up to you. */
export function FileUpload({
  label = "Drop files here or click to choose",
  hint,
  files: outer,
  onFilesChange,
  maxSize,
  labels,
  accept,
  multiple = false,
  disabled,
  className,
  ...props
}: FileUploadProps) {
  const [inner, setInner] = useState<File[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [dragging, setDragging] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const files = outer ?? inner;
  const text = { ...defaultLabels, ...labels };

  // The field holds the same files as the list, so an ordinary form sends them.
  useEffect(() => {
    const data = new DataTransfer();
    for (const file of files) data.items.add(file);
    if (input.current) input.current.files = data.files;
  }, [files]);

  function change(next: File[]) {
    setInner(next);
    onFilesChange?.(next);
  }

  function add(added: File[]) {
    if (added.length === 0) return;
    const problems: string[] = [];
    const good = (multiple ? added : added.slice(0, 1)).filter((file) => {
      if (!isAccepted(file, accept)) problems.push(text.wrongType(file.name));
      else if (maxSize !== undefined && file.size > maxSize) {
        problems.push(text.tooBig(file.name, sizeOf(maxSize)));
      } else return true;
      return false;
    });
    setErrors(problems);
    if (!multiple) {
      if (good.length > 0) change(good);
      return;
    }
    const known = new Set(files.map(idOf));
    const fresh = good.filter((file) => !known.has(idOf(file)));
    if (fresh.length > 0) change([...files, ...fresh]);
  }

  function drag(event: DragEvent, inside: boolean) {
    event.preventDefault();
    // Moving over the text inside the area is not leaving it.
    if (!inside && event.currentTarget.contains(event.relatedTarget as Node | null)) return;
    setDragging(inside && !disabled);
  }

  return (
    <div className={twMerge("grid w-full gap-2 text-sm text-fg", className)}>
      <label
        data-dragging={dragging || undefined}
        onDragEnter={(event) => drag(event, true)}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={(event) => drag(event, false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          if (!disabled) add([...event.dataTransfer.files]);
        }}
        className={twMerge(zone, "relative")}
      >
        <input
          ref={input}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(event) => {
            const chosen = [...(event.target.files ?? [])];
            // The browser puts only the new files into the field: bring the old ones back.
            const data = new DataTransfer();
            for (const file of files) data.items.add(file);
            event.target.files = data.files;
            add(chosen);
          }}
          className="sr-only"
          {...props}
        />
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="mb-1 size-5 text-muted">
          <path
            d="M8 10.5v-8M4.75 5.5 8 2.25l3.25 3.25M2.5 10.5V12A1.5 1.5 0 0 0 4 13.5h8a1.5 1.5 0 0 0 1.5-1.5v-1.5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-medium">{label}</span>
        {hint && <span className="text-xs text-muted">{hint}</span>}
      </label>

      <div role="alert" className="grid gap-1 text-danger wrap-anywhere empty:hidden">
        {errors.map((error) => (
          <p key={error}>{error}</p>
        ))}
      </div>

      {files.length > 0 && (
        <ul className="grid gap-2">
          {files.map((file) => (
            <li
              key={idOf(file)}
              className="flex min-w-0 items-center gap-3 rounded-(--jasro-radius) border border-line py-1 pr-2 pl-3"
            >
              <span className="truncate font-medium">{file.name}</span>
              <span className="ml-auto shrink-0 text-xs text-muted tabular-nums">
                {sizeOf(file.size)}
              </span>
              <button
                type="button"
                disabled={disabled}
                aria-label={text.remove(file.name)}
                onClick={() => {
                  setErrors([]);
                  change(files.filter((other) => other !== file));
                  // The button goes away with its row, so the focus returns to the area.
                  input.current?.focus();
                }}
                className={removeButton}
              >
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
                  <path
                    d="m4 4 8 8M12 4l-8 8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const idOf = (file: File) => `${file.name} ${file.size} ${file.lastModified}`;

function sizeOf(bytes: number) {
  const units = ["B", "KB", "MB", "GB"];
  let index = 0;
  let size = bytes;
  while (size >= 1000 && index < units.length - 1) {
    size /= 1000;
    index++;
  }
  return `${Number(size.toFixed(size < 10 ? 1 : 0))} ${units[index]}`;
}

// The browser checks accept only in its own window, not for dropped files.
function isAccepted(file: File, accept?: string) {
  if (!accept) return true;
  return accept.split(",").some((part) => {
    const rule = part.trim().toLowerCase();
    if (rule.startsWith(".")) return file.name.toLowerCase().endsWith(rule);
    if (rule.endsWith("/*")) return file.type.startsWith(rule.slice(0, -1));
    return file.type === rule;
  });
}
