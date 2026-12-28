import { Button } from "@jasro/button.tsx";
import { Progress } from "@jasro/progress.tsx";
import { useState } from "react";

export default function ProgressStill() {
  const [value, setValue] = useState(40);

  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-5">
      <Progress animated={false} label="Uploading photos" value={value} showValue />
      <Button variant="outline" size="sm" onClick={() => setValue(value === 100 ? 0 : value + 20)}>
        {value === 100 ? "Start again" : "Next step"}
      </Button>
    </div>
  );
}
