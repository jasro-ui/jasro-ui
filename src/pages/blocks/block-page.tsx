import { Tooltip } from "@jasro/tooltip.tsx";
import { Heading, Text } from "@jasro/typography.tsx";
import { Link } from "@tanstack/react-router";
import { MaximizeIcon } from "lucide-react";
import { useState } from "react";

import { type PageLink, PageNav } from "@/components/page-nav.tsx";
import { BlockCode } from "@/pages/blocks/block-code.tsx";
import { type BlockItem, findBlock, getNeighbors } from "@/pages/blocks/blocks-list.ts";
import {
  blockPreviews,
  isFooter,
  stillPreviews,
  wideBlocks,
} from "@/pages/blocks/blocks-preview.tsx";
import { DeviceFrame } from "@/pages/blocks/device-frame.tsx";
import { DeviceSwitch, NO_DEVICE } from "@/pages/blocks/device-switch.tsx";
import { devices } from "@/pages/blocks/devices.ts";
import { hasParts, withAlias } from "@/pages/blocks/load-blocks.ts";
import { ComponentPreview } from "@/pages/docs/components/component-preview.tsx";
import { InstallCommand } from "@/pages/docs/platform/install-command.tsx";
import { m } from "@/paraglide/messages.js";

const linkTo = (block?: BlockItem): PageLink | undefined =>
  block && { title: block.title, to: "/blocks/$block", params: { block: block.id } };

/** Страница блока. Если у него несколько вариантов, они стоят друг под другом. */
export function BlockPage({ id, codes }: { id: string; codes: Record<string, string> }) {
  const { title, description, variants } = findBlock(id)!;
  const { prev, next } = getNeighbors(id);

  return (
    <main className="mx-auto w-full max-w-5xl min-w-0 px-4 pt-12 pb-24 sm:px-6">
      <Heading level={1}>{title}</Heading>
      <Text muted className="mt-2">
        {description}
      </Text>
      {variants ? (
        <div className="mt-12 grid gap-16">
          {variants.map((variant) => (
            <section key={variant.id} className="min-w-0">
              <Heading id={variant.id} className="scroll-mt-32 lg:scroll-mt-24">
                {variant.title}
              </Heading>
              <Text muted className="mt-1">
                {variant.description}
              </Text>
              <BlockCard id={variant.id} code={codes[variant.id]!} />
            </section>
          ))}
        </div>
      ) : (
        // У каждого блока своя карточка: открытая вкладка «Код» не переходит к соседнему
        <BlockCard key={id} id={id} code={codes[id]!} />
      )}
      <PageNav prev={linkTo(prev)} next={linkTo(next)} />
    </main>
  );
}

/** Команда установки и живой пример во всю ширину, рядом его код. */
function BlockCard({ id, code }: { id: string; code: string }) {
  const [deviceId, setDeviceId] = useState(NO_DEVICE);
  const device = devices.find((item) => item.id === deviceId);

  const shownCode = withAlias({ path: `${id}.tsx`, code });
  const preview = { component: blockPreviews[id]!, code: shownCode };
  const still = stillPreviews[id];

  return (
    <div className="mt-6 grid min-w-0 gap-6">
      <InstallCommand name={id} />
      <ComponentPreview
        component={still ?? preview.component}
        code={shownCode}
        animated={still && preview}
        codeView={hasParts(id, code) && <BlockCode id={id} code={code} />}
        hasHtml={false}
        overlay={device && <DeviceFrame id={id} device={device} />}
        tools={<DeviceSwitch value={deviceId} onChange={setDeviceId} />}
        action={
          <Tooltip content={m.view_open()}>
            <Link
              to="/view/$block"
              params={{ block: id }}
              aria-label={m.view_open()}
              className="-mr-2 grid h-7 w-8 place-items-center self-center rounded-(--jasro-radius-sm) text-muted transition-colors hover:text-fg focus-visible:outline-2"
            >
              <MaximizeIcon className="size-4" />
            </Link>
          </Tooltip>
        }
        previewClassName={previewClassName(id)}
      />
    </div>
  );
}

function previewClassName(id: string) {
  if (isFooter(id)) return "min-h-160 items-end";
  return wideBlocks.has(id) ? "min-h-160" : "min-h-160 px-4 py-12 sm:py-20";
}
