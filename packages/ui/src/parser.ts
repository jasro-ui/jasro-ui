import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

import { CliError } from "./log.ts";

/** A node of the syntax tree in the ESTree format. */
export interface Node {
  type: string;
  start: number;
  end: number;
  // Every kind of node has fields of its own, and describing them all would take a package.
  // oxlint-disable-next-line typescript/no-explicit-any
  [field: string]: any;
}

/** Returns the program, or undefined when the file has a syntax error. */
export type Parse = (file: string, code: string) => Node | undefined;

/** The parser of the project: Vite 8 brings one. This package stays without dependencies. */
export async function loadParser(cwd: string): Promise<Parse> {
  const require = createRequire(path.join(cwd, "package.json"));
  for (const name of ["vite", "oxc-parser"]) {
    try {
      // The entry for "import" is found from the folder of the package: vite has no entry for "require".
      const folder = path.dirname(require.resolve(`${name}/package.json`));
      const { exports, module, main } = require(`${name}/package.json`);
      const root = exports?.["."] ?? {};
      const entry = typeof root === "string" ? root : (root.import?.default ?? root.import ?? root.default ?? module ?? main);
      const { parseSync } = await import(pathToFileURL(path.join(folder, entry)).href);
      if (typeof parseSync !== "function") continue;
      return (file, code) => {
        const { program, errors } = parseSync(path.basename(file), code);
        return errors.length > 0 ? undefined : program;
      };
    } catch {
      // Not installed: the next one.
    }
  }
  throw new CliError("This needs Vite 8 or newer in the project. Without it install the parser: npm install -D oxc-parser");
}

export function children(node: Node): Node[] {
  return Object.values(node)
    .flat()
    .filter((value): value is Node => typeof value === "object" && value !== null && typeof value.type === "string");
}

/** Goes through the tree from the top. Return false to skip what is inside. */
export function walk(node: Node, visit: (node: Node, parent: Node | undefined) => boolean | void, parent?: Node): void {
  if (visit(node, parent) === false) return;
  for (const child of children(node)) walk(child, visit, node);
}
