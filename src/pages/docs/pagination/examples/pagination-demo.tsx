import { Pagination } from "@jasro/pagination.tsx";
import { useState } from "react";

export default function PaginationDemo() {
  const [page, setPage] = useState(1);

  return <Pagination page={page} count={12} onPageChange={setPage} />;
}
