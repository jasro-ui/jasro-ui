"use client";

import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button } from "../button";
import { Input } from "../input";
import { Odometer } from "../odometer";
import { Heading, Text } from "../typography";
import { CatalogGrid, CatalogNothing, type CatalogProps } from "./catalog";

/** The list gets shorter while the buyer is typing. */
export function CatalogSearch({ products, onAdd, className, ...props }: CatalogProps) {
  const [text, setText] = useState("");
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  const found = products.filter(({ title, kind }) =>
    words.every((word) => `${title} ${kind}`.toLowerCase().includes(word)),
  );

  return (
    <section className={twMerge("@container grid w-full max-w-5xl gap-8", className)} {...props}>
      <div className="mx-auto grid w-full max-w-md gap-4 text-center">
        <Heading level={2}>What are you looking for?</Heading>
        <Input
          type="search"
          aria-label="Search"
          placeholder="A mug, a lamp, something for the kitchen"
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="h-11 px-4"
        />
        <Text size="sm" muted role="status">
          Found: <Odometer value={found.length} />
        </Text>
      </div>
      {found.length > 0 ? (
        <CatalogGrid products={found} onAdd={onAdd} />
      ) : (
        <CatalogNothing>
          <Button variant="outline" onClick={() => setText("")}>
            Show everything
          </Button>
        </CatalogNothing>
      )}
    </section>
  );
}
