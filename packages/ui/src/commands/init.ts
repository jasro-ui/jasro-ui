import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createInterface } from "node:readline/promises";

import { BUILTIN_REGISTRY, CONFIG_FILE, resolveInside, type Config } from "../config.ts";
import { CliError, log } from "../log.ts";
import { findEntry, installedPackages } from "../project.ts";
import { THEME } from "../theme.ts";

interface InitOptions {
  cwd: string;
  yes: boolean;
  force: boolean;
  registry?: string | undefined;
}

const toPosix = (file: string) => file.split(path.sep).join("/");

export async function init({ cwd, yes, force, registry }: InitOptions): Promise<void> {
  const packages = await installedPackages(cwd);
  if (!packages.has("react")) throw new CliError("React not found in package.json. Jasro supports React projects for now.");
  if (existsSync(path.join(cwd, CONFIG_FILE)) && !force) {
    throw new CliError(`${CONFIG_FILE} already exists. To start over: npx jasro-ui init --force`);
  }

  const base = existsSync(path.join(cwd, "src")) ? "src/" : "";
  let components = `${base}components/ui`;
  let theme = `${base}styles/jasro.css`;

  if (!yes && process.stdin.isTTY) {
    const prompt = createInterface({ input: process.stdin, output: process.stdout });
    try {
      components = (await prompt.question(`Where to put components? (${components}) `)).trim() || components;
      theme = (await prompt.question(`Where to put the theme file? (${theme}) `)).trim() || theme;
    } finally {
      prompt.close();
    }
  }
  if (!theme.endsWith(".css")) throw new CliError("The theme file must end with .css");

  const componentsDir = resolveInside(cwd, components);
  const themeFile = resolveInside(cwd, theme);
  const config: Config = {
    platform: "react",
    components: toPosix(path.relative(cwd, componentsDir)),
    theme: toPosix(path.relative(cwd, themeFile)),
    registry: registry ?? BUILTIN_REGISTRY,
  };

  await mkdir(componentsDir, { recursive: true });
  if (existsSync(themeFile) && !force) {
    log.skip(`${config.theme} already exists, left as is`);
  } else {
    await mkdir(path.dirname(themeFile), { recursive: true });
    await writeFile(themeFile, THEME);
    log.done(`Theme: ${config.theme}`);
  }
  await importTheme(cwd, themeFile);
  // Written last, so a failed init can simply be run again.
  await writeFile(path.join(cwd, CONFIG_FILE), `${JSON.stringify(config, null, 2)}\n`);
  log.done(`Settings: ${CONFIG_FILE}`);
  log.info("\nReady. Add your first component:\n  npx jasro-ui add button");
}

async function importTheme(cwd: string, themeFile: string): Promise<void> {
  const entry = findEntry(cwd);
  if (entry) {
    const file = path.join(cwd, entry);
    const relative = toPosix(path.relative(path.dirname(file), themeFile));
    const specifier = relative.startsWith(".") ? relative : `./${relative}`;
    const code = await readFile(file, "utf8");
    if (code.includes(specifier)) return;
    // "use client" and similar must stay the first line, so such files are left to the user.
    if (!/^\s*["']use /.test(code)) {
      await writeFile(file, `import "${specifier}";\n${code}`);
      log.done(`Theme imported in ${entry}`);
      return;
    }
  }
  log.skip(`Import the theme yourself in your app's entry file: ${toPosix(path.relative(cwd, themeFile))}`);
}
