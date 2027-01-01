import { Button } from "../button";
import { Odometer } from "../odometer";
import { Sheet, SheetContent, SheetFooter, SheetTitle, SheetTrigger } from "../sheet";
import { CartList, type CartProps, CartTotal } from "./cart";

export interface CartSheetProps extends Pick<
  CartProps,
  "items" | "onCountChange" | "onRemove" | "checkoutHref"
> {
  className?: string;
}

/** A button for the header of a shop: it opens the cart at the edge of the screen. */
export function CartSheet({
  items,
  onCountChange,
  onRemove,
  checkoutHref = "/checkout",
  className,
}: CartSheetProps) {
  const count = items.reduce((sum, item) => sum + item.count, 0);

  return (
    <Sheet>
      <SheetTrigger
        aria-label={`Cart, things in it: ${count}`}
        render={<Button variant="outline" className={className} />}
      >
        Cart
        <Odometer value={count} className="text-muted" />
      </SheetTrigger>
      <SheetContent className="gap-4">
        <SheetTitle>Cart</SheetTitle>
        <CartList items={items} onCountChange={onCountChange} onRemove={onRemove} />
        <SheetFooter className="grid justify-stretch">
          <CartTotal items={items} checkoutHref={checkoutHref} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
