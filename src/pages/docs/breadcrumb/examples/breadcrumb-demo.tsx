import { Breadcrumb, BreadcrumbItem } from "@jasro/breadcrumb.tsx";

export default function BreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbItem>
        <a href="#shop">Shop</a>
      </BreadcrumbItem>
      <BreadcrumbItem>
        <a href="#shoes">Shoes</a>
      </BreadcrumbItem>
      <BreadcrumbItem current>Running</BreadcrumbItem>
    </Breadcrumb>
  );
}
