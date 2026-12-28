import { ScrollArea } from "@jasro/scroll-area.tsx";

const days = Array.from({ length: 14 }, (_, index) => index + 1);

export default function ScrollAreaHorizontal() {
  return (
    <ScrollArea
      orientation="horizontal"
      alwaysVisible
      aria-label="Days"
      className="w-full max-w-sm rounded-lg border"
    >
      <div className="flex w-max gap-3 p-4">
        {days.map((day) => (
          <div key={day} className="grid size-20 place-items-center rounded-lg bg-soft font-medium">
            {day}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
