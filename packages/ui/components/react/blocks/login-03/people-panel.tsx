import { Avatar, AvatarGroup } from "../../avatar";
import { Text } from "../../typography";
import { Card } from "../../card";

export interface Person {
  name: string;
  /** The address of the photo. */
  src?: string;
}

export function PeoplePanel({ people }: { people: Person[] }) {
  return (
    <Card className="flex items-center gap-4 px-5 py-4">
      <AvatarGroup className="*:ring-surface">
        {people.map(({ name, src }) => (
          <Avatar key={name} name={name} src={src} size="lg" />
        ))}
      </AvatarGroup>
      <div>
        <Text size="sm" className="font-medium">
          Your team is already here
        </Text>
        <Text size="xs" muted>
          Sign in and join them.
        </Text>
      </div>
    </Card>
  );
}
