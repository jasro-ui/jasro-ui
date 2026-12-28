import { Button } from "@jasro/button.tsx";
import { Input } from "@jasro/input.tsx";
import { Label } from "@jasro/label.tsx";
import { Slider } from "@jasro/slider.tsx";
import { Toggle, ToggleGroup } from "@jasro/toggle-group.tsx";
import { Text } from "@jasro/typography.tsx";
import { CheckIcon, PipetteIcon, RotateCcwIcon, ShuffleIcon } from "lucide-react";
import { type ReactNode, useId, useState } from "react";

import { MorphIcon } from "@/components/morph-icon.tsx";
import { useCopy } from "@/hooks/use-copy.ts";
import { labelOn } from "@/lib/color.ts";
import {
  buildTheme,
  type Choice,
  DEFAULT,
  type Gray,
  grayIds,
  MAX_RADIUS,
  type Speed,
  speedIds,
  toFile,
} from "@/pages/themes/build-theme.ts";
import { isHex } from "@/pages/themes/use-choice.ts";
import { m } from "@/paraglide/messages.js";

const colors = [
  { value: null, title: m.themes_color_none },
  { value: "#2563eb", title: m.themes_color_blue },
  { value: "#7c3aed", title: m.themes_color_violet },
  { value: "#be185d", title: m.themes_color_pink },
  { value: "#c2410c", title: m.themes_color_orange },
  { value: "#15803d", title: m.themes_color_green },
  { value: "#0f766e", title: m.themes_color_teal },
];

const grayTitles: Record<Gray, () => string> = {
  neutral: m.themes_gray_neutral,
  cool: m.themes_gray_cool,
  warm: m.themes_gray_warm,
};

const speedTitles: Record<Speed, () => string> = {
  off: m.themes_speed_off,
  fast: m.themes_speed_fast,
  normal: m.themes_speed_normal,
  slow: m.themes_speed_slow,
};

const pick = <T,>(items: readonly T[]) => items[Math.floor(Math.random() * items.length)]!;

const swatch = `relative grid size-8 cursor-pointer place-items-center rounded-full border
  has-focus-visible:outline-2 has-focus-visible:outline-offset-2 pointer-coarse:size-10
  [&_svg]:size-4`;

interface ThemeControlsProps {
  choice: Choice;
  onChange: (changes: Partial<Choice>) => void;
}

/** Настройки темы: цвет, оттенок серого, скругления и анимации. */
export function ThemeControls({ choice, onChange }: ThemeControlsProps) {
  const { copied, copy } = useCopy();

  return (
    <div className="grid gap-6">
      <ColorField color={choice.color} onChange={(color) => onChange({ color })} />

      <Field title={m.themes_gray()}>
        {(id) => (
          <ToggleGroup
            aria-labelledby={id}
            value={[choice.gray]}
            onValueChange={([gray]) => gray && onChange({ gray: gray as Gray })}
            className="w-full"
          >
            {grayIds.map((gray) => (
              <Toggle key={gray} value={gray} className="flex-1">
                {grayTitles[gray]()}
              </Toggle>
            ))}
          </ToggleGroup>
        )}
      </Field>

      <Slider
        label={m.themes_radius()}
        showValue
        min={0}
        max={MAX_RADIUS}
        value={choice.radius}
        onValueChange={(radius) => onChange({ radius })}
      />

      <Field title={m.themes_speed()}>
        {(id) => (
          <ToggleGroup
            aria-labelledby={id}
            value={[choice.speed]}
            onValueChange={([speed]) => speed && onChange({ speed: speed as Speed })}
            className="w-full"
          >
            {speedIds.map((speed) => (
              <Toggle key={speed} value={speed} className="flex-1">
                {speedTitles[speed]()}
              </Toggle>
            ))}
          </ToggleGroup>
        )}
      </Field>

      <div className="grid grid-cols-2 gap-2">
        <Button size="lg" onClick={() => copy(toFile(choice))} className="col-span-2">
          <MorphIcon icon="copy" done={copied} />
          {copied ? m.themes_copied() : m.themes_copy()}
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            onChange({
              color: pick(colors).value,
              gray: pick(grayIds),
              radius: Math.floor(Math.random() * (MAX_RADIUS + 1)),
            })
          }
        >
          <ShuffleIcon />
          {m.themes_random()}
        </Button>
        <Button variant="outline" onClick={() => onChange(DEFAULT)}>
          <RotateCcwIcon />
          {m.themes_reset()}
        </Button>
      </div>
    </div>
  );
}

function Field({ title, children }: { title: string; children: (id: string) => ReactNode }) {
  const id = useId();
  return (
    <div className="grid gap-2">
      <span id={id} className="text-sm font-medium">
        {title}
      </span>
      {children(id)}
    </div>
  );
}

/** Готовые цвета, палитра браузера и поле для кода: у многих цвет бренда уже есть. */
function ColorField({
  color,
  onChange,
}: {
  color: Choice["color"];
  onChange: (color: Choice["color"]) => void;
}) {
  const id = useId();
  /** Недописанный код: в тему он попадает, только когда станет цветом. */
  const [draft, setDraft] = useState<string | null>(null);
  const isWrong = draft !== null && draft !== "" && !isHex(draft);
  const isOwn = color !== null && !colors.some(({ value }) => value === color);

  function choose(next: Choice["color"]) {
    setDraft(null);
    onChange(next);
  }

  function type(text: string) {
    const code = text.trim() && `#${text.trim().replace(/^#+/, "")}`.toLowerCase();
    setDraft(code);
    if (isHex(code)) onChange(code);
  }

  return (
    <div className="grid gap-3">
      <span id={id} className="text-sm font-medium">
        {m.themes_color()}
      </span>
      <div role="radiogroup" aria-labelledby={id} className="flex flex-wrap gap-2">
        {colors.map(({ value, title }) => (
          <label
            key={title()}
            title={title()}
            style={value ? { background: value, color: labelOn(value) } : undefined}
            className={`${swatch} ${value ? "" : "bg-foreground text-background"}`}
          >
            <input
              type="radio"
              name={id}
              aria-label={title()}
              checked={color === value}
              onChange={() => choose(value)}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
            {color === value && <CheckIcon aria-hidden="true" />}
          </label>
        ))}
      </div>

      <div className="grid gap-2">
        <Label htmlFor={`${id}-hex`} className="sr-only">
          {m.themes_color_hex()}
        </Label>
        <div className="flex items-center gap-2">
          <Input
            id={`${id}-hex`}
            value={draft ?? color ?? ""}
            onChange={(event) => type(event.target.value)}
            onBlur={() => !isWrong && setDraft(null)}
            placeholder="#2563eb"
            maxLength={9}
            spellCheck={false}
            autoComplete="off"
            aria-invalid={isWrong || undefined}
            aria-describedby={`${id}-note`}
            className="min-w-0 flex-1 font-mono"
          />
          <label
            title={m.themes_color_picker()}
            style={isOwn ? { background: color, color: labelOn(color) } : undefined}
            className={`${swatch} shrink-0`}
          >
            <input
              type="color"
              aria-label={m.themes_color_picker()}
              value={color ?? "#111111"}
              onChange={(event) => choose(event.target.value)}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
            <PipetteIcon aria-hidden="true" />
          </label>
        </div>
        <Text id={`${id}-note`} size="xs" muted role="status" className="empty:hidden">
          {isWrong ? m.themes_color_wrong() : color && noteFor(color)}
        </Text>
      </div>
    </div>
  );
}

/** Слишком светлый или тёмный цвет мы подправили: говорим об этом. */
function noteFor(color: string) {
  const { light, dark } = buildTheme({ ...DEFAULT, color });
  if (light.primary !== color) return m.themes_color_light();
  if (dark.primary !== color) return m.themes_color_dark();
  return null;
}
