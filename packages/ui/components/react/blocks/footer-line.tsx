import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

// An example: put your own pages here.
const links = [
  { title: "Terms", href: "#terms" },
  { title: "Privacy", href: "#privacy" },
  { title: "Contacts", href: "#contacts" },
];

/** One line, for a small site or an app. */
export function FooterLine({ className, ...props }: Omit<ComponentProps<"footer">, "children">) {
  return (
    <footer
      className={twMerge("w-full border-t border-line bg-bg px-4 text-sm text-fg", className)}
      {...props}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 py-6">
        <p className="text-muted">© Acme</p>
        <nav aria-label="Documents">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map(({ title, href }) => (
              <li key={title}>
                <a
                  href={href}
                  className="rounded-(--jasro-radius-sm) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary text-muted transition-colors duration-(--jasro-speed-fast) hover:text-fg"
                >
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
