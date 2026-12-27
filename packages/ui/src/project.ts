import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

import { CliError } from "./log.ts";

interface PackageJson {
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
}

const SKIP = new Set(["node_modules", "dist", "build", "out"]);
export const TAILWIND_IMPORT = /^[ \t]*@import\s+["']tailwindcss["'][^;]*;/m;

export async function installedPackages(cwd: string): Promise<Set<string>> {
  const file = path.join(cwd, "package.json");
  if (!existsSync(file)) throw new CliError(`No package.json in ${cwd}. Run this inside your project folder.`);
  let pkg: PackageJson;
  try {
    pkg = JSON.parse(await readFile(file, "utf8"));
  } catch {
    throw new CliError("package.json is not valid JSON");
  }
  return new Set([...Object.keys(pkg.dependencies ?? {}), ...Object.keys(pkg.devDependencies ?? {})]);
}

/** The CSS file that loads Tailwind 4: the theme has to be imported there. */
export async function findTailwindCss(dir: string): Promise<string | undefined> {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries.filter((item) => item.isFile() && item.name.endsWith(".css"))) {
    const file = path.join(dir, entry.name);
    if (TAILWIND_IMPORT.test(await readFile(file, "utf8"))) return file;
  }
  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith(".") || SKIP.has(entry.name)) continue;
    const found = await findTailwindCss(path.join(dir, entry.name));
    if (found) return found;
  }
  return undefined;
}

export function installPackages(cwd: string, packages: string[]): void {
  const has = (file: string) => existsSync(path.join(cwd, file));
  const manager = has("pnpm-lock.yaml") ? "pnpm" : has("yarn.lock") ? "yarn" : has("bun.lock") || has("bun.lockb") ? "bun" : "npm";
  const args = [manager === "npm" ? "install" : "add", ...packages];
  // On Windows npm is a .cmd file, which only starts through a shell.
  const windows = process.platform === "win32";
  const result = windows
    ? spawnSync([manager, ...args].join(" "), { cwd, stdio: "inherit", shell: true })
    : spawnSync(manager, args, { cwd, stdio: "inherit" });
  if (result.status !== 0) throw new CliError(`Install failed. Run it yourself: ${manager} ${args.join(" ")}`);
}
