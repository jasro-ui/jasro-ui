import { twMerge } from "tailwind-merge";
import { buttonClass } from "../button";
import { HeaderMenu, type HeaderProps } from "./header";
import { TextLink } from "../typography";

// An example: put your own pages here.
const links = [
  { title: "Features", href: "#features" },
  { title: "Prices", href: "#prices" },
  { title: "Contacts", href: "#contacts" },
];

/** The name stands in the middle, links on the left and buttons on the right. */
export function HeaderCenter({
  homeHref = "/",
  loginHref = "/login",
  startHref = "/signup",
  className,
  ...props
}: HeaderProps) {
  return (
    <header
      className={twMerge(
        "@container sticky top-0 z-40 w-full border-b border-line bg-bg px-4 text-fg",
        className,
      )}
      {...props}
    >
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto] items-center gap-2 @3xl:grid-cols-[1fr_auto_1fr]">
        <nav aria-label="Main" className="-ml-3 hidden @3xl:block">
          <ul className="flex gap-1">
            {links.map(({ title, href }) => (
              <li key={title}>
                <TextLink
                  href={href}
                  variant="muted" className="flex h-8 items-center rounded-(--jasro-radius) px-3 text-sm"
                >
                  {title}
                </TextLink>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={homeHref}
          className="justify-self-start rounded-(--jasro-radius-sm) font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          Acme
        </a>
        <div className="flex justify-end gap-2">
          <a
            href={loginHref}
            className={buttonClass({ variant: "ghost", className: "hidden @3xl:inline-flex" })}
          >
            Sign in
          </a>
          <a href={startHref} className={buttonClass()}>
            Start for free
          </a>
          <HeaderMenu links={links} loginHref={loginHref} startHref={startHref} />
        </div>
      </div>
    </header>
  );
}
