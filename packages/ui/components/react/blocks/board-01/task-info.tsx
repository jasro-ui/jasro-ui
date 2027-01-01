import { Avatar } from "../../avatar";
import { Badge } from "../../badge";
import { Progress } from "../../progress";
import type { Task } from "./tasks";

export function TaskText({ task }: { task: Task }) {
  return (
    <>
      <p className="min-h-6 pt-0.5 pr-8 text-sm font-medium wrap-anywhere">{task.title}</p>
      <TaskInfo task={task} />
    </>
  );
}

/** The steps, the labels and the person: on the card and in the window. */
export function TaskInfo({ task: { steps = [], label, isUrgent, due, person } }: { task: Task }) {
  const done = steps.filter(({ isDone }) => isDone).length;

  return (
    <>
      {steps.length > 0 && (
        <div className="flex items-center gap-3 text-xs text-muted tabular-nums">
          <Progress aria-label="Steps" value={(done / steps.length) * 100} />
          {done}/{steps.length}
        </div>
      )}
      {(label || person) && (
        <div className="flex items-center gap-2">
          {label && <Badge variant="outline">{label}</Badge>}
          {isUrgent && <Badge variant="danger">Urgent</Badge>}
          {due && <span className="text-xs text-muted">{due}</span>}
          {person && <Avatar name={person} size="xs" className="ml-auto" />}
        </div>
      )}
    </>
  );
}
