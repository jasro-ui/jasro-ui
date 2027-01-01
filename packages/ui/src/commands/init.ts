import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createInterface } from "node:readline/promises";

import { BUILTIN_REGISTRY, CONFIG_FILE, readConfig, resolveInside, writeConfig, type Config } from "../config.ts";
import { confirm } from "../confirm.ts";
import { CliError, log } from "../log.ts";
import { createProject, isEmptyFolder } from "../new-project.ts";
import { findTailwindCss, installedPackages, installPackages, packageManager, TAILWIND_IMPORT } from "../project.ts";
import { THEME_FILE } from "../published.ts";
import { applyTailwind, planTailwind } from "../tailwind.ts";
import { THEME } from "../theme.ts";
import { VERSION } from "../version.ts";
import { add } from "./add.ts";

interface InitOptions {
  cwd: string;
  yes: boolean;
  force: boolean;
  /** Only connects Jasro: creates no project and installs nothing. */
  connectOnly: boolean;
  registry?: string | undefined;
}

const toPosix = (file: string) => file.split(path.sep).join("/");

export async function init(options: InitOptions): Promise<void> {
  const { cwd, yes, connectOnly } = options;
  const canAsk = !yes && process.stdin.isTTY;
  const agreed = async (question: string) => yes || (canAsk && (await confirm(question)));

  if (!connectOnly && (await isEmptyFolder(cwd))) {
    if (!(await agreed("This folder is empty. Create a new project here with Vite, React and Tailwind CSS?"))) {
      throw new CliError("Nothing was created. Run init inside your project, or with --yes to create a new one.");
    }
    await createProject(cwd);
    log.done("Project: Vite, React, TypeScript, Tailwind CSS");
    await connect({ ...options, yes: true });
    await add({ cwd, names: ["button"], overwrite: false });
    // Installed last: if it fails, everything else is in place already.
    installPackages(cwd);
    log.info(`\nReady. Start it:\n  ${packageManager(cwd)} run dev`);
    return;
  }

  const packages = await installedPackages(cwd);
  if (!packages.has("react")) throw new CliError("React not found in package.json. Jasro supports React projects for now.");
  if (!packages.has("tailwindcss")) {
    const plan = connectOnly ? undefined : await planTailwind(cwd, packages);
    if (!plan || !(await agreed(`Tailwind CSS is not installed. Set it up? It changes ${plan.files.map((file) => file.path).join(" and ")}.`))) {
      throw new CliError("Tailwind CSS not found in package.json. Set it up first: https://tailwindcss.com/docs/installation");
    }
    installPackages(cwd, plan.packages);
    await applyTailwind(cwd, plan);
    log.done(`Tailwind CSS: ${plan.files.map((file) => file.path).join(", ")}`);
  }

  await connect(options);
  log.info("\nReady. Add your first component:\n  npx jasro-ui add button");
}

/** Writes the settings and the theme into a project that has React and Tailwind. */
async function connect({ cwd, yes, force, registry }: InitOptions): Promise<void> {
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
  const old = existsSync(path.join(cwd, CONFIG_FILE)) ? await readConfig(cwd).catch(() => undefined) : undefined;
  const folder = toPosix(path.relative(cwd, componentsDir));
  // The usual folder follows the components, one that the user chose stays.
  const isOwn = old?.blocks !== undefined && path.resolve(cwd, old.blocks) !== path.resolve(cwd, old.components, "blocks");
  const config: Config = {
    platform: "react",
    components: folder,
    // Written even when it is the usual one, so that people see it and can change it.
    blocks: isOwn ? old.blocks : `${folder}/blocks`,
    theme: toPosix(path.relative(cwd, themeFile)),
    registry: registry ?? BUILTIN_REGISTRY,
  };

  // With --force the components stay, so what is known about them stays too.
  // And so do the settings that init does not ask about.
  const versions = { ...old?.versions };
  if (old?.usage !== undefined) config.usage = old.usage;

  await mkdir(componentsDir, { recursive: true });
  if (existsSync(themeFile) && !force) {
    log.skip(`${config.theme} already exists, left as is`);
  } else {
    await mkdir(path.dirname(themeFile), { recursive: true });
    await writeFile(themeFile, THEME);
    if (config.registry === BUILTIN_REGISTRY) Object.assign(versions, { [THEME_FILE]: VERSION });
    log.done(`Theme: ${config.theme}`);
  }
  await importTheme(cwd, themeFile);
  // Written last, so a failed init can simply be run again.
  await writeConfig(cwd, { ...config, versions });
  log.done(`Settings: ${CONFIG_FILE}`);
}

async function importTheme(cwd: string, themeFile: string): Promise<void> {
  const file = await findTailwindCss(cwd);
  if (!file) {
    const shown = toPosix(path.relative(cwd, themeFile));
    log.skip(`Import ${shown} yourself, right after @import "tailwindcss" in your CSS (Tailwind 4 is required)`);
    return;
  }
  const relative = toPosix(path.relative(path.dirname(file), themeFile));
  const specifier = relative.startsWith(".") ? relative : `./${relative}`;
  const css = await readFile(file, "utf8");
  if (css.includes(specifier)) return;
  await writeFile(file, css.replace(TAILWIND_IMPORT, (line) => `${line}\n@import "${specifier}";`));
  log.done(`Theme imported in ${toPosix(path.relative(cwd, file))}`);
}
