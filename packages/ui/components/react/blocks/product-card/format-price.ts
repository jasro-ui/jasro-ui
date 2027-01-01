const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

/** 24 is "$24.00". Put your own language and currency above. */
export const formatPrice = (price: number) => money.format(price);
