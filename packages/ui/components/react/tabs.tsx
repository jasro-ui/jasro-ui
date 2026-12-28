import { Tabs as Base } from "@base-ui/react/tabs";
import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

const root = "group/tabs flex flex-col gap-4 data-[orientation=vertical]:flex-row";

const list = `relative flex w-fit max-w-full gap-0.5 overflow-x-auto
  rounded-(--jasro-radius) bg-soft p-0.75 data-[orientation=vertical]:shrink-0
  data-[orientation=vertical]:flex-col data-[orientation=vertical]:self-start`;

const tab = `relative z-1 flex h-7 shrink-0 cursor-pointer items-center justify-center gap-1.5
  rounded-(--jasro-radius-sm) px-3 pb-px text-sm font-medium whitespace-nowrap text-muted
  transition-colors duration-(--jasro-speed-fast) group-data-still/tabs:transition-none hover:text-fg focus-visible:outline-2
  focus-visible:-outline-offset-2 focus-visible:outline-primary data-active:text-fg
  data-disabled:cursor-not-allowed data-disabled:opacity-45 data-disabled:hover:text-muted
  data-[orientation=vertical]:justify-start pointer-coarse:h-9 [:where(&_svg)]:size-4
  [:where(&_svg)]:shrink-0`;

// Base UI measures the active tab, so the highlight slides from one tab to another.
const indicator = `absolute top-(--active-tab-top) left-(--active-tab-left) h-(--active-tab-height)
  w-(--active-tab-width) rounded-(--jasro-radius-sm) bg-strong
  transition-[top,left,width,height] duration-(--jasro-speed) ease-out group-data-still/tabs:transition-none
  motion-reduce:transition-none`;

const panel = `min-w-0 flex-1 text-sm focus-visible:rounded-(--jasro-radius) focus-visible:outline-2
  focus-visible:outline-offset-4 focus-visible:outline-primary`;

type Props<T> = Omit<T, "className"> & { className?: string };

export interface TabsProps extends Props<ComponentProps<typeof Base.Root>> {
  /** The highlight slides from one tab to another. */
  animated?: boolean;
}

export function Tabs({ animated = true, className, ...props }: TabsProps) {
  return (
    <Base.Root
      data-still={!animated || undefined}
      className={twMerge(root, className)}
      {...props}
    />
  );
}

export function TabsList({
  className,
  children,
  ...props
}: Props<ComponentProps<typeof Base.List>>) {
  return (
    <Base.List className={twMerge(list, className)} {...props}>
      {children}
      <Base.Indicator className={indicator} />
    </Base.List>
  );
}

export function Tab({ className, ...props }: Props<ComponentProps<typeof Base.Tab>>) {
  return <Base.Tab className={twMerge(tab, className)} {...props} />;
}

export function TabsPanel({ className, ...props }: Props<ComponentProps<typeof Base.Panel>>) {
  return <Base.Panel className={twMerge(panel, className)} {...props} />;
}
