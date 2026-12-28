"use client";

import { Menu as Base } from "@base-ui/react/menu";
import { type ComponentProps, useEffect, useRef } from "react";
import { twMerge } from "tailwind-merge";

// Base UI adds the arrow keys, search by typing and keeps the menu inside the screen.
export const Dropdown = Base.Root;
export const DropdownTrigger = Base.Trigger;
export const DropdownGroup = Base.Group;
export const DropdownRadioGroup = Base.RadioGroup;
export const DropdownSubmenu = Base.SubmenuRoot;

const popup = `relative isolate max-h-(--available-height) min-w-44 overflow-y-auto
  rounded-(--jasro-radius-lg) border border-line bg-bg p-1 text-sm text-fg shadow-lg
  shadow-black/8 focus-visible:outline-hidden`;

const popupMotion = `origin-(--transform-origin) transition duration-(--jasro-speed-fast) ease-out
  data-ending-style:scale-97 data-ending-style:opacity-0 data-starting-style:scale-97
  data-starting-style:opacity-0 motion-reduce:transition-none`;

const item = `flex h-8 cursor-pointer items-center gap-2 rounded-(--jasro-radius-sm) px-2.5
  outline-hidden select-none data-disabled:cursor-not-allowed data-disabled:opacity-45
  pointer-coarse:h-10 [:where(&_svg)]:size-4
  [:where(&_svg)]:shrink-0`;

// One bar for the whole menu: it slides to the item under the pointer or the arrow keys.
const highlight = `absolute inset-x-1 top-0 -z-1 rounded-(--jasro-radius-sm) bg-soft
  opacity-0 data-danger:bg-danger/12`;

const highlightMotion = `transition-[translate,height,opacity,background-color] duration-(--jasro-speed-fast) ease-out
  motion-reduce:transition-none`;

type Props<T> = Omit<T, "className"> & { className?: string };

export interface DropdownContentProps
  extends
    Props<ComponentProps<typeof Base.Popup>>,
    Pick<ComponentProps<typeof Base.Positioner>, "side" | "align" | "sideOffset"> {
  /** The menu opens softly and the highlight slides between the items. */
  animated?: boolean;
}

export function DropdownContent({
  side,
  align = "start",
  sideOffset = 6,
  animated = true,
  className,
  children,
  ...props
}: DropdownContentProps) {
  return (
    <Base.Portal>
      <Base.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50 outline-hidden"
      >
        <Base.Popup className={twMerge(popup, animated && popupMotion, className)} {...props}>
          {children}
          <Highlight animated={animated} />
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  );
}

export interface DropdownItemProps extends Props<ComponentProps<typeof Base.Item>> {
  /** Use danger for actions that delete something. */
  variant?: "default" | "danger";
}

export function DropdownItem({ variant = "default", className, ...props }: DropdownItemProps) {
  return (
    <Base.Item
      data-danger={variant === "danger" || undefined}
      className={twMerge(item, variant === "danger" && "text-danger", className)}
      {...props}
    />
  );
}

export function DropdownLink({
  className,
  ...props
}: Props<ComponentProps<typeof Base.LinkItem>>) {
  return <Base.LinkItem className={twMerge(item, className)} {...props} />;
}

export function DropdownCheckboxItem({
  className,
  children,
  ...props
}: Props<ComponentProps<typeof Base.CheckboxItem>>) {
  return (
    <Base.CheckboxItem className={twMerge(item, "pr-8", className)} {...props}>
      {children}
      <Base.CheckboxItemIndicator className="-mr-6 ml-auto">
        <CheckIcon />
      </Base.CheckboxItemIndicator>
    </Base.CheckboxItem>
  );
}

export function DropdownRadioItem({
  className,
  children,
  ...props
}: Props<ComponentProps<typeof Base.RadioItem>>) {
  return (
    <Base.RadioItem className={twMerge(item, "pr-8", className)} {...props}>
      {children}
      <Base.RadioItemIndicator className="-mr-6 ml-auto">
        <CheckIcon />
      </Base.RadioItemIndicator>
    </Base.RadioItem>
  );
}

export function DropdownSubmenuTrigger({
  className,
  children,
  ...props
}: Props<ComponentProps<typeof Base.SubmenuTrigger>>) {
  return (
    <Base.SubmenuTrigger className={twMerge(item, className)} {...props}>
      {children}
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="-mr-1 ml-auto text-muted">
        <path d="m6 4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </Base.SubmenuTrigger>
  );
}

/** The name of a group. Put it inside DropdownGroup or DropdownRadioGroup. */
export function DropdownLabel({
  className,
  ...props
}: Props<ComponentProps<typeof Base.GroupLabel>>) {
  return (
    <Base.GroupLabel
      className={twMerge("px-2.5 pt-2 pb-1 text-xs font-medium text-muted", className)}
      {...props}
    />
  );
}

export function DropdownSeparator({
  className,
  ...props
}: Props<ComponentProps<typeof Base.Separator>>) {
  return <Base.Separator className={twMerge("-mx-1 my-1 h-px bg-line", className)} {...props} />;
}

function Highlight({ animated }: { animated: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current?.parentElement) return;
    const bar: HTMLElement = ref.current;
    const menu: HTMLElement = ref.current.parentElement;

    function move() {
      // While a submenu is open, the item that opened it stays highlighted.
      const target =
        menu.querySelector<HTMLElement>("[data-highlighted]") ??
        menu.querySelector<HTMLElement>("[data-popup-open]");
      if (!target) {
        bar.style.opacity = "0";
        return;
      }
      // A hidden bar appears in place, only a visible one slides.
      const appears = bar.style.opacity !== "1";
      if (appears) bar.style.transition = "none";
      bar.style.translate = `0 ${target.offsetTop}px`;
      bar.style.height = `${target.offsetHeight}px`;
      bar.toggleAttribute("data-danger", target.hasAttribute("data-danger"));
      if (appears) {
        bar.getBoundingClientRect();
        bar.style.transition = "";
      }
      bar.style.opacity = "1";
    }

    move();
    const observer = new MutationObserver(move);
    observer.observe(menu, {
      subtree: true,
      childList: true,
      attributeFilter: ["data-highlighted", "data-popup-open"],
    });
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} aria-hidden="true" className={twMerge(highlight, animated && highlightMotion)} />;
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="m3.5 8.5 3 3 6-7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
