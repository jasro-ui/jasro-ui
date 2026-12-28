import { Command, CommandItem } from "@jasro/command.tsx";

const links = [
  { title: "React", href: "https://react.dev" },
  { title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { title: "Base UI", href: "https://base-ui.com" },
];

export default function CommandLinks() {
  return (
    <Command placeholder="Search the docs" empty="No such site" className="max-w-sm">
      {links.map(({ title, href }) => (
        <CommandItem
          key={href}
          value={title}
          render={<a href={href} target="_blank" rel="noreferrer" />}
        >
          {title}
        </CommandItem>
      ))}
    </Command>
  );
}
