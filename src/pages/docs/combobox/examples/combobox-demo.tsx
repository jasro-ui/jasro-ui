import { Combobox, ComboboxItem } from "@jasro/combobox.tsx";

const countries = ["Austria", "Brazil", "Canada", "Georgia", "Japan", "Turkey", "Uzbekistan"];

export default function ComboboxDemo() {
  return (
    <Combobox aria-label="Country" placeholder="Find a country" className="max-w-60">
      {countries.map((country) => (
        <ComboboxItem key={country} value={country}>
          {country}
        </ComboboxItem>
      ))}
    </Combobox>
  );
}
