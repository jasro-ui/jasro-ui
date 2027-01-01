"use client";

import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button } from "../button";
import { Checkbox } from "../checkbox";
import { Label } from "../label";
import { Odometer } from "../odometer";
import { Sheet, SheetClose, SheetContent, SheetFooter, SheetTitle, SheetTrigger } from "../sheet";
import { Slider } from "../slider";
import { Heading } from "../typography";
import { CatalogGrid, CatalogNothing, type CatalogProps } from "./catalog";
import { formatPrice } from "./product-card";

/** Filters by section and price on the left. On a phone they open in a panel. */
export function CatalogFilters({ products, onAdd, className, ...props }: CatalogProps) {
  const highest = Math.max(0, ...products.map(({ price }) => price));
  const [kinds, setKinds] = useState<string[]>([]);
  const [limit, setLimit] = useState(highest);
  const found = products.filter(
    ({ kind, price }) => (kinds.length === 0 || kinds.includes(kind)) && price <= limit,
  );
  const changed = kinds.length + (limit < highest ? 1 : 0);

  function reset() {
    setKinds([]);
    setLimit(highest);
  }

  // The same fields stand on the left of the page and in the panel.
  const fields = (
    <div className="grid content-start gap-8">
      <fieldset>
        <legend className="mb-3 text-sm font-medium">Section</legend>
        <div className="grid gap-3">
          {[...new Set(products.map(({ kind }) => kind))].map((kind) => (
            <Label key={kind} className="flex items-center gap-2.5 font-normal">
              <Checkbox
                checked={kinds.includes(kind)}
                onChange={() =>
                  setKinds((all) =>
                    all.includes(kind) ? all.filter((item) => item !== kind) : [...all, kind],
                  )
                }
              />
              {kind}
              <span className="ml-auto text-muted tabular-nums">
                {products.filter((product) => product.kind === kind).length}
              </span>
            </Label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-1">
        <Slider
          label="Price up to"
          min={0}
          max={highest}
          value={limit}
          onValueChange={(next) => setLimit(next)}
        />
        <Odometer value={formatPrice(limit)} className="text-sm text-muted" />
      </div>
    </div>
  );

  return (
    <section className={twMerge("@container w-full max-w-5xl", className)} {...props}>
      <div className="flex min-h-8 items-center gap-2">
        <Heading level={2} className="mr-auto">
          Shop
        </Heading>
        {changed > 0 && (
          <Button variant="ghost" onClick={reset} className="text-muted hover:text-fg">
            Reset
          </Button>
        )}
        <Sheet>
          <SheetTrigger render={<Button variant="outline" className="@3xl:hidden" />}>
            Filters
            {changed > 0 && <span className="text-muted tabular-nums">{changed}</span>}
          </SheetTrigger>
          <SheetContent className="gap-6">
            <SheetTitle>Filters</SheetTitle>
            {fields}
            <SheetFooter className="grid justify-stretch">
              <SheetClose render={<Button size="xl" />}>
                Show <Odometer value={found.length} />
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
      <div className="mt-6 grid items-start gap-10 @3xl:grid-cols-[12rem_1fr]">
        <div className="hidden @3xl:block">{fields}</div>
        <div>
          <p role="status" className="sr-only">
            Found: {found.length}
          </p>
          {found.length > 0 ? (
            <CatalogGrid products={found} onAdd={onAdd} />
          ) : (
            <CatalogNothing>
              <Button variant="outline" onClick={reset}>
                Reset the filters
              </Button>
            </CatalogNothing>
          )}
        </div>
      </div>
    </section>
  );
}
