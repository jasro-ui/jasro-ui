import { Menu as Base } from "@base-ui/react/menu";
import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

// Base UI adds the arrow keys, search by typing and keeps the menu inside the screen.
export const Dropdown = Base.Root;
export const DropdownTrigger = Base.Trigger;
export const DropdownGroup = Base.Group;
export const DropdownRadioGroup = Base.RadioGroup;
export const DropdownSubmenu = Base.SubmenuRoot;

const popup = `max-h-(--available-height) min-w-44 origin-(--transform-origin) overflow-y-auto
  rounded-[calc(var(--jasro-radius)*1.2)] border border-line bg-bg p-1 text-sm text-fg shadow-lg
  shadow-black/8 transition duration-120 ease-out focus-visible:outline-hidden
  data-ending-style:scale-97 data-ending-style:opacity-0 data-starting-style:scale-97
  data-starting-style:opacity-0 motion-reduce:transition-none`;

const item = `flex h-8 cursor-pointer items-center gap-2 rounded-[calc(var(--jasro-radius)*0.8)] px-2.5
  outline-hidden select-none data-disabled:cursor-not-allowed data-disabled:opacity-45
  data-highlighted:bg-fg/8 data-popup-open:bg-fg/8 pointer-coarse:h-10 [:where(&_svg)]:size-4
  [:where(&_svg)]:shrink-0`;

const danger = "text-danger data-highlighted:bg-danger/12";

type Props<T> = Omit<T, "className"> & { className?: string };

export interface DropdownContentProps
  extends
    Props<ComponentProps<typeof Base.Popup>>,
    Pick<ComponentProps<typeof Base.Positioner>, "side" | "align" | "sideOffset"> {}

export function DropdownContent({
  side,
  align = "start",
  sideOffset = 6,
  className,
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
        <Base.Popup className={twMerge(popup, className)} {...props} />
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
      className={twMerge(item, variant === "danger" && danger, className)}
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
