"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  type RefObject,
  use,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { twMerge } from "tailwind-merge";
import { Button, type ButtonProps } from "./button";
import { Sheet, SheetContent, SheetTitle } from "./sheet";
import { Tooltip } from "./tooltip";

// Icons stand in the same place in both states: 12px of the sidebar and 8px of the item.
const item = `flex h-8 w-full shrink-0 cursor-pointer items-center gap-2 overflow-hidden
  rounded-(--jasro-radius) px-2 text-left text-sm font-medium text-muted select-none
  hover:bg-faint hover:text-fg focus-visible:outline-2 focus-visible:-outline-offset-2
  focus-visible:outline-primary aria-[current=page]:bg-soft aria-[current=page]:text-fg
  data-popup-open:bg-soft data-popup-open:text-fg pointer-coarse:h-10`;

const itemMotion = "transition-colors duration-(--jasro-speed-fast)";

/** A place for an icon. An Avatar may be a bit bigger, it stays in the middle. */
const iconBox = "flex size-4 shrink-0 items-center justify-center [:where(&_svg)]:size-4";

// The text stays on the page for screen readers when only the icons are visible.
const hiding = "group-data-[collapsed=true]/sidebar:opacity-0";

const hidingMotion = "transition-opacity duration-(--jasro-speed) motion-reduce:transition-none";

interface SidebarState {
  /** false: only the icons are visible. */
  open: boolean;
  setOpen: (open: boolean) => void;
  /** What the button of the menu does: folds the sidebar or, when there is little room, opens it. */
  toggle: () => void;
  /** Closes the panel after your own action in it. Next to the page it does nothing. */
  closePanel: () => void;
}

interface Inner extends SidebarState {
  aside: RefObject<HTMLElement | null>;
  panel: boolean;
  setPanel: (open: boolean) => void;
  animated: boolean;
  contained: boolean;
  /** Whether this copy of the menu shows only the icons. In the panel it never does. */
  collapsed: boolean;
}

const Context = createContext<Inner | null>(null);

function useInner() {
  const context = use(Context);
  if (!context) throw new Error("Put this part of Sidebar inside SidebarLayout.");
  return context;
}

/** For your own buttons inside SidebarLayout. */
export function useSidebar(): SidebarState {
  const { open, setOpen, toggle, closePanel } = useInner();
  return { open, setOpen, toggle, closePanel };
}

export interface SidebarLayoutProps extends ComponentProps<"div"> {
  /** Whether the sidebar has its full width. Needed only if you keep the state yourself. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** With "b" the sidebar folds on Ctrl B, or ⌘ B on a Mac. */
  shortcut?: string;
  /** The panel opens inside this frame, not over the whole screen: for a preview or a part of a page. */
  contained?: boolean;
  /** The sidebar and its groups open smoothly. */
  animated?: boolean;
}

/**
 * The frame of the page: Sidebar and next to it your content. It looks at its own width, not at the
 * screen: when there is little room, the sidebar moves into a panel behind SidebarTrigger.
 */
export function SidebarLayout({
  open: openProp,
  defaultOpen = true,
  onOpenChange,
  shortcut,
  contained = false,
  animated = true,
  className,
  children,
  ...props
}: SidebarLayoutProps) {
  const [openState, setOpenState] = useState(defaultOpen);
  const [panel, setPanel] = useState(false);
  const aside = useRef<HTMLElement>(null);
  const open = openProp ?? openState;

  const setOpen = useCallback(
    (next: boolean) => {
      setOpenState(next);
      onOpenChange?.(next);
    },
    [onOpenChange],
  );

  const toggle = useCallback(() => {
    // A sidebar that is hidden for lack of room has no size.
    if (aside.current?.getClientRects().length) setOpen(!open);
    else setPanel((current) => !current);
  }, [open, setOpen]);

  const closePanel = useCallback(() => setPanel(false), []);

  useEffect(() => {
    if (!shortcut) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.shiftKey) return;
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== shortcut) return;
      event.preventDefault();
      toggle();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [shortcut, toggle]);

  const context = useMemo(
    () => ({ open, setOpen, toggle, closePanel, aside, panel, setPanel, animated, contained, collapsed: !open }),
    [open, setOpen, toggle, closePanel, panel, animated, contained],
  );

  return (
    <Context value={context}>
      <div
        className={twMerge(
          "@container/sidebar flex min-h-dvh w-full bg-bg text-fg",
          contained && "overflow-hidden contain-layout",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </Context>
  );
}

export interface SidebarProps extends ComponentProps<"aside"> {
  /** The name of the menu for screen readers. */
  label?: string;
  side?: "left" | "right";
}

/** The menu itself. It stays on the screen while the page scrolls. */
export function Sidebar({
  label = "Menu",
  side = "left",
  className,
  children,
  ...props
}: SidebarProps) {
  const context = useInner();
  const { aside, open, panel, setPanel, animated, contained } = context;
  const box = useRef<HTMLDivElement>(null);
  const inPanel = useMemo(() => ({ ...context, collapsed: false }), [context]);

  return (
    <>
      <aside
        ref={aside}
        aria-label={label}
        data-collapsed={!open}
        className={twMerge(
          "group/sidebar hidden w-60 shrink-0 border-line @lg/sidebar:block",
          side === "left" ? "border-r" : "order-last border-l",
          animated &&
            `transition-[width] duration-(--jasro-speed-slow) ease-(--jasro-ease)
            motion-reduce:transition-none`,
          className,
          !open && "w-14",
        )}
        {...props}
      >
        <div className="sticky top-0 flex h-full max-h-dvh flex-col gap-2 py-3">{children}</div>
      </aside>

      <Sheet open={panel} onOpenChange={setPanel}>
        <SheetContent
          side={side}
          animated={animated}
          container={contained ? box : undefined}
          className="max-w-72 gap-2 overflow-hidden px-0 py-3"
        >
          <SheetTitle className="sr-only">{label}</SheetTitle>
          <Context value={inPanel}>{children}</Context>
        </SheetContent>
      </Sheet>
      {contained && <div ref={box} className="contents" />}
    </>
  );
}

/** The top of the sidebar: a name of the product or a SidebarItem that opens a menu. */
export function SidebarHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={twMerge("grid shrink-0 gap-0.5 px-3", className)} {...props} />;
}

/** The middle with the groups. It scrolls when they do not fit. */
export function SidebarContent({ className, ...props }: ComponentProps<"nav">) {
  return (
    <nav
      className={twMerge(
        "flex min-h-0 flex-1 flex-col gap-4 overflow-x-hidden overflow-y-auto overscroll-contain px-3",
        className,
      )}
      {...props}
    />
  );
}

/** The bottom: the user or settings. */
export function SidebarFooter({ className, ...props }: ComponentProps<"div">) {
  return <div className={twMerge("mt-auto grid shrink-0 gap-0.5 px-3", className)} {...props} />;
}

export interface SidebarGroupProps extends Omit<ComponentProps<"div">, "title"> {
  /** The name above the items. When only the icons are visible, it folds and leaves no empty place. */
  title?: ReactNode;
}

/** Items about one thing. */
export function SidebarGroup({ title, className, children, ...props }: SidebarGroupProps) {
  const { animated } = useInner();
  const id = useId();

  return (
    <div
      role="group"
      aria-labelledby={title ? id : undefined}
      className={twMerge("grid shrink-0 grid-cols-1 gap-0.5", className)}
      {...props}
    >
      {title && (
        <div
          id={id}
          className={twMerge(
            `h-7 truncate px-2 text-xs/7 text-muted group-data-[collapsed=true]/sidebar:h-0
            group-data-[collapsed=true]/sidebar:opacity-0`,
            animated &&
              `transition-[height,opacity] duration-(--jasro-speed-slow) ease-(--jasro-ease)
              motion-reduce:transition-none`,
          )}
        >
          {title}
        </div>
      )}
      {children}
    </div>
  );
}

export interface SidebarItemProps extends ComponentProps<"a"> {
  icon?: ReactNode;
  /** The page that is open now. */
  current?: boolean;
  /** A number or a short word on the right. */
  badge?: ReactNode;
  /** Your own element, for example a link of your router. Without it and without href it is a button. */
  render?: useRender.RenderProp;
}

/** A link or a button. When only the icons are visible, its text becomes a hint. */
export function SidebarItem({
  icon,
  current = false,
  badge,
  render,
  href,
  ref,
  className,
  children,
  ...props
}: SidebarItemProps) {
  const { collapsed, animated, setPanel } = useInner();

  const element = useRender({
    render: render ?? (href === undefined ? <button type="button" /> : <a href={href} />),
    ref,
    props: mergeProps<"a">(
      {
        "aria-current": current ? "page" : undefined,
        // A link leads to another page, so the panel is not needed any more.
        onClick: (event) => {
          if (event.currentTarget.tagName === "A") setPanel(false);
        },
        children: (
          <>
            {icon && <span className={iconBox}>{icon}</span>}
            <span className={twMerge("min-w-0 flex-1 truncate", hiding, animated && hidingMotion)}>
              {children}
            </span>
            {badge !== undefined && (
              <span
                className={twMerge(
                  "shrink-0 text-xs text-muted tabular-nums",
                  hiding,
                  animated && hidingMotion,
                )}
              >
                {badge}
              </span>
            )}
          </>
        ),
      },
      props,
      { className: twMerge(item, animated && itemMotion, className) },
    ),
  });

  return (
    <Tooltip content={children} side="right" disabled={!collapsed} animated={animated}>
      {element}
    </Tooltip>
  );
}

export interface SidebarMenuProps extends Omit<ComponentProps<"div">, "title"> {
  title: ReactNode;
  icon?: ReactNode;
  defaultOpen?: boolean;
}

/** An item that opens a few more under it. */
export function SidebarMenu({
  title,
  icon,
  defaultOpen = false,
  className,
  children,
  ...props
}: SidebarMenuProps) {
  const { collapsed, animated, setOpen: setSidebar } = useInner();
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Collapsible.Root
      open={open && !collapsed}
      onOpenChange={(next) => {
        // There is no room for the inner items next to the icons, so the sidebar opens too.
        if (collapsed) setSidebar(true);
        setOpen(collapsed || next);
      }}
      className={twMerge("group/menu grid grid-cols-1", className)}
      {...props}
    >
      <Tooltip content={title} side="right" disabled={!collapsed} animated={animated}>
        <Collapsible.Trigger
          className={twMerge(
            item,
            animated && itemMotion,
            // The page that is open now is inside: while it is not visible, its parent is marked.
            `group/trigger group-has-aria-[current=page]/menu:text-fg
            not-data-panel-open:group-has-aria-[current=page]/menu:bg-soft`,
          )}
        >
          {icon && <span className={iconBox}>{icon}</span>}
          <span className={twMerge("min-w-0 flex-1 truncate", hiding, animated && hidingMotion)}>
            {title}
          </span>
          <svg
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className={twMerge(
              "size-4 shrink-0 group-data-panel-open/trigger:rotate-90",
              hiding,
              animated &&
                `transition-[rotate,opacity] duration-(--jasro-speed) ease-(--jasro-ease)
                motion-reduce:transition-none`,
            )}
          >
            <path
              d="m6 4 4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Collapsible.Trigger>
      </Tooltip>
      <Collapsible.Panel
        keepMounted
        className={twMerge(
          "h-(--collapsible-panel-height) overflow-hidden",
          animated &&
            `transition-[height] duration-(--jasro-speed) ease-(--jasro-ease)
            data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none`,
        )}
      >
        <div className="mt-0.5 ml-4 grid grid-cols-1 gap-0.5 border-l border-line pl-2">
          {children}
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

/** The button that folds and opens the sidebar. Put it into the header of your page. */
export function SidebarTrigger({ onClick, children, ...props }: ButtonProps) {
  const { toggle } = useInner();

  return (
    <Button
      variant="ghost"
      iconOnly
      aria-label="Toggle the menu"
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) toggle();
      }}
      {...props}
    >
      {children ?? (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M3.5 2.5h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1ZM6.5 2.5v11"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </Button>
  );
}
