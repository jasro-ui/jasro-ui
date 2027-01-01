import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

/** The name of the product stands next to the picture, so screen readers skip the picture itself. */
export function ProductPicture({ className, ...props }: Omit<ComponentProps<"img">, "alt">) {
  return (
    <div
      className={twMerge(
        "aspect-square w-full overflow-hidden rounded-(--jasro-radius-xl) bg-surface",
        className,
      )}
    >
      <img
        alt=""
        loading="lazy"
        className="size-full object-cover transition-transform duration-(--jasro-speed-slow) ease-(--jasro-ease) group-hover/product:scale-103 motion-reduce:transition-none"
        {...props}
      />
    </div>
  );
}
