import { readdir, stat } from "node:fs/promises";
import path from "node:path";

import { SKIP } from "./project.ts";

// Written by programs, or not a part of the interface.
const NOT_CHECKED = /\.(?:gen|min|test|spec|config|d)\.\w+$/;

/** Files of the project that people write, in all folders. */
export async function listFiles(target: string, names: RegExp): Promise<string[]> {
  if ((await stat(target)).isFile()) return [target];
  const entries = await readdir(target, { withFileTypes: true });
  const lists = await Promise.all(
    entries.map((entry) => {
      const full = path.join(target, entry.name);
      if (entry.isDirectory()) {
        const isSkipped = entry.name.startsWith(".") || SKIP.has(entry.name) || ["coverage", "public"].includes(entry.name);
        return isSkipped ? [] : listFiles(full, names);
      }
      return entry.isFile() && names.test(entry.name) && !NOT_CHECKED.test(entry.name) ? [full] : [];
    }),
  );
  return lists.flat().sort();
}
