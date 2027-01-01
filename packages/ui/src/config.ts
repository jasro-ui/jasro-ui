import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { CliError } from "./log.ts";

export const CONFIG_FILE = "jasro.json";
export const BUILTIN_REGISTRY = "builtin";

export interface Config {
  /** Platform folder in the registry. More platforms will be added later. */
  platform: "react";
  /** Folder for components, relative to the project. */
  components: string;
  /** Folder for blocks, relative to the project. "init" writes it; without it they go to "blocks" inside the folder for components. */
  blocks?: string;
  /** Theme file, relative to the project. */
  theme: string;
  /** "builtin", an https URL or a local folder. */
  registry: string;
  /** The Jasro version every file came from. "update" needs it to tell the user's changes from ours. */
  versions?: Record<string, string>;
  /** false: do not count which components are added. */
  usage?: boolean;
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
  if (raw.blocks !== undefined && (typeof raw.blocks !== "string" || !raw.blocks)) {
    throw new CliError(`${CONFIG_FILE}: "blocks" must be a folder, for example "src/blocks"`);
  }
  if (raw.platform !== "react") throw new CliError(`${CONFIG_FILE}: platform "${raw.platform}" is not supported yet`);
  const { versions, ...config } = raw as Config;
  const valid = Object.entries(versions ?? {}).filter(([, version]) => /^\d+\.\d+\.\d+$/.test(version));
  return valid.length > 0 ? { ...config, versions: Object.fromEntries(valid) } : config;
}

export async function writeConfig(cwd: string, config: Config): Promise<void> {
  // Sorted, so that git shows only what really changed.
  const versions = Object.entries(config.versions ?? {}).sort(([a], [b]) => (a < b ? -1 : 1));
  const text = JSON.stringify({ ...config, versions: versions.length > 0 ? Object.fromEntries(versions) : undefined }, null, 2);
  await writeFile(path.join(cwd, CONFIG_FILE), `${text}\n`);
}
