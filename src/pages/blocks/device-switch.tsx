import { Toggle, ToggleGroup } from "@jasro/toggle-group.tsx";
import { Tooltip, TooltipGroup } from "@jasro/tooltip.tsx";
import { AppWindowIcon } from "lucide-react";

import { devices } from "@/pages/blocks/devices.ts";
import { m } from "@/paraglide/messages.js";

/** Без устройства блок стоит прямо на странице, во всю ширину карточки. */
export const NO_DEVICE = "normal";

const options = [{ id: NO_DEVICE, title: m.device_normal, icon: AppWindowIcon }, ...devices];

/** Выбор размера экрана, на котором показать блок. */
export function DeviceSwitch({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <TooltipGroup>
      <ToggleGroup
        aria-label={m.device_label()}
        value={[value]}
        onValueChange={([next]) => next && onChange(next)}
        className="self-center rounded-none border-r bg-transparent p-0 pr-3 max-md:hidden"
      >
        {options.map(({ id, title, icon: Icon }) => (
          <Tooltip key={id} content={title()}>
            <Toggle value={id} aria-label={title()}>
              <Icon />
            </Toggle>
          </Tooltip>
        ))}
      </ToggleGroup>
    </TooltipGroup>
  );
}
