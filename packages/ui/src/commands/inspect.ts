import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { confirm } from "../confirm.ts";
import { CliError, log } from "../log.ts";
import { installedPackages, installPackages, viteConfig } from "../project.ts";
import { addVitePlugin } from "../tailwind.ts";
import { VERSION } from "../version.ts";

const BY_HAND = `Add it to the config of Vite yourself:
  import { jasroInspect } from "jasro-ui/vite";
  plugins: [jasroInspect(), ...]`;

/** Connects the plugin that changes components by clicking on them in the running project. */
export async function inspect({ cwd, yes }: { cwd: string; yes: boolean }): Promise<void> {
  const packages = await installedPackages(cwd);
  const file = viteConfig(cwd);
  if (!file || !packages.has("vite")) throw new CliError("inspect works in projects with Vite for now");

  const config = path.join(cwd, file);
  const source = await readFile(config, "utf8");
  const isConnected = source.includes("jasro-ui/vite");
  if (!isConnected) {
    const next = addVitePlugin(source, "{ jasroInspect }", "jasro-ui/vite", "jasroInspect()");
    if (!next) throw new CliError(`Could not change ${file}. ${BY_HAND}`);
    if (!yes && !(process.stdin.isTTY && (await confirm(`Install jasro-ui and add its plugin to ${file}?`)))) {
      throw new CliError("Nothing was changed. To do it without a question: npx jasro-ui inspect --yes");
    }
    if (!packages.has("jasro-ui")) installPackages(cwd, [`jasro-ui@^${VERSION}`], true);
    await writeFile(config, next);
    log.done(`Plugin added: ${file}`);
  } else if (!existsSync(path.join(cwd, "node_modules/jasro-ui"))) {
    installPackages(cwd, [`jasro-ui@^${VERSION}`], true);
  } else log.skip(`${file} already has the plugin`);
  log.info("\nStart the project, hold Alt and click any element. Changes are written into your code.");
}
