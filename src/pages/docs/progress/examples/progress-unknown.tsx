import { Progress } from "@jasro/progress.tsx";

export default function ProgressUnknown() {
  return <Progress label="Connecting" value={null} className="max-w-sm" />;
}
