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

/** A panel over the page: it takes no place, so a picture or a color goes under it to the very top. */
export function HeaderFloating({
  homeHref = "/",
  loginHref = "/login",
  startHref = "/signup",
  className,
  ...props
}: HeaderProps) {
  return (
    <header
      className={twMerge(
        "pointer-events-none @container sticky top-0 z-40 -mb-17 h-17 w-full px-3 pt-3 text-fg",
        className,
      )}
      {...props}
    >
      <div className="pointer-events-auto mx-auto flex h-14 max-w-4xl items-center gap-2 rounded-(--jasro-radius-xl) border border-line bg-bg/80 pr-3 pl-5 shadow-lg shadow-black/8 backdrop-blur-lg">
        <a
          href={homeHref}
          className="mr-4 rounded-(--jasro-radius-sm) font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          Acme
        </a>
        <nav aria-label="Main" className="hidden @3xl:block">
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
          href={loginHref}
          className={buttonClass({ variant: "ghost", className: "ml-auto hidden @3xl:inline-flex" })}
        >
          Sign in
        </a>
        <a href={startHref} className={buttonClass({ className: "ml-auto @3xl:ml-0" })}>
          Start for free
        </a>
        <HeaderMenu links={links} loginHref={loginHref} startHref={startHref} />
      </div>
    </header>
  );
}
