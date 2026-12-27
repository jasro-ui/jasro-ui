import { Button } from "@jasro/button.tsx";
import { Card } from "@jasro/card.tsx";
import { Input } from "@jasro/input.tsx";
import { type FormEvent, useState } from "react";

import { m } from "@/paraglide/messages.js";

const CODE = "JASRO";

export function PromoDemo() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "wrong">("idle");

  function submit(event: FormEvent) {
    event.preventDefault();
    setStatus(code.trim().toUpperCase() === CODE ? "ok" : "wrong");
  }

  const messages = {
    idle: m.promo_hint({ code: CODE }),
    ok: m.promo_ok(),
    wrong: m.promo_wrong({ code: CODE }),
  };

  return (
    <Card>
      <h3 id="promo-title" className="text-base font-medium">
        {m.promo_title()}
      </h3>
      <form className="mt-4 flex gap-2" onSubmit={submit}>
        <Input
          value={code}
          aria-labelledby="promo-title"
          aria-describedby="promo-status"
          aria-invalid={status === "wrong"}
          onChange={(event) => {
            setCode(event.target.value);
            setStatus("idle");
          }}
        />
        <Button type="submit" variant="soft">
          {m.promo_submit()}
        </Button>
      </form>
      <p id="promo-status" role="status" className="mt-3 text-sm text-muted-foreground">
        {messages[status]}
      </p>
    </Card>
  );
}
