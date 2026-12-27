import { Button } from "@jasro/button.tsx";
import {
  Dropdown,
  DropdownContent,
  DropdownRadioGroup,
  DropdownRadioItem,
  DropdownTrigger,
} from "@jasro/dropdown.tsx";
import { useState } from "react";

export default function DropdownRadio() {
  const [order, setOrder] = useState("newest");

  return (
    <Dropdown>
      <DropdownTrigger render={<Button variant="outline" />}>Sort: {order}</DropdownTrigger>
      <DropdownContent>
        <DropdownRadioGroup value={order} onValueChange={setOrder}>
          <DropdownRadioItem value="newest">Newest</DropdownRadioItem>
          <DropdownRadioItem value="oldest">Oldest</DropdownRadioItem>
          <DropdownRadioItem value="popular">Popular</DropdownRadioItem>
        </DropdownRadioGroup>
      </DropdownContent>
    </Dropdown>
  );
}
