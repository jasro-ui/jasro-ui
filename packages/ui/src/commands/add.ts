import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { readConfig, resolveInside } from "../config.ts";
import { log } from "../log.ts";
import { installedPackages, installPackages } from "../project.ts";
import { listItems, resolveItems } from "../registry.ts";

interface AddOptions {
  cwd: string;
  names: string[];
  overwrite: boolean;
}

const packageName = (spec: string) => spec.replace(/(?!^)@.*$/, "");

export async function add({ cwd, names, overwrite }: AddOptions): Promise<void> {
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
    return;
  }

  // Everything is loaded and checked before the first file is written.
  const items = await resolveItems(config, names);
  const installed = await installedPackages(cwd);
  const root = resolveInside(cwd, config.components);
  const files = items.flatMap((item) =>
    item.files.map((file) => ({ target: resolveInside(root, file.path), content: file.content })),
  );

  for (const { target, content } of files) {
    const shown = path.relative(cwd, target).split(path.sep).join("/");
    if (existsSync(target) && !overwrite) {
      log.skip(`${shown} already exists, left as is (--overwrite to replace)`);
      continue;
    }
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, content);
    log.done(shown);
  }

  const missing = [...new Set(items.flatMap((item) => item.dependencies))].filter(
    (spec) => !installed.has(packageName(spec)),
  );
  if (missing.length > 0) installPackages(cwd, missing);
}
