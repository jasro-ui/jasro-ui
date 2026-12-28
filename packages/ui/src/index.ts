#!/usr/bin/env node
import { readFileSync } from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";

import { add } from "./commands/add.ts";
import { init } from "./commands/init.ts";
import { CliError, log } from "./log.ts";

const HELP = `jasro - UI components you copy into your project and own

Usage
  npx jasro-ui init                 set up jasro in this project
  npx jasro-ui add <name...>        copy components and blocks into this project
  npx jasro-ui add                  list available components and blocks

Options
  -y, --yes          accept defaults, ask nothing
  -f, --force        init: replace an existing jasro.json and theme
      --overwrite    add: replace component files that already exist
      --registry     init: folder or https URL to load components from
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
      registry: { type: "string" },
      cwd: { type: "string", default: "." },
      version: { type: "boolean", short: "v", default: false },
      help: { type: "boolean", short: "h", default: false },
    },
  });
  const [command, ...names] = positionals;
  const cwd = path.resolve(values.cwd);

  if (values.version) {
    const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
    console.log(pkg.version);
  } else if (values.help || !command) {
    console.log(HELP);
  } else if (command === "init") {
    await init({ cwd, yes: values.yes, force: values.force, registry: values.registry });
  } else if (command === "add") {
    await add({ cwd, names, overwrite: values.overwrite });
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
