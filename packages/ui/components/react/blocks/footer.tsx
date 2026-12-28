import SiGithub from "@icons-pack/react-simple-icons/icons/SiGithub";
import SiTelegram from "@icons-pack/react-simple-icons/icons/SiTelegram";
import SiYoutube from "@icons-pack/react-simple-icons/icons/SiYoutube";
import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Text } from "../typography";

// An example: put your own pages here.
const columns = [
  {
    title: "Product",
    links: [
      { title: "Features", href: "#features" },
      { title: "Prices", href: "#prices" },
      { title: "What is new", href: "#news" },
    ],
  },
  {
    title: "Company",
    links: [
      { title: "About us", href: "#about" },
      { title: "Blog", href: "#blog" },
      { title: "Jobs", href: "#jobs" },
    ],
  },
  {
    title: "Help",
    links: [
      { title: "Questions", href: "#questions" },
      { title: "Contacts", href: "#contacts" },
      { title: "Status", href: "#status" },
    ],
  },
];

// Put the addresses of your own pages here.
const social = [
  { title: "GitHub", href: "#github", Icon: SiGithub },
  { title: "Telegram", href: "#telegram", Icon: SiTelegram },
  { title: "YouTube", href: "#youtube", Icon: SiYoutube },
];

/** The name on the left, links in columns on the right. */
export function Footer({ className, ...props }: Omit<ComponentProps<"footer">, "children">) {
  return (
    <footer
      className={twMerge("@container w-full border-t border-line bg-bg px-4 text-fg", className)}
      {...props}
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-8 py-12 @xl:grid-cols-3 @3xl:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="col-span-full grid content-start gap-2 @3xl:col-span-1">
            <p className="font-semibold">Acme</p>
            <Text size="sm" muted className="max-w-xs">
              Orders, customers and reports in one place.
            </Text>
          </div>
          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title} className="grid content-start gap-3 text-sm">
              <p className="font-medium">{title}</p>
              <ul className="grid gap-2">
                {links.map((link) => (
                  <li key={link.title}>
                    <a
                      href={link.href}
                      className="rounded-(--jasro-radius-sm) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary text-muted transition-colors duration-(--jasro-speed-fast) hover:text-fg"
                    >
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-line py-4">
          <Text size="sm" muted>
            © Acme
          </Text>
          <ul className="-mx-2 flex">
            {social.map(({ title, href, Icon }) => (
              <li key={title}>
                <a
                  href={href}
                  aria-label={title}
                  className="grid size-9 place-items-center rounded-(--jasro-radius) text-muted transition-colors duration-(--jasro-speed-fast) hover:text-fg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
                >
                  <Icon aria-hidden="true" className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
