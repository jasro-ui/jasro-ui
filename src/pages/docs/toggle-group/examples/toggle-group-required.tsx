import { Toggle, ToggleGroup } from "@jasro/toggle-group.tsx";
import { useState } from "react";

export default function ToggleGroupRequired() {
  const [period, setPeriod] = useState(["week"]);

  return (
    <ToggleGroup
      aria-label="Period"
      value={period}
      onValueChange={(next) => next.length > 0 && setPeriod(next)}
    >
      <Toggle value="day">Day</Toggle>
      <Toggle value="week">Week</Toggle>
      <Toggle value="month">Month</Toggle>
    </ToggleGroup>
  );
}
