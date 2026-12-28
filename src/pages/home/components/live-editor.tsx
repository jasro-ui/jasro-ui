import { Badge, type BadgeProps } from "@jasro/badge.tsx";
import { Button, type ButtonProps } from "@jasro/button.tsx";
import { Card } from "@jasro/card.tsx";
import { Input } from "@jasro/input.tsx";
import { Text } from "@jasro/typography.tsx";
import { ChevronsUpDownIcon } from "lucide-react";
import { type CSSProperties, type ReactNode, useState } from "react";

import { m } from "@/paraglide/messages.js";

const badgeVariants = ["soft", "outline", "primary", "danger"] as const;
const buttonVariants = ["primary", "soft", "outline", "danger"] as const;
const buttonSizes = ["md", "lg", "xl", "sm"] as const;
const MAX_RADIUS = 20;

const nextOf = <T,>(values: readonly T[], value: T) =>
  values[(values.indexOf(value) + 1) % values.length]!;

/** Значение в коде: нажатие ставит следующее. */
function Token({ name, value, onNext }: { name: string; value: string; onNext: () => void }) {
  return (
    <button
      type="button"
      onClick={onNext}
      aria-label={m.play_change({ name, value })}
      className="inline-flex h-5.5 cursor-pointer items-center gap-1 rounded-md bg-foreground/10 px-1.5 align-middle leading-none text-foreground transition-colors hover:bg-foreground/20 focus-visible:outline-2"
    >
      {value}
      <ChevronsUpDownIcon className="size-3 text-muted-foreground" />
    </button>
  );
}

function Line({ indent = 0, children }: { indent?: number; children: ReactNode }) {
  return (
    <div className="whitespace-nowrap" style={{ paddingLeft: `${indent * 2}ch` }}>
      {children}
    </div>
  );
}

const Name = ({ children }: { children: string }) => (
  <span className="font-semibold text-foreground">{children}</span>
);

/** Все скругления темы: производные считаются от основного только в :root, поэтому здесь задаём каждое. */
const radiusTokens = (radius: number) =>
  ({
    "--jasro-radius": `${radius}px`,
    "--jasro-radius-sm": `${radius * 0.75}px`,
    "--jasro-radius-lg": `${radius * 1.25}px`,
    "--jasro-radius-xl": `${radius * 1.6}px`,
  }) as CSSProperties;

/** Витрина библиотеки: значения в коде можно менять, живой пример рядом сразу обновляется. */
export function LiveEditor() {
  const [badge, setBadge] = useState<NonNullable<BadgeProps["variant"]>>("soft");
  const [variant, setVariant] = useState<NonNullable<ButtonProps["variant"]>>("primary");
  const [size, setSize] = useState<NonNullable<ButtonProps["size"]>>("md");
  const [loading, setLoading] = useState(false);
  const [radius, setRadius] = useState(10);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
      <div className="grid overflow-hidden rounded-2xl border lg:grid-cols-[1.15fr_1fr]">
        <div className="flex min-w-0 flex-col bg-surface font-mono text-sm/7 text-muted-foreground [font-variant-ligatures:none] max-lg:order-2 max-lg:border-t lg:border-r">
          <p className="border-b px-5 py-2 text-xs leading-5">subscribe.tsx</p>
          <div className="overflow-x-auto px-5 py-4">
            <Line>
              {"<"}
              <Name>Card</Name> className="flex flex-col items-start gap-4"{">"}
            </Line>
            <Line indent={1}>
              {"<"}
              <Name>Badge</Name> variant=
              <Token
                name="Badge variant"
                value={`"${badge}"`}
                onNext={() => setBadge(nextOf(badgeVariants, badge))}
              />
              {">"}
              <span className="text-foreground">{m.play_badge()}</span>
              {"</"}
              <Name>Badge</Name>
              {">"}
            </Line>
            <Line indent={1}>
              {"<"}
              <Name>Input</Name> placeholder="you@example.com" {"/>"}
            </Line>
            <Line indent={1}>
              {"<"}
              <Name>Button</Name>
            </Line>
            <Line indent={2}>
              variant=
              <Token
                name="Button variant"
                value={`"${variant}"`}
                onNext={() => setVariant(nextOf(buttonVariants, variant))}
              />
            </Line>
            <Line indent={2}>
              size=
              <Token
                name="Button size"
                value={`"${size}"`}
                onNext={() => setSize(nextOf(buttonSizes, size))}
              />
            </Line>
            <Line indent={2}>
              loading=
              <Token
                name="Button loading"
                value={`{${loading}}`}
                onNext={() => setLoading(!loading)}
              />
            </Line>
            <Line indent={1}>{">"}</Line>
            <Line indent={2}>
              <span className="text-foreground">{m.play_button()}</span>
            </Line>
            <Line indent={1}>
              {"</"}
              <Name>Button</Name>
              {">"}
            </Line>
            <Line>
              {"</"}
              <Name>Card</Name>
              {">"}
            </Line>
          </div>
          <p className="border-y px-5 py-2 text-xs leading-5">jasro.css</p>
          <label className="flex flex-wrap items-center gap-x-6 gap-y-1 px-5 py-3">
            <span className="w-[27ch] whitespace-nowrap">
              --jasro-radius: <span className="text-foreground">{radius}px</span>;
            </span>
            <input
              type="range"
              min={0}
              max={MAX_RADIUS}
              value={radius}
              aria-label={m.play_radius()}
              onChange={(event) => setRadius(event.target.valueAsNumber)}
              className="h-7 min-w-32 flex-1 cursor-pointer accent-primary"
            />
          </label>
        </div>

        <div
          className="flex min-h-80 flex-col items-center justify-center gap-6 p-6 sm:p-10"
          style={radiusTokens(radius)}
        >
          <Card className="flex w-full max-w-sm flex-col items-start gap-4">
            <Badge variant={badge}>{m.play_badge()}</Badge>
            <Input placeholder="you@example.com" aria-label={m.details_states_mail()} />
            <Button variant={variant} size={size} loading={loading}>
              {m.play_button()}
            </Button>
          </Card>
          <Text size="sm" muted className="max-w-sm text-center text-balance">
            {m.play_hint()}
          </Text>
        </div>
      </div>
    </section>
  );
}
