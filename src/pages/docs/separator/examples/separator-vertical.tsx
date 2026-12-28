import { Separator } from "@jasro/separator.tsx";

export default function SeparatorVertical() {
  return (
    <div className="flex gap-4 text-sm">
      <span>Blog</span>
      <Separator orientation="vertical" />
      <span>Docs</span>
      <Separator orientation="vertical" />
      <span>Support</span>
    </div>
  );
}
