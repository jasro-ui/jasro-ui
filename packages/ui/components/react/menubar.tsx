"use client";

import { Menubar as Base } from "@base-ui/react/menubar";
import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import {
  Dropdown,
  DropdownCheckboxItem,
  DropdownContent,
  DropdownGroup,
  DropdownItem,
  DropdownLabel,
  DropdownLink,
  DropdownRadioGroup,
  DropdownRadioItem,
  DropdownSeparator,
  DropdownSubmenu,
  DropdownSubmenuTrigger,
  DropdownTrigger,
} from "./dropdown";

// Several Dropdowns in a row: once one is open, the others open under the pointer.
export const MenubarMenu = Dropdown;
export const MenubarContent = DropdownContent;
export const MenubarItem = DropdownItem;
export const MenubarLink = DropdownLink;
export const MenubarCheckboxItem = DropdownCheckboxItem;
export const MenubarRadioGroup = DropdownRadioGroup;
export const MenubarRadioItem = DropdownRadioItem;
export const MenubarSubmenu = DropdownSubmenu;
export const MenubarSubmenuTrigger = DropdownSubmenuTrigger;
export const MenubarGroup = DropdownGroup;
export const MenubarLabel = DropdownLabel;
export const MenubarSeparator = DropdownSeparator;

const bar = `flex w-fit max-w-full gap-0.5 overflow-x-auto rounded-(--jasro-radius) border
  border-line bg-bg p-0.75`;

const trigger = `flex h-7 shrink-0 cursor-pointer items-center rounded-(--jasro-radius-sm) px-2.5
  text-sm font-medium text-fg outline-hidden transition-colors duration-(--jasro-speed-fast)
  select-none hover:bg-soft focus-visible:bg-soft data-popup-open:bg-soft
  data-disabled:cursor-not-allowed data-disabled:opacity-45 pointer-coarse:h-9`;

type Props<T> = Omit<T, "className"> & { className?: string };

export function Menubar({ className, ...props }: Props<ComponentProps<typeof Base>>) {
  return <Base className={twMerge(bar, className)} {...props} />;
}

export function MenubarTrigger({
  className,
  ...props
}: Props<ComponentProps<typeof DropdownTrigger>>) {
  return <DropdownTrigger className={twMerge(trigger, className)} {...props} />;
}
