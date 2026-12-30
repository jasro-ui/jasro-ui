import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

import { CliError } from "./log.ts";

interface PackageJson {
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
}

export const SKIP = new Set(["node_modules", "dist", "build", "out"]);
export const TAILWIND_IMPORT = /^[ \t]*@import\s+["']tailwindcss["'][^;]*;/m;

export async function installedPackages(cwd: string): Promise<Set<string>> {
  const file = path.join(cwd, "package.json");
  if (!existsSync(file)) {
    throw new CliError(`No package.json in ${cwd}. Run this inside your project folder, or init in an empty one.`);
  }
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

const packageName = (spec: string) => spec.replace(/(?!^)@.*$/, "");

/** npm packages that the components need and the project does not have. */
export function missingPackages(items: { dependencies: string[] }[], installed: Set<string>): string[] {
  return [...new Set(items.flatMap((item) => item.dependencies))].filter((spec) => !installed.has(packageName(spec)));
}

export function viteConfig(cwd: string): string | undefined {
  return ["ts", "js", "mts", "mjs"].map((ext) => `vite.config.${ext}`).find((file) => existsSync(path.join(cwd, file)));
}

/** The lock file tells which one the project uses. In a new project it is the one that runs this command. */
export function packageManager(cwd: string): string {
  const has = (file: string) => existsSync(path.join(cwd, file));
  if (has("pnpm-lock.yaml")) return "pnpm";
  if (has("yarn.lock")) return "yarn";
  if (has("bun.lock") || has("bun.lockb")) return "bun";
  if (has("package-lock.json")) return "npm";
  return /^(pnpm|yarn|bun)\//.exec(process.env.npm_config_user_agent ?? "")?.[1] ?? "npm";
}

/** Without names it installs everything listed in package.json. */
export function installPackages(cwd: string, packages: string[] = [], isDev = false): void {
  const manager = packageManager(cwd);
  const args = [manager === "npm" || packages.length === 0 ? "install" : "add", ...(isDev ? ["-D"] : []), ...packages];
  // On Windows npm is a .cmd file, which only starts through a shell.
  const windows = process.platform === "win32";
  const result = windows
    ? spawnSync([manager, ...args].join(" "), { cwd, stdio: "inherit", shell: true })
    : spawnSync(manager, args, { cwd, stdio: "inherit" });
  if (result.status !== 0) throw new CliError(`Install failed. Run it yourself: ${manager} ${args.join(" ")}`);
}
