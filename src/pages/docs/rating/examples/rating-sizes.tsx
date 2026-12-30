import { Rating } from "@jasro/rating.tsx";

export default function RatingSizes() {
  return (
    <div className="grid justify-items-center gap-4">
      <Rating size="sm" aria-label="Small" defaultValue={3} />
      <Rating size="md" aria-label="Medium" defaultValue={3} />
      <Rating size="lg" aria-label="Large" defaultValue={3} />
    </div>
  );
}
