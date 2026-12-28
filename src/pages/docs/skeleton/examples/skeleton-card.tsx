import { Button } from "@jasro/button.tsx";
import { Card } from "@jasro/card.tsx";
import { Skeleton } from "@jasro/skeleton.tsx";
import { Text } from "@jasro/typography.tsx";
import { useState } from "react";

export default function SkeletonCard() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="grid w-full max-w-xs gap-4">
      <Card aria-busy={loading}>
        {loading ? (
          <>
            <Skeleton className="my-1 w-1/2" />
            <Skeleton className="mt-2 mb-1" />
          </>
        ) : (
          <>
            <Text size="sm" className="font-medium">
              Order 1024
            </Text>
            <Text size="sm" muted>
              The courier will come at 18:30.
            </Text>
          </>
        )}
      </Card>
      <Button variant="outline" onClick={() => setLoading(!loading)}>
        {loading ? "Show the content" : "Load again"}
      </Button>
    </div>
  );
}
