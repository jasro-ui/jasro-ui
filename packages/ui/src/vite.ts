import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { isGroup, setClass } from "./inspect/classes.ts";
import { describe, EditError, editClasses, editText, mark } from "./inspect/source.ts";
import { loadParser, type Parse } from "./parser.ts";

const CLIENT = "virtual:jasro-inspect";

/** The part of the Vite server this plugin uses. The types of Vite would be a dependency. */
interface Server {
  ws: { on(event: string, listener: (data: never, client: { send(event: string, data: unknown): void }) => void): unknown };
}

interface Request {
  id: number;
  type: "describe" | "class" | "classes" | "text" | "undo";
  at?: string;
  group?: string;
  value?: string;
}

/**
 * Hold Alt and click an element of the page to change its color, size or text. The change is written
 * into the code of the component. Works only in development, a built site has nothing of it.
 */
export function jasroInspect() {
  let root = "";
  let parse: Parse;
  /** Only files that came through here may be changed: the page cannot name any other. */
  const files = new Map<string, string>();
  const history: { file: string; before: string; after: string }[] = [];

  async function answer({ type, at = "", group, value }: Request): Promise<unknown> {
    if (type === "undo") {
      const last = history.pop();
      if (!last) throw new EditError("Nothing to undo");
      if ((await readFile(last.file, "utf8")) !== last.after) throw new EditError("The file was changed after that, undo it in the editor");
      await writeFile(last.file, last.before);
      return { undo: history.length };
    }

    const [, name = "", position] = /^(.+):(\d+)$/.exec(at) ?? [];
    const file = files.get(name);
    if (!file) throw new EditError("This element is not from the files of the project");
    const start = Number(position);
    const before = await readFile(file, "utf8");
    let after = before;
    if (type === "class" && isGroup(group) && /^[^\s"'`\\{}<>]*$/.test(value ?? "")) {
      after = editClasses(before, name, start, parse, (old) => setClass(old, group, value ?? ""));
    } else if (type === "classes" && typeof value === "string") {
      after = editClasses(before, name, start, parse, () => value.trim().replace(/\s+/g, " "));
    } else if (type === "text" && typeof value === "string") {
      after = editText(before, name, start, parse, value);
    }
    if (after !== before) {
      if (!parse(name, after)) throw new EditError("This would break the file");
      history.push({ file, before, after });
      await writeFile(file, after);
    }
    return { ...describe(after, name, start, parse), file: name, undo: history.length };
  }

  return {
    name: "jasro-inspect",
    apply: "serve" as const,
    enforce: "pre" as const,

    async configResolved(config: { root: string }) {
      root = config.root;
      parse = await loadParser(root);
    },

    resolveId(id: string) {
      return id === CLIENT ? `\0${CLIENT}` : undefined;
    },

    // In "load" and not in "transform": positions must be those of the file on the disk, before other plugins.
    async load(id: string, options?: { ssr?: boolean }) {
      if (id === `\0${CLIENT}`) return readFile(fileURLToPath(new URL("./inspect/client.js", import.meta.url)), "utf8");
      const [file = "", query] = id.split("?");
      const name = path.relative(root, file).split(path.sep).join("/");
      const isOurs = /\.[jt]sx$/.test(file) && !name.startsWith("..") && !path.isAbsolute(name) && !name.includes("node_modules/");
      if (!isOurs || /(?:^|&)(?:raw|url|worker)\b/.test(query ?? "")) return undefined;
      const code = mark(await readFile(file, "utf8"), name, parse);
      if (code === undefined) return undefined;
      files.set(name, file);
      return options?.ssr ? code : `${code}\nimport "${CLIENT}";\n`;
    },

    configureServer(server: Server) {
      // One after another: two quick changes of one file must not lose each other.
      let queue: Promise<void> = Promise.resolve();
      server.ws.on("jasro:ask", (data, client) => {
        const request = data as Request;
        queue = queue.then(async () => {
          try {
            client.send("jasro:answer", { id: request.id, result: await answer(request) });
          } catch (error) {
            const message = error instanceof EditError ? error.message : `Could not do it: ${String(error)}`;
            client.send("jasro:answer", { id: request.id, error: message });
          }
        });
      });
    },
  };
}
