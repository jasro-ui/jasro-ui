import { Avatar } from "../../avatar";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownTrigger,
} from "../../dropdown";
import { SidebarItem } from "../../sidebar";
import { Icon } from "./icon";

/** The user at the bottom. */
export function UserMenu() {
  return (
    <Dropdown>
      <DropdownTrigger
        render={
          <SidebarItem
            icon={<Avatar name="Aziza Karimova" size="xs" />}
            badge={<Icon path="m5 6 3-3 3 3M5 10l3 3 3-3" />}
          />
        }
      >
        Aziza Karimova
      </DropdownTrigger>
      <DropdownContent side="top">
        <DropdownItem>Account</DropdownItem>
        <DropdownItem>Help</DropdownItem>
        <DropdownSeparator />
        <DropdownItem>Sign out</DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}
