import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { BUILTIN_REGISTRY, type Config } from "./config.ts";
import { CliError } from "./log.ts";

export interface RegistryItem {
  name: string;
  description: string;
  /** npm packages the component needs. */
  dependencies: string[];
  /** Other jasro components it needs. */
  components: string[];
  files: { path: string; content: string }[];
}

const NAME = /^[a-z][a-z0-9-]*$/;
// Strict on purpose: these strings reach a shell on Windows.
const PACKAGE = /^(@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*(@[a-z0-9][a-z0-9.-]*)?$/;

async function load(config: Config, file: string): Promise<unknown> {
  const { registry, platform } = config;
  let text: string;

  if (/^https?:\/\//.test(registry)) {
    const url = `${registry.replace(/\/+$/, "")}/${platform}/${file}`;
    let response: Response;
    try {
      response = await fetch(url, { signal: AbortSignal.timeout(15_000) });
    } catch {
      throw new CliError(`Could not reach the registry: ${url}`);
    }
    if (response.status === 404) return undefined;
    if (!response.ok) throw new CliError(`Registry answered ${response.status}: ${url}`);
    text = await response.text();
  } else {
    const root = registry === BUILTIN_REGISTRY ? fileURLToPath(new URL("../registry", import.meta.url)) : registry;
    try {
      text = await readFile(path.join(root, platform, file), "utf8");
    } catch {
      return undefined;
    }
  }

  try {
    return JSON.parse(text);
  } catch {
    throw new CliError(`Registry file ${platform}/${file} is not valid JSON`);
  }
}

const isStrings = (value: unknown, pattern: RegExp): value is string[] =>
  Array.isArray(value) && value.every((entry) => typeof entry === "string" && pattern.test(entry));

export async function getItem(config: Config, name: string): Promise<RegistryItem> {
  if (!NAME.test(name)) throw new CliError(`"${name}" is not a valid component name`);
  const item = (await load(config, `${name}.json`)) as RegistryItem | undefined;
  if (!item) throw new CliError(`Component "${name}" not found. See the list: npx jasro-ui add`);

  const filesOk =
    Array.isArray(item.files) &&
    item.files.length > 0 &&
    item.files.every((file) => typeof file?.path === "string" && typeof file.content === "string");
  if (!filesOk || !isStrings(item.dependencies, PACKAGE) || !isStrings(item.components, NAME)) {
    throw new CliError(`Component "${name}" in the registry is malformed`);
  }
  return item;
}

export interface RegistryEntry {
  name: string;
  description: string;
  /** A block is a ready part of a page. Without a type it is a component. */
  type?: "block";
}

export async function listItems(config: Config): Promise<RegistryEntry[]> {
  const index = await load(config, "index.json");
  if (!Array.isArray(index)) throw new CliError("The registry has no component list");
  return index;
}

/** The requested components plus everything they need, each once, dependencies first. */
export async function resolveItems(config: Config, names: string[]): Promise<RegistryItem[]> {
  const seen = new Set<string>();
  const result: RegistryItem[] = [];
  const visit = async (name: string): Promise<void> => {
    if (seen.has(name)) return;
    seen.add(name);
    const item = await getItem(config, name);
    for (const child of item.components) await visit(child);
    result.push(item);
  };
  for (const name of names) await visit(name);
  return result;
}
