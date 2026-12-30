import { twMerge } from "tailwind-merge";
import { Tab, Tabs, TabsList, TabsPanel } from "../tabs";
import { Heading } from "../typography";
import { CatalogGrid, type CatalogProps } from "./catalog";

const ALL = "All";

/** Sections of a small shop as tabs. */
export function CatalogTabs({ products, onAdd, className, ...props }: CatalogProps) {
  const kinds = [ALL, ...new Set(products.map(({ kind }) => kind))];

  return (
    <section className={twMerge("@container grid w-full max-w-5xl gap-6", className)} {...props}>
      <Heading level={2} className="text-center">
        Choose something for home
      </Heading>
      <Tabs defaultValue={ALL} className="min-w-0 gap-8">
        <TabsList aria-label="Sections" className="mx-auto">
          {kinds.map((kind) => (
            <Tab key={kind} value={kind}>
              {kind}
            </Tab>
          ))}
        </TabsList>
        {kinds.map((kind) => (
          <TabsPanel key={kind} value={kind}>
            <CatalogGrid
              products={products.filter((product) => kind === ALL || product.kind === kind)}
              onAdd={onAdd}
            />
          </TabsPanel>
        ))}
      </Tabs>
    </section>
  );
}
