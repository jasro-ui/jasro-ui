import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { BUILTIN_REGISTRY, readConfig, writeConfig } from "../config.ts";
import { log } from "../log.ts";
import { placesOf } from "../place.ts";
import { installedPackages, installPackages, missingPackages } from "../project.ts";
import { listItems, resolveItems } from "../registry.ts";
import { VERSION } from "../version.ts";

interface AddOptions {
  cwd: string;
  names: string[];
  overwrite: boolean;
}

/** Returns those of the names that were really added, without what they brought along. */
export async function add({ cwd, names, overwrite }: AddOptions): Promise<string[]> {
  const config = await readConfig(cwd);

  if (names.length === 0) {
    const items = await listItems(config);
    const show = (title: string, list: typeof items) => {
      if (list.length === 0) return;
      log.info(title);
      for (const item of list) log.info(`  ${item.name.padEnd(13)} ${item.description}`);
    };
    show("Components:", items.filter((item) => item.type !== "block"));
    show("\nBlocks:", items.filter((item) => item.type === "block"));
    log.info("\nAdd one: npx jasro-ui add button");
    return [];
  }

  // Everything is loaded and checked before the first file is written.
  const items = await resolveItems(config, names);
  const installed = await installedPackages(cwd);
  const places = placesOf(cwd, config);
  const files = items.flatMap((item) =>
    item.files.map((file) => ({ key: file.path, target: places.target(file.path), content: places.text(file.path, file.content) })),
  );

  const versions = { ...config.versions };
  const written = new Set<string>();
  for (const { key, target, content } of files) {
    const shown = path.relative(cwd, target).split(path.sep).join("/");
    if (existsSync(target) && !overwrite) {
      log.skip(`${shown} already exists, left as is (--overwrite to replace)`);
      continue;
    }
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, content);
    versions[key] = VERSION;
    written.add(key);
    log.done(shown);
  }

  if (config.registry === BUILTIN_REGISTRY) await writeConfig(cwd, { ...config, versions });

  const missing = missingPackages(items, installed);
  if (missing.length > 0) installPackages(cwd, missing);
  return items.filter((item) => names.includes(item.name) && item.files.some((file) => written.has(file.path))).map((item) => item.name);
}
