import { existsSync } from "node:fs";
import path from "node:path";

import { resolveInside, type Config } from "./config.ts";
import { CliError } from "./log.ts";

const BLOCKS = "blocks/";
const toPosix = (file: string) => file.split(path.sep).join("/");

export interface Places {
  /** Folder of components. */
  components: string;
  /** Folder of blocks: "blocks" inside the folder of components, or the one from the settings. */
  blocks: string;
  /** Where a file of the library goes. The key is its path there: button.tsx, blocks/login-01.tsx. */
  target(key: string): string;
  /** The code of a file as it is in this project: a block in its own folder has another way to the components. */
  text(key: string, code: string): string;
  /** A block that is still where it was before the folder in the settings changed. */
  leftBehind(key: string): string | undefined;
}

export function placesOf(cwd: string, config: Config): Places {
  const components = resolveInside(cwd, config.components);
  const usual = path.join(components, "blocks");
  const blocks = config.blocks === undefined ? usual : resolveInside(cwd, config.blocks);
  if (blocks === components) throw new CliError('jasro.json: "blocks" and "components" must be different folders');

  const way = toPosix(path.relative(blocks, components));
  const toComponents = way === "" || way.startsWith(".") ? way : `./${way}`;
  const target = (key: string) => (key.startsWith(BLOCKS) ? resolveInside(blocks, key.slice(BLOCKS.length)) : resolveInside(components, key));

  return {
    components,
    blocks,
    target,
    text: (key, code) =>
      key.startsWith(BLOCKS) && toComponents !== ".." ? code.replace(/(\bfrom\s+["'])\.\.\/(?=[\w-]+["'])/g, (_, start: string) => `${start}${toComponents}/`) : code,
    leftBehind(key) {
      if (blocks === usual || !key.startsWith(BLOCKS) || existsSync(target(key))) return undefined;
      const old = resolveInside(components, key);
      return existsSync(old) ? old : undefined;
    },
  };
}
