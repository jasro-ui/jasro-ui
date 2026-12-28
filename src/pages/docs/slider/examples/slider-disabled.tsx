import { Slider } from "@jasro/slider.tsx";

export default function SliderDisabled() {
  return <Slider label="Brightness" defaultValue={70} disabled className="max-w-sm" />;
}
