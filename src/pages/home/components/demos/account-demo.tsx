import { Button } from "@jasro/button.tsx";
import { Card } from "@jasro/card.tsx";
import { Input } from "@jasro/input.tsx";

import { m } from "@/paraglide/messages.js";

export function AccountDemo() {
  return (
    <Card>
      <h3 className="text-base font-medium">{m.account_title()}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{m.account_text()}</p>
      <form className="mt-5 grid gap-4" onSubmit={(event) => event.preventDefault()}>
        <label className="grid gap-2 text-sm font-medium">
          {m.account_name()}
          <Input autoComplete="off" placeholder={m.account_name_hint()} />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          {m.account_email()}
          <Input type="email" autoComplete="off" placeholder="aziza@example.com" />
        </label>
        <Button type="submit" className="mt-1 w-full">
          {m.account_submit()}
        </Button>
      </form>
    </Card>
  );
}
