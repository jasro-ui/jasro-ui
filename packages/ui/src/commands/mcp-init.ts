import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";
import { createInterface } from "node:readline/promises";

import { CliError, log } from "../log.ts";

const SERVER = { command: "npx", args: ["-y", "jasro-ui@latest", "mcp"] };

interface Client {
  title: string;
  /** Relative to the project. Codex has one file for all projects. */
  file: string;
  /** The key of the servers in a JSON file. Codex uses TOML and has none. */
  key?: string;
  next: string;
}

const CLIENTS: Record<string, Client> = {
  claude: { title: "Claude Code", file: ".mcp.json", key: "mcpServers", next: "Restart Claude Code and allow the jasro server." },
  cursor: { title: "Cursor", file: ".cursor/mcp.json", key: "mcpServers", next: "Turn jasro on in the MCP settings of Cursor." },
  vscode: { title: "VS Code", file: ".vscode/mcp.json", key: "servers", next: "Open .vscode/mcp.json and press Start over jasro." },
  codex: { title: "Codex", file: "config.toml", next: "Restart Codex." },
};

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** Adds the Jasro server to the settings of an AI tool. Other servers in the file stay as they are. */
export async function mcpInit({ cwd, client }: { cwd: string; client?: string | undefined }): Promise<void> {
  const name = client ?? (await ask());
  const chosen = Object.hasOwn(CLIENTS, name) ? CLIENTS[name] : undefined;
  if (!chosen) {
    throw new CliError(`Unknown client "${name}". Choose one of: ${Object.keys(CLIENTS).join(", ")}`);
  }

  const { title, key, next } = chosen;
  const file = key
    ? path.join(cwd, chosen.file)
    : path.join(process.env.CODEX_HOME || path.join(homedir(), ".codex"), chosen.file);
  const old = existsSync(file) ? await readFile(file, "utf8") : "";
  const text = key ? addToJson(old, key, file) : addToToml(old);

  if (text === old) {
    log.skip(`${title} already has the jasro server: ${file}`);
    return;
  }
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, text);
  log.done(`${title}: ${file}`);
  log.info(`\n${next}\nThen ask, for example: "Add a login page from Jasro"`);
}

async function ask(): Promise<string> {
  const names = Object.keys(CLIENTS);
  if (!process.stdin.isTTY) {
    throw new CliError(`Say which client to set up: npx jasro-ui mcp init --client ${names.join("|")}`);
  }
  names.forEach((name, index) => log.info(`  ${index + 1}. ${CLIENTS[name]?.title}`));
  const prompt = createInterface({ input: process.stdin, output: process.stdout });
  try {
    const answer = (await prompt.question("Which one do you use? (1) ")).trim().toLowerCase() || "1";
    return names[Number(answer) - 1] ?? answer;
  } finally {
    prompt.close();
  }
}

function addToJson(old: string, key: string, file: string): string {
  let config: unknown = {};
  // Windows editors may put a mark at the start of a file, JSON.parse does not accept it.
  const source = old.replace(/^\uFEFF/, "");
  if (source.trim()) {
    try {
      config = JSON.parse(source);
    } catch {
      config = undefined;
    }
  }
  const servers = isObject(config) ? (config[key] ?? {}) : undefined;
  if (!isObject(config) || !isObject(servers)) {
    // Comments are allowed there, and writing the file again would lose them.
    throw new CliError(
      `Could not read ${file}, so it is left as is. Add this to "${key}" yourself:\n"jasro": ${JSON.stringify(SERVER)}`,
    );
  }
  if (JSON.stringify(servers.jasro) === JSON.stringify(SERVER)) return old;
  return `${JSON.stringify({ ...config, [key]: { ...servers, jasro: SERVER } }, null, 2)}\n`;
}

function addToToml(old: string): string {
  if (/^\s*\[mcp_servers\.(jasro|"jasro")\]/m.test(old)) return old;
  const section = `[mcp_servers.jasro]\ncommand = "${SERVER.command}"\nargs = ${JSON.stringify(SERVER.args)}\n`;
  return old.trim() ? `${old.trimEnd()}\n\n${section}` : section;
}
