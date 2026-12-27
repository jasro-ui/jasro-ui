import { Button } from "@jasro/button.tsx";
import {
  Dropdown,
  DropdownCheckboxItem,
  DropdownContent,
  DropdownGroup,
  DropdownLabel,
  DropdownTrigger,
} from "@jasro/dropdown.tsx";

export default function DropdownCheckbox() {
  return (
    <Dropdown>
      <DropdownTrigger render={<Button variant="outline" />}>Columns</DropdownTrigger>
      <DropdownContent>
        <DropdownGroup>
          <DropdownLabel>Show in the table</DropdownLabel>
          <DropdownCheckboxItem defaultChecked>Name</DropdownCheckboxItem>
          <DropdownCheckboxItem defaultChecked>Status</DropdownCheckboxItem>
          <DropdownCheckboxItem>Last visit</DropdownCheckboxItem>
        </DropdownGroup>
      </DropdownContent>
    </Dropdown>
  );
}
