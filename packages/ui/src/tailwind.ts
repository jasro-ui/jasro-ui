import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { findTailwindCss, viteConfig } from "./project.ts";

export interface TailwindSetup {
  packages: string[];
  /** The files that change, with their new text. */
  files: { path: string; content: string }[];
}

const first = (cwd: string, files: string[]) => files.find((file) => existsSync(path.join(cwd, file)));

/** What it takes to add Tailwind 4 to a Vite or Next.js project. Undefined: it has to be done by hand. */
export async function planTailwind(cwd: string, installed: Set<string>): Promise<TailwindSetup | undefined> {
  const next = installed.has("next");
  const files: TailwindSetup["files"] = [];

  if (next) {
    // A config of its own means other plugins are at work there: better not to touch it.
    if (["js", "cjs", "mjs", "ts"].some((ext) => existsSync(path.join(cwd, `postcss.config.${ext}`)))) return undefined;
    files.push({
      path: "postcss.config.mjs",
      content: `const config = {\n  plugins: { "@tailwindcss/postcss": {} },\n};\n\nexport default config;\n`,
    });
  } else {
    const config = viteConfig(cwd);
    if (!config) return undefined;
    const content = addVitePlugin(await readFile(path.join(cwd, config), "utf8"), "tailwindcss", "@tailwindcss/vite", "tailwindcss()");
    if (!content) return undefined;
    files.push({ path: config, content });
  }

  if (!(await findTailwindCss(cwd))) {
    const css = next
      ? first(cwd, ["app/globals.css", "src/app/globals.css", "styles/globals.css", "src/styles/globals.css"])
      : first(cwd, ["src/index.css", "src/main.css", "src/style.css", "src/styles.css", "src/App.css"]);
    if (!css) return undefined;
    const old = await readFile(path.join(cwd, css), "utf8");
    files.push({ path: css, content: `@import "tailwindcss";\n\n${old.replace(/^\uFEFF/, "")}` });
  }

  return { packages: ["tailwindcss", next ? "@tailwindcss/postcss" : "@tailwindcss/vite"], files };
}

export async function applyTailwind(cwd: string, { files }: TailwindSetup): Promise<void> {
  for (const file of files) await writeFile(path.join(cwd, file.path), file.content);
}

/** Adds the plugin to a Vite config written the usual way, and gives up on any other. */
export function addVitePlugin(source: string, imported: string, from: string, plugin: string): string | undefined {
  if (source.includes(from)) return source;
  const importLine = /^import\s.*?(["'])[^"']+\1(;?)[ \t]*$/m.exec(source);
  // Plugins of plugins sit deeper, so the list we need is the one closest to the left edge.
  const lists = [...source.matchAll(/^([ \t]*)(?:[^\s/*].*?)?\bplugins:[ \t]*\[/gm)];
  const list = lists.sort((a, b) => (a[1] ?? "").length - (b[1] ?? "").length)[0];
  if (!importLine || !list) return undefined;

  const quote = importLine[1];
  const end = list.index + list[0].length;
  const rest = source.slice(end);
  const indent = /^[ \t]*\r?\n([ \t]*)/.exec(rest);
  const call = indent ? `${indent[0]}${plugin},${rest}` : /^\s*\]/.test(rest) ? `${plugin}${rest}` : `${plugin}, ${rest}`;
  const line = `import ${imported} from ${quote}${from}${quote}${importLine[2]}\n`;
  return `${source.slice(0, importLine.index)}${line}${source.slice(importLine.index, end)}${call}`;
}
