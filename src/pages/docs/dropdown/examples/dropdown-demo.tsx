import { Button } from "@jasro/button.tsx";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownTrigger,
} from "@jasro/dropdown.tsx";
import { ChevronDownIcon, CopyIcon, PencilIcon, TrashIcon } from "lucide-react";

export default function DropdownDemo() {
  return (
    <Dropdown>
      <DropdownTrigger render={<Button variant="outline" />}>
        Actions
        <ChevronDownIcon />
      </DropdownTrigger>
      <DropdownContent>
        <DropdownItem>
          <PencilIcon />
          Rename
        </DropdownItem>
        <DropdownItem>
          <CopyIcon />
          Duplicate
        </DropdownItem>
        <DropdownSeparator />
        <DropdownItem variant="danger">
          <TrashIcon />
          Delete
        </DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}
