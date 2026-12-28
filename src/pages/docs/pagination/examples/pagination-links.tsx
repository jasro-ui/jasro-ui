import { Pagination } from "@jasro/pagination.tsx";

export default function PaginationLinks() {
  return <Pagination page={2} count={5} getHref={(page) => `#page-${page}`} />;
}
