"use client";

import { ContextMenu as Base } from "@base-ui/react/context-menu";
import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import {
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
} from "./dropdown";

// It is a Dropdown that opens at the pointer: on a right click, or a long press on a phone.
export const ContextMenu = Base.Root;
export const ContextMenuContent = DropdownContent;
export const ContextMenuItem = DropdownItem;
export const ContextMenuLink = DropdownLink;
export const ContextMenuCheckboxItem = DropdownCheckboxItem;
export const ContextMenuRadioGroup = DropdownRadioGroup;
export const ContextMenuRadioItem = DropdownRadioItem;
export const ContextMenuSubmenu = DropdownSubmenu;
export const ContextMenuSubmenuTrigger = DropdownSubmenuTrigger;
export const ContextMenuGroup = DropdownGroup;
export const ContextMenuLabel = DropdownLabel;
export const ContextMenuSeparator = DropdownSeparator;

export interface ContextMenuTriggerProps extends Omit<
  ComponentProps<typeof Base.Trigger>,
  "className"
> {
  className?: string;
}

/** The area where a right click opens the menu. */
export function ContextMenuTrigger({ className, ...props }: ContextMenuTriggerProps) {
  // Without select-none a long press on a phone selects the text instead.
  return (
    <Base.Trigger
      className={twMerge("pointer-coarse:select-none [-webkit-touch-callout:none]", className)}
      {...props}
    />
  );
}
