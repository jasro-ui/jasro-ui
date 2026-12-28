"use client";

import { Select as Base } from "@base-ui/react/select";
import {
  Children,
  type ComponentProps,
  isValidElement,
  type ReactNode,
  useEffect,
  useRef,
} from "react";
import { twMerge } from "tailwind-merge";

// The button looks like Input, the list looks like Dropdown.
const trigger = `flex h-8 w-full cursor-pointer items-center justify-between gap-2
  rounded-(--jasro-radius) border border-strong bg-faint pr-2 pb-px pl-2.5 text-left text-sm
  font-normal text-fg transition duration-(--jasro-speed-fast)
  enabled:hover:not-focus-visible:not-aria-invalid:border-field focus-visible:border-primary
  focus-visible:ring-3 focus-visible:ring-primary/18 focus-visible:outline-hidden
  aria-invalid:border-danger aria-invalid:bg-danger/6 aria-invalid:focus-visible:ring-danger/18
  data-popup-open:border-primary disabled:cursor-not-allowed disabled:opacity-50
  pointer-coarse:h-10 pointer-coarse:text-base`;

const popup = `max-h-(--available-height) min-w-(--anchor-width) overflow-y-auto
  rounded-(--jasro-radius-lg) border border-line bg-bg p-1 text-sm text-fg shadow-lg
  shadow-black/8 focus-visible:outline-hidden`;

const popupMotion = `origin-(--transform-origin) transition duration-(--jasro-speed-fast) ease-out
  data-ending-style:scale-97 data-ending-style:opacity-0 data-starting-style:scale-97
  data-starting-style:opacity-0 motion-reduce:transition-none`;

const item = `flex h-8 cursor-pointer items-center justify-between gap-3
  rounded-(--jasro-radius-sm) px-2.5 outline-hidden select-none
  data-disabled:cursor-not-allowed data-disabled:opacity-45
  pointer-coarse:h-10`;

// One bar for the whole list: it slides to the item under the pointer or the arrow keys.
const highlight = `absolute inset-x-0 top-0 -z-1 rounded-(--jasro-radius-sm) bg-soft
  opacity-0`;

const highlightMotion =
  "transition-[translate,height,opacity] duration-(--jasro-speed-fast) ease-out motion-reduce:transition-none";

type RootProps = ComponentProps<typeof Base.Root<string>>;

export interface SelectProps
  extends
    Omit<ComponentProps<"button">, "children" | "defaultValue" | "disabled" | "form" | "name" | "value">,
    Pick<
      RootProps,
      "defaultValue" | "disabled" | "form" | "name" | "onValueChange" | "required" | "value"
    > {
  /** SelectItem and SelectGroup elements. */
  children: ReactNode;
  /** The text while nothing is selected. */
  placeholder?: ReactNode;
  /** The list opens softly and the highlight slides between the items. */
  animated?: boolean;
}

export function Select({
  children,
  placeholder,
  animated = true,
  className,
  value,
  defaultValue,
  onValueChange,
  name,
  form,
  required,
  disabled,
  ...props
}: SelectProps) {
  return (
    <Base.Root
      items={itemsOf(children)}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      name={name}
      form={form}
      required={required}
      disabled={disabled}
    >
      <Base.Trigger className={twMerge(trigger, className)} {...props}>
        <Base.Value placeholder={placeholder} className="truncate data-placeholder:text-muted" />
        <Base.Icon className="shrink-0 text-muted">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
            <path
              d="m4 6 4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Base.Icon>
      </Base.Trigger>
      <Base.Portal>
        <Base.Positioner
          alignItemWithTrigger={false}
          align="start"
          sideOffset={6}
          className="z-50 outline-hidden"
        >
          <Base.Popup className={twMerge(popup, animated && popupMotion)}>
            <Base.List className="relative isolate">
              {children}
              <Highlight animated={animated} />
            </Base.List>
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}

export interface SelectItemProps extends Omit<ComponentProps<typeof Base.Item>, "className" | "value"> {
  value: string;
  className?: string;
}

export function SelectItem({ className, children, ...props }: SelectItemProps) {
  return (
    <Base.Item className={twMerge(item, className)} {...props}>
      <Base.ItemText>{children}</Base.ItemText>
      <Base.ItemIndicator>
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

export interface SelectGroupProps {
  /** The name above the group. */
  label: ReactNode;
  children: ReactNode;
}

export function SelectGroup({ label, children }: SelectGroupProps) {
  return (
    <Base.Group>
      <Base.GroupLabel className="px-2.5 pt-2 pb-1 text-xs font-medium text-muted">
        {label}
      </Base.GroupLabel>
      {children}
    </Base.Group>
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

// The list is not on the page until it opens, so the button takes the text of the selected item
// from the children. Items must be written right here, not hidden inside another component.
function itemsOf(children: ReactNode): { value: string; label: ReactNode }[] {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement<{ value?: string; children?: ReactNode }>(child)) return [];
    const { value, children: content } = child.props;
    return value === undefined ? itemsOf(content) : [{ value, label: content }];
  });
}
