import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

import { BUILTIN_REGISTRY, CONFIG_FILE, readConfig, type Config } from "../config.ts";
import { CliError } from "../log.ts";
import { getItem, listItems } from "../registry.ts";

// The Model Context Protocol over stdin and stdout: one JSON-RPC message per line. The official SDK
// would be many times bigger than this whole package, and three tools need only a few methods.
// https://modelcontextprotocol.io/specification

/** Clients of these versions open with "initialize" and do not repeat their version later. */
const LEGACY = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const MODERN = "2026-07-28";
const VERSION_KEY = "io.modelcontextprotocol/protocolVersion";

const INSTRUCTIONS = `Jasro is a library of React components and ready blocks (login, charts, tables, shop and more) for Tailwind CSS 4. Their code is copied into the user's project.
When the user needs a piece of an interface, first use "search", then "add" what fits, and import it from the folder that "add" names. A block shows example data: pass the user's data in props. Use "get_code" to see the props before writing code. Change the copied files freely, they belong to the user.`;

const names = {
  type: "array",
  items: { type: "string" },
  minItems: 1,
  description: 'Names from "search", for example ["button", "login-01"]',
};
const project = {
  type: "string",
  description: "Folder of the project with package.json, if it is not the one the server runs in",
};

const TOOLS = [
  {
    name: "search",
    title: "Search components and blocks",
    description:
      "Finds Jasro components (button, dialog, chart) and blocks, which are ready parts of a page (login-01, table-02). Without a query returns everything.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: 'A few English words: "table with search"' },
        type: { type: "string", enum: ["component", "block"] },
      },
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_code",
    title: "Read the code",
    description:
      "Returns the source code of components or blocks with their props, the npm packages and the other components they need. Changes nothing.",
    inputSchema: { type: "object", properties: { names }, required: ["names"] },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "add",
    title: "Add to the project",
    description:
      "Copies components or blocks into the project together with everything they need and installs missing npm packages. The first time it also creates jasro.json and the theme. Keeps the files that already exist.",
    inputSchema: {
      type: "object",
      properties: {
        names,
        project,
        overwrite: {
          type: "boolean",
          description: "Replace files that already exist. Edits in them are lost, so ask the user first",
        },
      },
      required: ["names"],
    },
    annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: true },
  },
];

type Args = Record<string, unknown>;

/** Shown to the model as a problem it can fix, not as a broken server. */
class ToolError extends Error {}

/** The registry from the settings of the project, and before "init" the one inside the package. */
async function configOf(cwd: string): Promise<Config> {
  if (existsSync(path.join(cwd, CONFIG_FILE))) return readConfig(cwd);
  return { platform: "react", components: "", theme: "", registry: BUILTIN_REGISTRY };
}

function namesOf({ names }: Args): string[] {
  const ok = Array.isArray(names) && names.length > 0 && names.every((name) => typeof name === "string");
  if (!ok) throw new ToolError('"names" must be a list of names, for example ["button"]');
  // A name that looks like an option would change what the command does.
  const wrong = names.find((name) => !/^[a-z][a-z0-9-]*$/.test(name));
  if (wrong !== undefined) throw new ToolError(`"${wrong}" is not a valid component name`);
  return names;
}

async function search(cwd: string, { query, type }: Args): Promise<string> {
  const all = (await listItems(await configOf(cwd))).filter(
    (item) => (type !== "block" && type !== "component") || (item.type ?? "component") === type,
  );
  const words = String(query ?? "").toLowerCase().match(/[a-z0-9]{2,}/g) ?? [];
  const found = all
    .map((item) => {
      const name = item.name.toLowerCase();
      const text = item.description.toLowerCase();
      // "tables" finds "table" too. A word in the name says more than one in the description.
      const has = (place: string, word: string) => place.includes(word.replace(/s$/, ""));
      const score = words.reduce(
        (sum, word) => sum + (has(name, word) ? 3 : 0) + (has(text, word) ? 1 : 0),
        0,
      );
      return { item, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item);

  const list = (items: typeof all) =>
    items.map(({ name, description, type: kind }) => `- ${name} (${kind ?? "component"}): ${description}`).join("\n");
  if (words.length === 0) return list(all);
  if (found.length === 0) return `Nothing matches "${query}". Everything there is:\n${list(all)}`;
  return list(found.slice(0, 30));
}

async function getCode(cwd: string, args: Args): Promise<string> {
  const config = await configOf(cwd);
  const items = await Promise.all(namesOf(args).map((name) => getItem(config, name)));
  return items
    .map(({ name, description, dependencies, components, files }) =>
      [
        `# ${name}: ${description}`,
        `npm packages: ${dependencies.join(", ") || "none"}`,
        `Jasro components it needs: ${components.join(", ") || "none"}`,
        ...files.map((file) => `\n${file.path}\n\`\`\`tsx\n${file.content.trimEnd()}\n\`\`\``),
      ].join("\n"),
    )
    .join("\n\n");
}

/** Runs another command of this package. Its output must not get into our stdout: the client reads it. */
function run(cwd: string, args: string[]): Promise<string> {
  const cli = fileURLToPath(new URL("../index.js", import.meta.url));
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [cli, ...args, "--cwd", cwd], {
      stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, NO_COLOR: "1" },
      windowsHide: true,
    });
    let output = "";
    child.stdout.on("data", (part: Buffer) => (output += part));
    child.stderr.on("data", (part: Buffer) => (output += part));
    child.on("error", reject);
    child.on("close", (code) => (code === 0 ? resolve(output.trim()) : reject(new ToolError(output.trim()))));
  });
}

// One at a time: two at once would both set the project up and run npm in the same folder.
let last: Promise<unknown> = Promise.resolve();

function add(cwd: string, args: Args): Promise<string> {
  const next = last.then(() => copy(cwd, args));
  last = next.catch(() => {});
  return next;
}

async function copy(cwd: string, args: Args): Promise<string> {
  const list = namesOf(args);
  const root = path.resolve(cwd, typeof args.project === "string" ? args.project : ".");
  // A wrong name is found here, before anything is written.
  const config = await configOf(root);
  await Promise.all(list.map((name) => getItem(config, name)));

  const output = existsSync(path.join(root, CONFIG_FILE)) ? [] : [await run(root, ["init", "--yes", "--connect-only"])];
  output.push(await run(root, ["add", ...list, ...(args.overwrite === true ? ["--overwrite"] : [])]));
  const { components, blocks = `${components}/blocks` } = await readConfig(root);
  output.push(`Components are in ${components}, blocks are in ${blocks}.`);
  return output.join("\n\n");
}

const HANDLERS: Record<string, (cwd: string, args: Args) => Promise<string>> = { search, get_code: getCode, add };

interface Request {
  id?: string | number;
  method?: string;
  params?: { name?: string; arguments?: Args; protocolVersion?: string; _meta?: Record<string, unknown> };
}

class RpcError extends Error {
  code: number;
  data: unknown;
  constructor(code: number, message: string, data?: unknown) {
    super(message);
    this.code = code;
    this.data = data;
  }
}

async function answer(cwd: string, version: string, { method, params = {} }: Request): Promise<object> {
  const serverInfo = { name: "jasro", title: "Jasro", version };
  if (method === "initialize") {
    const asked = params.protocolVersion ?? "";
    return {
      protocolVersion: LEGACY.includes(asked) ? asked : LEGACY[0],
      capabilities: { tools: {} },
      serverInfo,
      instructions: INSTRUCTIONS,
    };
  }
  if (method === "ping") return {};

  const asked = params._meta?.[VERSION_KEY];
  if (asked !== undefined && asked !== MODERN) {
    throw new RpcError(-32022, "Unsupported protocol version", {
      supported: [MODERN, ...LEGACY],
      requested: asked,
    });
  }
  // Older clients ignore the fields they do not know.
  const complete = { resultType: "complete", _meta: { "io.modelcontextprotocol/serverInfo": serverInfo } };
  const cache = { ttlMs: 3_600_000, cacheScope: "public" };

  if (method === "server/discover") {
    return {
      ...complete,
      ...cache,
      supportedVersions: [MODERN, ...LEGACY],
      capabilities: { tools: {} },
      instructions: INSTRUCTIONS,
    };
  }
  if (method === "tools/list") return { ...complete, ...cache, tools: TOOLS };
  if (method === "tools/call") {
    const name = params.name ?? "";
    const handler = Object.hasOwn(HANDLERS, name) ? HANDLERS[name] : undefined;
    if (!handler) throw new RpcError(-32602, `Unknown tool: ${name}`);
    try {
      const text = await handler(cwd, params.arguments ?? {});
      return { ...complete, content: [{ type: "text", text }], isError: false };
    } catch (error) {
      if (!(error instanceof ToolError || error instanceof CliError)) throw error;
      return { ...complete, content: [{ type: "text", text: error.message }], isError: true };
    }
  }
  throw new RpcError(-32601, `Method not found: ${method}`);
}

/** Answers until the client closes stdin. */
export async function mcp({ cwd, version }: { cwd: string; version: string }): Promise<void> {
  const send = (message: object) => process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", ...message })}\n`);
  if (process.stdin.isTTY) {
    console.error("The Jasro MCP server is waiting for an AI client. How to connect one: https://jasro.vercel.app/docs/mcp");
  }

  for await (const line of createInterface({ input: process.stdin })) {
    if (!line.trim()) continue;
    let request: Request;
    try {
      request = JSON.parse(line);
    } catch {
      send({ id: null, error: { code: -32700, message: "Not valid JSON" } });
      continue;
    }
    const { id } = request ?? {};
    // Notifications have no id and wait for no answer.
    if (id === undefined || id === null) continue;
    // Not awaited: a long "add" does not hold up the next request.
    answer(cwd, version, request).then(
      (result) => send({ id, result }),
      (error: unknown) => {
        const { code = -32603, data } = error instanceof RpcError ? error : {};
        send({ id, error: { code, message: error instanceof Error ? error.message : String(error), data } });
      },
    );
  }
}
