import { Icon } from "./icon";

// An example: write what your own product gives to a company.
const benefits = [
  {
    title: "Everyone in one place",
    text: "Invite the whole team by a link.",
    icon: "M6 7.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z M1.75 13c.3-2.1 2-3.25 4.25-3.25S9.95 10.9 10.25 13 M10.5 3.2a2.25 2.25 0 0 1 0 4.1 M12 10c1.3.5 2.1 1.5 2.25 3",
  },
  {
    title: "Access under control",
    text: "Decide who sees what.",
    icon: "M4 7h8a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z M5 7V5a3 3 0 0 1 6 0v2",
  },
  {
    title: "One bill",
    text: "Pay once a month for everybody.",
    icon: "M3.5 2h9v12l-2.25-1.5L8 14l-2.25-1.5L3.5 14Z M6 5.5h4 M6 8.5h4",
  },
];

/** The color of the text comes from outside: white on the picture, usual under the form. */
export function Benefits() {
  return (
    <ul className="grid gap-5">
      {benefits.map(({ title, text, icon }) => (
        <li key={title} className="flex items-center gap-3 text-sm">
          <span className="grid size-9 shrink-0 place-items-center rounded-(--jasro-radius) border border-current/15 bg-current/8">
            <Icon path={icon} className="size-4" />
          </span>
          <div className="min-w-0">
            <p className="font-medium">{title}</p>
            <p className="opacity-75">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
