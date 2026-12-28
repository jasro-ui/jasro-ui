import { Accordion, AccordionItem } from "@jasro/accordion.tsx";

export default function AccordionMultiple() {
  return (
    <Accordion multiple defaultValue={["free", "team"]} className="max-w-md">
      <AccordionItem value="free" title="Free">
        3 projects and 1 GB of space.
      </AccordionItem>
      <AccordionItem value="team" title="Team">
        No limits and shared access.
      </AccordionItem>
      <AccordionItem value="old" title="Student" disabled>
        This plan is closed.
      </AccordionItem>
    </Accordion>
  );
}
