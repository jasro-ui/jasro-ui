import { AccountDemo } from "@/pages/home/components/demos/account-demo.tsx";
import { BookingDemo } from "@/pages/home/components/demos/booking-demo.tsx";
import { OrderDemo } from "@/pages/home/components/demos/order-demo.tsx";
import { PromoDemo } from "@/pages/home/components/demos/promo-demo.tsx";
import { RatingDemo } from "@/pages/home/components/demos/rating-demo.tsx";
import { TeamDemo } from "@/pages/home/components/demos/team-demo.tsx";

/** Живые примеры: каждый собран только из компонентов библиотеки. */
export function Showcase() {
  return (
    <section className="grid items-start gap-6 px-4 sm:px-6 md:grid-cols-2 xl:grid-cols-4">
      <AccountDemo />
      <div className="grid gap-6">
        <BookingDemo />
        <RatingDemo />
      </div>
      <div className="grid gap-6">
        <OrderDemo />
        <PromoDemo />
      </div>
      <TeamDemo />
    </section>
  );
}
