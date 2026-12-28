import { Combobox, ComboboxItem } from "@jasro/combobox.tsx";

export default function ComboboxDisabled() {
  return (
    <div className="grid w-full max-w-60 gap-3">
      <Combobox aria-label="Plan" placeholder="One item is off">
        <ComboboxItem value="free">Free</ComboboxItem>
        <ComboboxItem value="team">Team</ComboboxItem>
        <ComboboxItem value="company" disabled>
          Company
        </ComboboxItem>
      </Combobox>
      <Combobox aria-label="Region" defaultValue="eu" disabled>
        <ComboboxItem value="eu">Europe</ComboboxItem>
      </Combobox>
    </div>
  );
}
