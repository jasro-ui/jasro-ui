"use client";

import { Combobox as Base } from "@base-ui/react/combobox";
import {
  Children,
  type ComponentProps,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useEffect,
  useRef,
} from "react";
import { twMerge } from "tailwind-merge";

// The field looks like Input, the list looks like Select.
const field = `flex h-8 w-full items-center rounded-(--jasro-radius) border border-strong bg-faint
  text-sm text-fg transition duration-(--jasro-speed-fast)
  not-focus-within:not-has-disabled:not-has-aria-invalid:hover:border-field
  focus-within:border-primary focus-within:ring-3 focus-within:ring-primary/18
  has-aria-invalid:border-danger has-aria-invalid:bg-danger/6
  has-aria-invalid:focus-within:ring-danger/18 has-disabled:cursor-not-allowed
  has-disabled:opacity-50 pointer-coarse:h-10 pointer-coarse:text-base`;

const popup = `max-h-[min(20rem,var(--available-height))] w-(--anchor-width) scroll-py-1 overflow-y-auto
  overscroll-contain rounded-(--jasro-radius-lg) border border-line bg-bg p-1 text-sm text-fg
  shadow-lg shadow-black/8 focus-visible:outline-hidden`;

const popupMotion = `origin-(--transform-origin) transition duration-(--jasro-speed-fast) ease-out
  data-ending-style:scale-97 data-ending-style:opacity-0 data-starting-style:scale-97
  data-starting-style:opacity-0 motion-reduce:transition-none`;

const item = `flex min-h-8 cursor-pointer items-center justify-between gap-3
  rounded-(--jasro-radius-sm) px-2.5 py-1 outline-hidden select-none
  data-disabled:cursor-not-allowed data-disabled:opacity-45 pointer-coarse:min-h-10`;

// One bar for the whole list: it slides to the item under the pointer or the arrow keys.
const highlight = "absolute inset-x-0 top-0 -z-1 rounded-(--jasro-radius-sm) bg-soft opacity-0";

const highlightMotion =
  "transition-[translate,height,opacity] duration-(--jasro-speed-fast) ease-out motion-reduce:transition-none";

export interface ComboboxProps extends Omit<
  ComponentProps<"input">,
  "children" | "defaultValue" | "onChange" | "value"
> {
  /** ComboboxItem elements. */
  children: ReactNode;
  /** The value of the selected item. null means that nothing is selected. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  /** What to show when nothing matches. */
  empty?: ReactNode;
  /** The name of the arrow button for screen readers. */
  openLabel?: string;
  /** The list opens softly and the highlight slides between the items. */
  animated?: boolean;
}

/** A Select with search: type a part of the name to filter the list. */
export function Combobox({
  children,
  value,
  defaultValue,
  onValueChange,
  empty = "Nothing found",
  openLabel = "Show the list",
  animated = true,
  className,
  name,
  form,
  required,
  disabled,
  readOnly,
  ...props
}: ComboboxProps) {
  const items = itemsOf(children);
  const byValue = new Map(items.map((element) => [element.props.value, element]));

  return (
    <Base.Root<string>
      items={[...byValue.keys()]}
      itemToStringLabel={(key) => textOf(byValue.get(key)?.props.children) || key}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onValueChange?.(next)}
      autoHighlight
      name={name}
      form={form}
      required={required}
      disabled={disabled}
      readOnly={readOnly}
    >
      <Base.InputGroup className={twMerge(field, className)}>
        <Base.Input
          className="h-full w-full min-w-0 bg-transparent pb-px pl-2.5 outline-hidden placeholder:text-muted disabled:cursor-not-allowed"
          {...props}
        />
        <Base.Trigger
          aria-label={openLabel}
          className="grid h-full w-8 shrink-0 cursor-pointer place-items-center text-muted outline-hidden disabled:cursor-not-allowed pointer-coarse:w-10"
        >
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
            <path
              d="m4 6 4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Base.Trigger>
      </Base.InputGroup>
      <Base.Portal>
        <Base.Positioner align="start" sideOffset={6} className="z-50 outline-hidden">
          <Base.Popup className={twMerge(popup, animated && popupMotion)}>
            <Base.Empty>
              <div className="px-2.5 py-4 text-center text-muted">{empty}</div>
            </Base.Empty>
            <Base.List className="relative isolate">
              <Base.Collection>{(key: string) => byValue.get(key)}</Base.Collection>
              <Highlight animated={animated} />
            </Base.List>
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}

export interface ComboboxItemProps extends Omit<
  ComponentProps<typeof Base.Item>,
  "className" | "value"
> {
  value: string;
  className?: string;
}

/** The text inside is what the search looks at and what the field shows. */
export function ComboboxItem({ className, children, ...props }: ComboboxItemProps) {
  return (
    <Base.Item className={twMerge(item, className)} {...props}>
      <span className="min-w-0">{children}</span>
      <Base.ItemIndicator className="shrink-0">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
          <path
            d="m3.5 8.5 3 3 6-7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Base.ItemIndicator>
    </Base.Item>
  );
}

function Highlight({ animated }: { animated: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current?.parentElement) return;
    const bar: HTMLElement = ref.current;
    const list: HTMLElement = ref.current.parentElement;

    function move() {
      const target = list.querySelector<HTMLElement>("[data-highlighted]");
      if (!target) {
        bar.style.opacity = "0";
        return;
      }
      // A hidden bar appears in place, only a visible one slides.
      const appears = bar.style.opacity !== "1";
      if (appears) bar.style.transition = "none";
      bar.style.translate = `0 ${target.offsetTop}px`;
      bar.style.height = `${target.offsetHeight}px`;
      if (appears) {
        bar.getBoundingClientRect();
        bar.style.transition = "";
      }
      bar.style.opacity = "1";
    }

    move();
    const observer = new MutationObserver(move);
    observer.observe(list, {
      subtree: true,
      childList: true,
      attributeFilter: ["data-highlighted"],
    });
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} aria-hidden="true" className={twMerge(highlight, animated && highlightMotion)} />;
}

// Items must be written right inside Combobox (map is fine), not hidden inside another component.
function itemsOf(children: ReactNode): ReactElement<ComboboxItemProps>[] {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement<ComboboxItemProps>(child)) return [];
    return child.props.value === undefined ? itemsOf(child.props.children as ReactNode) : [child];
  });
}

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  return isValidElement<{ children?: ReactNode }>(node) ? textOf(node.props.children) : "";
}
