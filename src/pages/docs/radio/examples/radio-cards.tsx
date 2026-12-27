import { Radio } from "@jasro/radio.tsx";

export default function RadioCards() {
  return (
    <fieldset className="grid w-full max-w-md gap-3 text-sm sm:grid-cols-2">
      <legend className="sr-only">Plan</legend>
      <label className="flex cursor-pointer justify-between gap-3 rounded-(--jasro-radius) border border-line p-4 has-checked:border-primary">
        <span>
          <span className="font-medium">Free</span>
          <span className="mt-1 block text-muted">Up to 3 projects</span>
        </span>
        <Radio name="plan" value="free" defaultChecked />
      </label>
      <label className="flex cursor-pointer justify-between gap-3 rounded-(--jasro-radius) border border-line p-4 has-checked:border-primary">
        <span>
          <span className="font-medium">Team</span>
          <span className="mt-1 block text-muted">Unlimited projects</span>
        </span>
        <Radio name="plan" value="team" />
      </label>
    </fieldset>
  );
}
