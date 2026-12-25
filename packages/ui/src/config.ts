import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";

import { CliError } from "./log.ts";

export const CONFIG_FILE = "jasro.json";
export const BUILTIN_REGISTRY = "builtin";

export interface Config {
  /** Platform folder in the registry. More platforms will be added later. */
  platform: "react";
  /** Folder for components, relative to the project. */
  components: string;
  /** Theme file, relative to the project. */
  theme: string;
  /** "builtin", an https URL or a local folder. */
  registry: string;
}

/** Resolves a path and refuses anything that would land outside of root. */
export function resolveInside(root: string, target: string): string {
  const full = path.resolve(root, target);
  const relative = path.relative(root, full);
  if (relative === "" || relative.split(path.sep)[0] === ".." || path.isAbsolute(relative)) {
    throw new CliError(`Path "${target}" must be inside ${root}`);
  }
  return full;
}

export async function readConfig(cwd: string): Promise<Config> {
  const file = path.join(cwd, CONFIG_FILE);
  if (!existsSync(file)) throw new CliError(`${CONFIG_FILE} not found. Run first: npx jasro-ui init`);

  let raw: Partial<Config>;
  try {
    raw = JSON.parse(await readFile(file, "utf8"));
  } catch {
    throw new CliError(`${CONFIG_FILE} is not valid JSON`);
  }
  for (const key of ["platform", "components", "theme", "registry"] as const) {
    if (typeof raw?.[key] !== "string" || !raw[key]) throw new CliError(`${CONFIG_FILE}: "${key}" is missing`);
  }
  if (raw.platform !== "react") throw new CliError(`${CONFIG_FILE}: platform "${raw.platform}" is not supported yet`);
  return raw as Config;
}
