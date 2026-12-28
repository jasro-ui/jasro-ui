import { Accordion, AccordionItem } from "@jasro/accordion.tsx";

export default function AccordionStill() {
  return (
    <Accordion animated={false} defaultValue={["delivery"]} className="max-w-md">
      <AccordionItem value="delivery" title="How long does delivery take?">
        One or two days in Tashkent, up to five days in other cities.
      </AccordionItem>
      <AccordionItem value="return" title="Can I return an item?">
        Yes, within 14 days. Keep the receipt and the box.
      </AccordionItem>
      <AccordionItem value="payment" title="How can I pay?">
        By card on the site or in cash to the courier.
      </AccordionItem>
    </Accordion>
  );
}
