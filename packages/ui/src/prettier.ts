import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

export type Format = (file: string, text: string) => Promise<string>;

/** The Prettier of the project, if it has one: a formatted file differs from ours in almost every line. */
export async function projectFormatter(cwd: string): Promise<Format | undefined> {
  try {
    const entry = createRequire(path.join(cwd, "package.json")).resolve("prettier");
    const loaded = await import(pathToFileURL(entry).href);
    const prettier = loaded.default ?? loaded;
    return async (file, text) => {
      const config = await prettier.resolveConfig(file, { editorconfig: true });
      return prettier.format(text, { ...config, filepath: file });
    };
  } catch {
    return undefined;
  }
}
