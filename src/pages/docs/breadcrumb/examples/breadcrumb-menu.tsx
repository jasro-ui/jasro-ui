import { Breadcrumb, BreadcrumbItem } from "@jasro/breadcrumb.tsx";
import { Button } from "@jasro/button.tsx";
import { Dropdown, DropdownContent, DropdownLink, DropdownTrigger } from "@jasro/dropdown.tsx";
import { EllipsisIcon } from "lucide-react";

export default function BreadcrumbMenu() {
  return (
    <Breadcrumb>
      <BreadcrumbItem>
        <a href="#projects">Projects</a>
      </BreadcrumbItem>
      <BreadcrumbItem>
        <Dropdown>
          <DropdownTrigger
            aria-label="Hidden folders"
            render={<Button variant="ghost" size="xs" iconOnly />}
          >
            <EllipsisIcon />
          </DropdownTrigger>
          <DropdownContent>
            <DropdownLink href="#design">Design</DropdownLink>
            <DropdownLink href="#icons">Icons</DropdownLink>
          </DropdownContent>
        </Dropdown>
      </BreadcrumbItem>
      <BreadcrumbItem current>Arrows</BreadcrumbItem>
    </Breadcrumb>
  );
}
