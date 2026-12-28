import { Command, CommandGroup, CommandItem } from "@jasro/command.tsx";
import { Kbd } from "@jasro/kbd.tsx";
import { FilePlusIcon, LogOutIcon, SettingsIcon, UserPlusIcon } from "lucide-react";

export default function CommandStill() {
  return (
    <Command placeholder="Search for an action" animated={false} className="max-w-sm">
      <CommandGroup label="Project">
        <CommandItem value="New file" keywords="create add">
          <FilePlusIcon />
          New file
          <Kbd>Ctrl N</Kbd>
        </CommandItem>
        <CommandItem value="Invite people" keywords="team member share">
          <UserPlusIcon />
          Invite people
        </CommandItem>
      </CommandGroup>
      <CommandGroup label="Account">
        <CommandItem value="Settings" keywords="preferences options">
          <SettingsIcon />
          Settings
          <Kbd>Ctrl ,</Kbd>
        </CommandItem>
        <CommandItem value="Log out" keywords="sign out exit">
          <LogOutIcon />
          Log out
        </CommandItem>
      </CommandGroup>
    </Command>
  );
}
