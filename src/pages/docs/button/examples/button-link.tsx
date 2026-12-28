import { buttonClass } from "@jasro/button.tsx";

export default function ButtonLink() {
  return (
    <a href="#link" className={buttonClass({ variant: "outline" })}>
      Open the page
    </a>
  );
}
