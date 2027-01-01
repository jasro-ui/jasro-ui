import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownRadioGroup,
  DropdownRadioItem,
  DropdownSeparator,
  DropdownTrigger,
} from "../../dropdown";
import { SidebarItem } from "../../sidebar";
import { Icon } from "./icon";
import { shops } from "./pages";

/** The choice of the shop at the top. */
export function ShopMenu({ shop, onChange }: { shop: string; onChange: (shop: string) => void }) {
  return (
    <Dropdown>
      <DropdownTrigger
        render={
          <SidebarItem
            icon={<Icon path="M8 1.75 14.25 8 8 14.25 1.75 8Z" />}
            badge={<Icon path="m5 6 3-3 3 3M5 10l3 3 3-3" />}
          />
        }
      >
        {shop}
      </DropdownTrigger>
      <DropdownContent>
        <DropdownRadioGroup value={shop} onValueChange={onChange}>
          {shops.map((name) => (
            <DropdownRadioItem key={name} value={name}>
              {name}
            </DropdownRadioItem>
          ))}
        </DropdownRadioGroup>
        <DropdownSeparator />
        <DropdownItem>New shop</DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}
