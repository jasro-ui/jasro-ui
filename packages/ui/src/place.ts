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
  /** Where a file of the library goes. The key is its path there: button.tsx, blocks/login-01.tsx, blocks/sidebar-01/user-menu.tsx. */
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

  const target = (key: string) => (key.startsWith(BLOCKS) ? resolveInside(blocks, key.slice(BLOCKS.length)) : resolveInside(components, key));

  return {
    components,
    blocks,
    target,
    text(key, code) {
      if (!key.startsWith(BLOCKS)) return code;
      // In the library: "../button" from a block and "../../button" from its part in a folder.
      const usualWay = key.split("/").slice(1).fill("..").join("/");
      const relative = toPosix(path.relative(path.dirname(target(key)), components)) || ".";
      const way = relative.startsWith(".") ? relative : `./${relative}`;
      if (way === usualWay) return code;
      return code.replace(/(\bfrom\s+["'])((?:\.\.\/)+)(?=[\w-]+["'])/g, (all, start: string, up: string) => (up === `${usualWay}/` ? `${start}${way}/` : all));
    },
    leftBehind(key) {
      if (blocks === usual || !key.startsWith(BLOCKS) || existsSync(target(key))) return undefined;
      const old = resolveInside(components, key);
      return existsSync(old) ? old : undefined;
    },
  };
}
