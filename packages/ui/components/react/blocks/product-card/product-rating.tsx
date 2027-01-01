import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Rating } from "../../rating";

export interface ProductRatingProps extends Omit<ComponentProps<"div">, "children"> {
  rating?: number;
  reviews?: number;
}

/** Stars and the number of reviews. Nothing for a new product that nobody has marked yet. */
export function ProductRating({ rating, reviews, className, ...props }: ProductRatingProps) {
  if (!rating) return null;

  return (
    <div className={twMerge("flex items-center gap-1.5 text-xs text-muted", className)} {...props}>
      <Rating readOnly size="sm" value={rating} />
      {reviews !== undefined && (
        <span className="tabular-nums">
          {reviews}
          <span className="sr-only"> reviews</span>
        </span>
      )}
    </div>
  );
}
