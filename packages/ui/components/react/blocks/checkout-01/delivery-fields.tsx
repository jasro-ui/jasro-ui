import { Field } from "./field";
import { Options } from "./options";
import type { CheckoutOption, CheckoutOrder } from "./order";

export interface DeliveryFieldsProps {
  order: CheckoutOrder;
  options: CheckoutOption[];
  onDelivery: (id: string) => void;
}

/** A way of delivery and the address. An option with the id "pickup" needs no address. */
export function DeliveryFields({ order, options, onDelivery }: DeliveryFieldsProps) {
  return (
    <>
      <Options name="delivery" options={options} value={order.delivery} onChange={onDelivery} />
      {order.delivery !== "pickup" && (
        <div className="grid gap-4 @md:grid-cols-2">
          <Field
            label="City"
            name="city"
            autoComplete="address-level2"
            defaultValue={order.city}
            required
          />
          <Field
            label="Street and house"
            name="address"
            autoComplete="street-address"
            defaultValue={order.address}
            required
          />
        </div>
      )}
    </>
  );
}
