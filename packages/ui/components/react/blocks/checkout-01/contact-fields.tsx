import { Field } from "./field";
import type { CheckoutOrder } from "./order";

export function ContactFields({ order = {} }: { order?: CheckoutOrder }) {
  return (
    <div className="grid gap-4 @md:grid-cols-2">
      <Field label="Name" name="name" autoComplete="name" defaultValue={order.name} required />
      <Field
        label="Phone"
        name="phone"
        type="tel"
        autoComplete="tel"
        defaultValue={order.phone}
        required
      />
      <div className="@md:col-span-2">
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={order.email}
          required
        />
      </div>
    </div>
  );
}
