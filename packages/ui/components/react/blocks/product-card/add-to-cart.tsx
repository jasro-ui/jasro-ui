"use client";

import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button, type ButtonProps } from "../../button";
import { Text } from "../../typography";

export interface AddToCartProps extends Omit<ButtonProps, "children" | "title" | "onClick"> {
  /** The name of the product, for screen readers: there may be many such buttons on a page. */
  title: string;
  onAdd?: () => void | Promise<void>;
}

/** The button waits for your server, then says for two seconds that the product is added. */
export function AddToCart({ title, onAdd, className, ...props }: AddToCartProps) {
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 2000);
    return () => clearTimeout(timer);
  }, [added]);

  async function add() {
    setError("");
    setLoading(true);
    try {
      await onAdd?.();
      setAdded(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    // Above the link that covers the whole card
    <div className={twMerge("relative z-1 grid gap-1.5", className)}>
      <Button loading={loading} onClick={add} {...props}>
        {added ? "Added" : "Add to cart"}
        <span className="sr-only">: {title}</span>
      </Button>
      <span role="status" className="sr-only">
        {added && `${title} is in the cart`}
      </span>
      <Text role="alert" size="sm" className="text-danger empty:hidden">
        {error}
      </Text>
    </div>
  );
}
