import { Skeleton } from "@jasro/skeleton.tsx";

export default function SkeletonStill() {
  return (
    <div className="flex w-full max-w-xs items-center gap-3">
      <Skeleton animated={false} className="size-11 shrink-0 rounded-full" />
      <div className="grid flex-1 gap-2">
        <Skeleton animated={false} />
        <Skeleton animated={false} className="w-2/3" />
      </div>
    </div>
  );
}
