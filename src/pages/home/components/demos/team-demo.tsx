import { Button } from "@jasro/button.tsx";
import { Card } from "@jasro/card.tsx";
import { Input } from "@jasro/input.tsx";
import { type FormEvent, useState } from "react";

import { m } from "@/paraglide/messages.js";

const MAX = 4;

export function TeamDemo() {
  const [people, setPeople] = useState(["kamila@example.com", "timur@example.com"]);
  const [email, setEmail] = useState("");

  function invite(event: FormEvent) {
    event.preventDefault();
    const next = email.trim();
    if (next && !people.includes(next)) setPeople([...people, next]);
    setEmail("");
  }

  return (
    <Card>
      <h3 className="text-base font-medium">{m.team_title()}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{m.team_text({ max: MAX })}</p>
      <form className="mt-5 flex gap-2" onSubmit={invite}>
        <Input
          type="email"
          required
          value={email}
          disabled={people.length === MAX}
          autoComplete="off"
          placeholder={m.team_hint()}
          aria-label={m.team_hint()}
          onChange={(event) => setEmail(event.target.value)}
        />
        <Button type="submit" disabled={people.length === MAX}>
          {m.team_submit()}
        </Button>
      </form>
      <ul className="mt-4">
        {people.map((person) => (
          <li
            key={person}
            className="flex items-center justify-between gap-3 border-t py-2 text-sm"
          >
            <span className="truncate">{person}</span>
            <Button
              variant="ghost"
              size="sm"
              aria-label={`${m.team_remove()}: ${person}`}
              onClick={() => setPeople(people.filter((item) => item !== person))}
            >
              {m.team_remove()}
            </Button>
          </li>
        ))}
      </ul>
    </Card>
  );
}
