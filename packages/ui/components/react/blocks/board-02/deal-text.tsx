import { Avatar } from "../../avatar";
import { Badge } from "../../badge";
import { type Board02Deal, money } from "./deals";

export function DealText({ deal }: { deal: Board02Deal }) {
  const { company, person, sum, next, isLate } = deal;

  return (
    <div className="grid gap-3 text-sm">
      <div className="pr-8">
        <p className="truncate font-medium">{company}</p>
        <p className="text-muted tabular-nums">{money.format(sum)}</p>
      </div>
      <div className="flex min-h-6 items-center justify-between gap-2">
        {next ? (
          <Badge variant={isLate ? "danger" : "outline"}>{next}</Badge>
        ) : (
          <Badge variant="soft">Done</Badge>
        )}
        <Avatar name={person} size="xs" />
      </div>
    </div>
  );
}
