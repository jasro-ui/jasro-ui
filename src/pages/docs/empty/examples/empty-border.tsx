import { Button } from "@jasro/button.tsx";
import { Empty } from "@jasro/empty.tsx";
import { SearchIcon } from "lucide-react";

export default function EmptyBorder() {
  return (
    <Empty
      icon={<SearchIcon />}
      title="Nothing found"
      text="Check the word or take off a filter."
      className="max-w-md border border-dashed border-field"
    >
      <Button variant="outline" size="sm">
        Clear the filters
      </Button>
    </Empty>
  );
}
