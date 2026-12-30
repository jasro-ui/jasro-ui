import type { ComponentProps, ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import { Heading, type HeadingProps, Text } from "./typography";

export interface EmptyProps extends Omit<ComponentProps<"div">, "title"> {
  /** An svg. It gets its size and a soft square by itself. */
  icon?: ReactNode;
  title: ReactNode;
  text?: ReactNode;
  /** The level of the title on the page. */
  level?: HeadingProps["level"];
  /** What a person can do: buttons or links. */
  children?: ReactNode;
}

/** What to show when there is nothing yet: why it is empty and what to do. */
export function Empty({
  icon,
  title,
  text,
  level = 3,
  className,
  children,
  ...props
}: EmptyProps) {
  return (
    <div
      className={twMerge(
        "grid w-full justify-items-center gap-1 rounded-(--jasro-radius-xl) px-6 py-10 text-center text-fg",
        className,
      )}
      {...props}
    >
      {icon && (
        <div
          aria-hidden="true"
          className="mb-3 grid size-11 place-items-center rounded-(--jasro-radius-lg) bg-soft [:where(&_svg)]:size-5"
        >
          {icon}
        </div>
      )}
      <Heading level={level} size={4}>
        {title}
      </Heading>
      {text && (
        <Text size="sm" muted className="max-w-sm text-balance">
          {text}
        </Text>
      )}
      {children && <div className="mt-4 flex flex-wrap justify-center gap-2">{children}</div>}
    </div>
  );
}
