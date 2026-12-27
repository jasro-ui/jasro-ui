import { Button } from "@jasro/button.tsx";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownSubmenu,
  DropdownSubmenuTrigger,
  DropdownTrigger,
} from "@jasro/dropdown.tsx";

export default function DropdownSubmenuExample() {
  return (
    <Dropdown>
      <DropdownTrigger render={<Button variant="outline" />}>File</DropdownTrigger>
      <DropdownContent>
        <DropdownItem>Open</DropdownItem>
        <DropdownSubmenu>
          <DropdownSubmenuTrigger>Export</DropdownSubmenuTrigger>
          <DropdownContent>
            <DropdownItem>PDF</DropdownItem>
            <DropdownItem>PNG</DropdownItem>
            <DropdownItem disabled>SVG</DropdownItem>
          </DropdownContent>
        </DropdownSubmenu>
      </DropdownContent>
    </Dropdown>
  );
}
