import SiGithub from "@icons-pack/react-simple-icons/icons/SiGithub";
import SiTelegram from "@icons-pack/react-simple-icons/icons/SiTelegram";
import SiYoutube from "@icons-pack/react-simple-icons/icons/SiYoutube";
import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

// Put the addresses of your own pages here.
const social = [
  { title: "GitHub", href: "#github", Icon: SiGithub },
  { title: "Telegram", href: "#telegram", Icon: SiTelegram },
  { title: "YouTube", href: "#youtube", Icon: SiYoutube },
];

// An example: put your own pages here.
const links = [
  { title: "Features", href: "#features" },
  { title: "Prices", href: "#prices" },
  { title: "Blog", href: "#blog" },
  { title: "Contacts", href: "#contacts" },
  { title: "Privacy", href: "#privacy" },
];

export interface FooterLargeProps extends Omit<ComponentProps<"footer">, "children"> {
  /** Short names look best: up to eight letters. */
  name?: string;
}

/** The name of the product across the whole width. */
export function FooterLarge({ name = "Acme", className, ...props }: FooterLargeProps) {
  return (
    <footer
      className={twMerge(
        "@container w-full overflow-hidden border-t border-line bg-bg px-4 text-fg",
        className,
      )}
      {...props}
    >
      <div className="mx-auto max-w-6xl pt-10">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 text-sm">
          <nav aria-label="Pages">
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
        {/* The letters fill the width, whatever the name: one letter is about 0.6 of its size. */}
        <p
          style={{ fontSize: `min(${Math.floor(150 / name.length)}cqw, 20rem)` }}
          className="mt-6 -mb-[0.06em] text-center leading-none font-semibold tracking-tighter whitespace-nowrap select-none"
        >
          {name}
        </p>
      </div>
    </footer>
  );
}
