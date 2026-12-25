import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";

import { CliError } from "./log.ts";

interface PackageJson {
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
}

const ENTRIES = [
  "src/main.tsx", "src/main.jsx", "src/index.tsx", "src/index.jsx", "src/index.js",
  "src/app/layout.tsx", "src/app/layout.jsx", "src/app/layout.js",
  "app/layout.tsx", "app/layout.jsx", "app/layout.js",
  "src/pages/_app.tsx", "src/pages/_app.jsx", "src/pages/_app.js",
  "pages/_app.tsx", "pages/_app.jsx", "pages/_app.js",
];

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

/** The file where the app starts, so the theme can be imported there. */
export function findEntry(cwd: string): string | undefined {
  return ENTRIES.find((entry) => existsSync(path.join(cwd, entry)));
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
