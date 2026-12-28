import { Slider } from "@jasro/slider.tsx";
import { useState } from "react";

export default function SliderRange() {
  const [price, setPrice] = useState<readonly number[]>([20, 80]);

  return (
    <Slider
      label="Price"
      value={price}
      onValueChange={setPrice}
      max={200}
      step={5}
      showValue
      format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
      className="max-w-sm"
    />
  );
}
