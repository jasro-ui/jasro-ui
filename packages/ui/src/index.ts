#!/usr/bin/env node
import path from "node:path";
import { parseArgs } from "node:util";

import { add } from "./commands/add.ts";
import { init } from "./commands/init.ts";
import { mcp } from "./commands/mcp.ts";
import { mcpInit } from "./commands/mcp-init.ts";
import { update } from "./commands/update.ts";
import { CliError, log } from "./log.ts";
import { VERSION } from "./version.ts";

const HELP = `jasro - UI components you copy into your project and own

Usage
  npx jasro-ui init                 set up jasro, in an empty folder create a new project
  npx jasro-ui add <name...>        copy components and blocks into this project
  npx jasro-ui add                  list available components and blocks
  npx jasro-ui@latest update        bring new versions here and keep your changes
  npx jasro-ui@latest update <name...>
  npx jasro-ui mcp init             connect Claude Code, Cursor, VS Code or Codex to jasro
  npx jasro-ui mcp                  the server itself, AI tools start it on their own

Options
  -y, --yes          accept defaults, ask nothing
  -f, --force        init: replace an existing jasro.json and theme
      --connect-only init: create no project and install nothing
      --overwrite    add: replace component files that already exist
      --registry     init: folder or https URL to load components from
      --client       mcp init: claude, cursor, vscode or codex
      --cwd          project folder (default: current folder)
  -v, --version
  -h, --help`;

async function main(): Promise<void> {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      yes: { type: "boolean", short: "y", default: false },
      force: { type: "boolean", short: "f", default: false },
      overwrite: { type: "boolean", default: false },
      "connect-only": { type: "boolean", default: false },
      registry: { type: "string" },
      client: { type: "string" },
      cwd: { type: "string", default: "." },
      version: { type: "boolean", short: "v", default: false },
      help: { type: "boolean", short: "h", default: false },
    },
  });
  const [command, ...names] = positionals;
  const cwd = path.resolve(values.cwd);

  if (values.version) {
    console.log(VERSION);
  } else if (values.help || !command) {
    console.log(HELP);
  } else if (command === "init") {
    await init({
      cwd,
      yes: values.yes,
      force: values.force,
      connectOnly: values["connect-only"],
      registry: values.registry,
    });
  } else if (command === "add") {
    await add({ cwd, names, overwrite: values.overwrite });
  } else if (command === "update") {
    await update({ cwd, names, yes: values.yes });
  } else if (command === "mcp" && names[0] === "init") {
    await mcpInit({ cwd, client: values.client });
  } else if (command === "mcp" && names.length === 0) {
    await mcp({ cwd, version: VERSION });
  } else {
    throw new CliError(`Unknown command "${command}". Run: npx jasro-ui --help`);
  }
}

main().catch((error: unknown) => {
  const known =
    error instanceof CliError ||
    (error instanceof Error && String((error as NodeJS.ErrnoException).code).startsWith("ERR_PARSE_ARGS"));
  log.error(known ? (error as Error).message : error instanceof Error ? (error.stack ?? error.message) : String(error));
  process.exitCode = 1;
});
