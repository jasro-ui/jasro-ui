#!/usr/bin/env node
import path from "node:path";
import { parseArgs } from "node:util";

import { add } from "./commands/add.ts";
import { architect } from "./commands/architect.ts";
import { doctor } from "./commands/doctor.ts";
import { init } from "./commands/init.ts";
import { inspect } from "./commands/inspect.ts";
import { mcp } from "./commands/mcp.ts";
import { mcpInit } from "./commands/mcp-init.ts";
import { snap } from "./commands/snap.ts";
import { update } from "./commands/update.ts";
import { preview } from "./commands/preview.ts";
import { CliError, log } from "./log.ts";
import { countAdded, tellAboutUsage } from "./usage.ts";
import { VERSION } from "./version.ts";

const HELP = `jasro - UI components you copy into your project and own

Usage
  npx jasro-ui init                 set up jasro, in an empty folder create a new project
  npx jasro-ui add <name...>        copy components and blocks into this project
  npx jasro-ui add                  list available components and blocks
  npx jasro-ui@latest update        bring new versions here and keep your changes
  npx jasro-ui@latest update <name...>
  npx jasro-ui doctor [path...]     check colors, spacing, contrast and accessibility
  npx jasro-ui architect [path...]  split big components, join repeated markup
  npx jasro-ui inspect              change components by clicking them in the running project
  npx jasro-ui preview [name]       open the whole project or one component on a phone
  npx jasro-ui snap [name...]       take pictures of components and compare with the last ones
  npx jasro-ui mcp init             connect Claude Code, Cursor, VS Code or Codex to jasro
  npx jasro-ui mcp                  the server itself, AI tools start it on their own

Options
  -y, --yes          accept defaults, ask nothing
  -f, --force        init: replace an existing jasro.json and theme
      --connect-only init: create no project and install nothing
      --overwrite    add: replace component files that already exist
      --fix          doctor: fix what can be fixed without you
      --apply        architect: numbers from the plan, like 1,3, or all
      --update       snap: the way it looks now is right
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
      apply: { type: "string" },
      update: { type: "boolean", default: false },
      fix: { type: "boolean", default: false },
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
    await tellAboutUsage(cwd);
  } else if (command === "add") {
    await countAdded(cwd, await add({ cwd, names, overwrite: values.overwrite }));
  } else if (command === "update") {
    await update({ cwd, names, yes: values.yes });
  } else if (command === "doctor") {
    await doctor({ cwd, paths: names, fix: values.fix });
  } else if (command === "architect") {
    await architect({ cwd, paths: names, apply: values.apply });
  } else if (command === "inspect") {
    await inspect({ cwd, yes: values.yes });
  } else if (command === "preview") {
    await preview({ cwd, names });
  } else if (command === "snap") {
    await snap({ cwd, names, update: values.update });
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
