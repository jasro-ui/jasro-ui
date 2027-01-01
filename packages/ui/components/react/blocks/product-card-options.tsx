"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Card } from "../card";
import { Odometer } from "../odometer";
import { Heading, Text } from "../typography";
import { AddToCart, ProductPicture } from "./product-card";
import { Radio } from "../radio";
import { Toggle, ToggleGroup } from "../toggle-group";

export interface ProductCardOptionsProps extends Omit<
  ComponentProps<"article">,
  "children" | "title"
> {
  title: string;
  text: string;
  /** The picture changes together with the color. */
  colors: { title: string; color: string; image: string }[];
  /** Each size may have a price of its own. */
  sizes: { title: string; price: string; soldOut?: boolean }[];
  /** Throw an Error to show its text under the button. */
  onAdd?: (choice: { color: string; size: string }) => void | Promise<void>;
}

/** The buyer chooses a color and a size right in the card. */
export function ProductCardOptions({
  title,
  text,
  colors,
  sizes,
  onAdd,
  className,
  ...props
}: ProductCardOptionsProps) {
  const id = useId();
  const [color, setColor] = useState(colors[0]!);
  const [size, setSize] = useState(sizes.find(({ soldOut }) => !soldOut) ?? sizes[0]!);

  return (
    <article className={twMerge("w-full max-w-sm", className)} {...props}>
      <Card className="grid gap-5 p-3 pb-5">
        <ProductPicture src={color.image} className="rounded-(--jasro-radius)" />
        <div className="grid gap-5 px-2">
          <div className="grid gap-1">
            <div className="flex items-baseline justify-between gap-4">
              <Heading level={3} size={4}>
                {title}
              </Heading>
              <Odometer value={size.price} className="font-semibold" />
            </div>
            <Text size="sm" muted>
              {text}
            </Text>
          </div>
          <fieldset className="grid gap-2">
            <legend className="mb-2 text-sm font-medium">
              Color: <span className="font-normal text-muted">{color.title}</span>
            </legend>
            <div className="flex flex-wrap gap-3">
              {colors.map((item) => (
                <Radio
                  key={item.title}
                  name={`${id}-color`}
                  aria-label={item.title}
                  checked={item === color}
                  onChange={() => setColor(item)}
                  style={{ backgroundColor: item.color }}
                  className="size-7 ring-offset-2 ring-offset-surface before:hidden checked:ring-2 checked:ring-primary focus-visible:outline-offset-5 pointer-coarse:size-9"
                />
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 text-sm font-medium">Size</legend>
            <ToggleGroup
              aria-label="Size"
              value={[size.title]}
              onValueChange={([title]) => setSize(sizes.find((item) => item.title === title) ?? size)}
              className="flex-wrap"
            >
              {sizes.map((item) => (
                <Toggle
                  key={item.title}
                  value={item.title}
                  disabled={item.soldOut}
                  className="px-3 data-disabled:line-through"
                >
                  {item.title}
                </Toggle>
              ))}
            </ToggleGroup>
          </fieldset>
          <AddToCart
            size="xl"
            title={title}
            disabled={size.soldOut}
            onAdd={() => onAdd?.({ color: color.title, size: size.title })}
          />
        </div>
      </Card>
    </article>
  );
}
