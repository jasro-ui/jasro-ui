import { Button } from "../../button";
import { Card } from "../../card";
import { Progress } from "../../progress";
import { Text } from "../../typography";

export function StorageCard() {
  return (
    <Card className="grid gap-3 rounded-(--jasro-radius-lg) bg-transparent p-3">
      <Progress value={80} label="Storage" showValue />
      <Text size="sm" muted className="whitespace-nowrap">
        8 of 10 GB are used
      </Text>
      <Button size="sm" variant="soft">
        Get more
      </Button>
    </Card>
  );
}
