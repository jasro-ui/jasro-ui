import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { readConfig } from "../config.ts";
import { listFiles } from "../files.ts";
import { CliError } from "../log.ts";
import { placesOf } from "../place.ts";
import { findTailwindCss, viteConfig } from "../project.ts";

/** Only what is used here: the types of Vite would be a dependency. */
interface ViteServer {
  middlewares: { use(handler: (request: { url?: string }, response: Response, next: (error?: unknown) => void) => void): void };
  transformIndexHtml(url: string, html: string): Promise<string>;
  listen(): Promise<ViteServer>;
  close(): Promise<void>;
  httpServer: { address(): { port: number } | string | null } | null;
}
interface Response {
  setHeader(name: string, value: string): void;
  end(text: string): void;
}

export interface Story {
  /** button, login-01 */
  name: string;
  file: string;
  isBlock: boolean;
}

/** Components of the project, each with its example if there is one: button.preview.tsx. */
export async function findStories(cwd: string): Promise<Story[]> {
  const { components, blocks } = placesOf(cwd, await readConfig(cwd));
  const lists = await Promise.all([components, blocks].map((folder) => listFiles(folder, /\.[jt]sx$/).catch(() => [])));
  // One folder can be inside the other.
  const all = [...new Set(lists.flat())];
  // Parts of a block lie in a folder with its name. They do not work without it.
  const names = new Set(all.map((file) => file.replace(/\.\w+$/, "")));
  const isPart = (file: string) => names.has(path.dirname(file));
  const examples = new Set(all.filter((file) => /\.preview\.\w+$/.test(file)));
  return all
    .filter((file) => !examples.has(file) && !isPart(file))
    .map((file) => ({
      name: path.basename(file).replace(/\.\w+$/, ""),
      file: [...examples].find((example) => example.replace(/\.preview\.\w+$/, "") === file.replace(/\.\w+$/, "")) ?? file,
      isBlock: path.dirname(file) !== components,
    }));
}

const PAGE = "/__jasro/";
const CLIENT = "virtual:jasro-preview/";

export const storyUrl = (name: string) => `${PAGE}${name}`;

/** Runs the project with one more page: a component alone, without the application around it. */
export async function startServer(cwd: string, stories: Story[], isOpenToNetwork: boolean): Promise<{ port: number; close(): Promise<void> }> {
  if (!viteConfig(cwd)) throw new CliError("This works in projects with Vite for now");
  const css = await findTailwindCss(cwd);
  const root = createRequire(path.join(cwd, "package.json"));
  let createServer: (config: object) => Promise<ViteServer>;
  try {
    const folder = path.dirname(root.resolve("vite/package.json"));
    ({ createServer } = await import(pathToFileURL(path.join(folder, "dist/node/index.js")).href));
  } catch {
    throw new CliError("Vite is not installed. Install the packages of the project first");
  }

  const plugin = {
    name: "jasro-preview",
    resolveId: (id: string) => (id.startsWith(CLIENT) ? `\0${id}` : undefined),
    async load(id: string) {
      if (!id.startsWith(`\0${CLIENT}`)) return undefined;
      const story = stories.find(({ name }) => name === id.slice(CLIENT.length + 1));
      if (!story) return undefined;
      const client = await readFile(fileURLToPath(new URL("./client.js", import.meta.url)), "utf8");
      // From the root of the project: a Windows path with a drive is not an address.
      const url = (file: string) => JSON.stringify(`/${path.relative(cwd, file).split(path.sep).join("/")}`);
      return [
        css ? `import ${url(css)};` : "",
        `import * as story from ${url(story.file)};`,
        client,
        `show(story, ${JSON.stringify(story.name)}, ${story.isBlock});`,
      ].join("\n");
    },
    configureServer(server: ViteServer) {
      server.middlewares.use((request, response, next) => {
        const name = (request.url ?? "").split("?")[0]?.replace(PAGE, "") ?? "";
        if (!request.url?.startsWith(PAGE) || !stories.some((story) => story.name === name)) return next();
        const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${name}</title>
  </head>
  <body>
    <div id="jasro-preview"></div>
    <script type="module" src="/@id/__x00__${CLIENT}${name}"></script>
  </body>
</html>`;
        server
          .transformIndexHtml(request.url, html)
          .then((page) => {
            response.setHeader("Content-Type", "text/html");
            response.end(page);
          })
          .catch(next);
      });
    },
  };

  const server = await createServer({
    root: cwd,
    logLevel: "error",
    clearScreen: false,
    plugins: [plugin],
    server: { host: isOpenToNetwork ? true : "127.0.0.1", port: 5199, open: false, forwardConsole: false },
    // All packages are found before the first page, or it would reload in the middle.
    optimizeDeps: { include: ["react", "react-dom/client"], entries: ["index.html", ...stories.map(({ file }) => path.relative(cwd, file).split(path.sep).join("/"))] },
  });
  await server.listen();
  const address = server.httpServer?.address();
  if (typeof address !== "object" || !address) throw new CliError("Could not start the server");
  return { port: address.port, close: () => server.close() };
}
