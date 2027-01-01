import { Avatar } from "../../avatar";
import { Button } from "../../button";
import { Input } from "../../input";
import { Text } from "../../typography";
import type { comments } from "./data";
import { Icon } from "./icon";

export interface CommentsProps {
  items: typeof comments;
  onAdd: (text: string) => void;
}

export function Comments({ items, onAdd }: CommentsProps) {
  return (
    <>
      <ul className="grid gap-4">
        {items.map(({ id, name, time, text }) => (
          <li key={id} className="flex gap-2.5">
            <Avatar name={name} size="sm" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="flex items-baseline justify-between gap-2 text-sm">
                <span className="truncate font-medium">{name}</span>
                <span className="shrink-0 text-xs text-muted">{time}</span>
              </p>
              <Text size="sm" className="wrap-anywhere">
                {text}
              </Text>
            </div>
          </li>
        ))}
      </ul>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const text = String(new FormData(event.currentTarget).get("text")).trim();
          if (!text) return;
          onAdd(text);
          event.currentTarget.reset();
        }}
        className="mt-auto flex gap-2"
      >
        <Input name="text" aria-label="Your comment" placeholder="Your comment" required />
        <Button type="submit" iconOnly aria-label="Send">
          <Icon path="M3 8h10 M9 4l4 4-4 4" />
        </Button>
      </form>
    </>
  );
}
