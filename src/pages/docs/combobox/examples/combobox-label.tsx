import { Combobox, ComboboxItem } from "@jasro/combobox.tsx";
import { Label } from "@jasro/label.tsx";
import { Text } from "@jasro/typography.tsx";
import { useState } from "react";

export default function ComboboxLabel() {
  const [city, setCity] = useState<string | null>("tas");

  return (
    <div className="grid w-full max-w-60 gap-2">
      <Label htmlFor="combobox-city">City</Label>
      <Combobox id="combobox-city" value={city} onValueChange={setCity} placeholder="Find a city">
        <ComboboxItem value="bhk">Bukhara</ComboboxItem>
        <ComboboxItem value="skd">Samarkand</ComboboxItem>
        <ComboboxItem value="tas">Tashkent</ComboboxItem>
      </Combobox>
      <Text size="sm" muted>
        Value: {city ?? "nothing"}
      </Text>
    </div>
  );
}
