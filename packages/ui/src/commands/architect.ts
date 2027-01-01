import { existsSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { createInterface } from "node:readline/promises";

import { makePlan, type Step } from "../architect/plan.ts";
import type { Files } from "../architect/module.ts";
import { CONFIG_FILE, readConfig, resolveInside } from "../config.ts";
import { listFiles } from "../files.ts";
import { CliError, log } from "../log.ts";
import { loadParser } from "../parser.ts";
import { placesOf } from "../place.ts";
import { projectFormatter } from "../prettier.ts";

interface ArchitectOptions {
  cwd: string;
  paths: string[];
  /** Numbers from the plan, "1,3", or "all". Without it the command asks. */
  apply: string | undefined;
}

/** Shows how to put the code of the project in order and does what the user chooses. */
export async function architect({ cwd, paths, apply }: ArchitectOptions): Promise<void> {
  const parse = await loadParser(cwd);
  const shown = (file: string) => path.relative(cwd, file).split(path.sep).join("/");
  // Components of the library are updated by "update", so their files must stay as they are.
  const isLibrary = existsSync(path.join(cwd, CONFIG_FILE)) ? await libraryFiles(cwd) : () => false;

  const read = async (): Promise<Files> => {
    const all = (await listFiles(cwd, /\.[jt]sx?$/)).filter((file) => !isLibrary(file)).map(shown);
    return new Map(await Promise.all(all.map(async (file) => [file, await readFile(path.join(cwd, file), "utf8")] as const)));
  };
  const before = await read();
  // Windows line ends are put back when a file is written.
  const crlf = new Set([...before].filter(([, code]) => code.includes("\r\n")).map(([file]) => file));
  const files: Files = new Map([...before].map(([file, code]) => [file, code.replaceAll("\r\n", "\n")]));
  const aliases = await readAliases(cwd);

  const wanted = paths.map((item) => shown(resolveInside(cwd, item)));
  const isWanted = (step: Step) =>
    wanted.length === 0 || step.details.some((line) => wanted.some((item) => line.split(/ → |, /).some((file) => file === item || file.startsWith(`${item}/`))));
  const plan = makePlan(files, parse, aliases);
  const steps = plan.steps.filter(isWanted);

  if (steps.length > 0) log.info("What can be better:\n");
  for (const [index, { title, details }] of steps.entries()) {
    log.info(`${String(index + 1).padStart(3)}. ${title}`);
    for (const line of details) log.info(`     ${line}`);
  }
  const notes = plan.notes.filter((note) => wanted.length === 0 || wanted.some((item) => note.startsWith(item)));
  if (notes.length > 0) {
    log.info(`${steps.length > 0 ? "\n" : ""}Better to do by hand or with an AI:\n`);
    for (const note of notes) log.info(`  -  ${note}`);
  }
  if (steps.length === 0) {
    if (notes.length === 0) log.done(`${files.size} files checked, nothing to improve`);
    return;
  }

  const chosen = await choose(steps, apply);
  if (chosen.length === 0) return;

  // Every step moves code, so after it the plan is made again and the next one is found by its key.
  const next: Files = new Map(files);
  let done = 0;
  for (const { key, title } of chosen) {
    const step = makePlan(next, parse, aliases, { keys: new Set(chosen.map((item) => item.key)), sizes: plan.sizes }).steps.find((item) => item.key === key);
    if (!step) {
      log.skip(`${title}: another change has already covered it`);
      continue;
    }
    const changes = step.apply();
    const broken = [...changes].find(([file, code]) => code !== null && !parse(file, code));
    if (broken) {
      log.skip(`${title}: could not do it safely, left as is`);
      continue;
    }
    for (const [file, code] of changes) {
      if (code === null) next.delete(file);
      else next.set(file, code);
    }
    log.done(title);
    done++;
  }
  if (done === 0) return;

  const format = await projectFormatter(cwd);
  for (const file of files.keys()) if (!next.has(file)) await rm(path.join(cwd, file));
  for (const [file, code] of next) {
    if (files.get(file) === code) continue;
    const target = resolveInside(cwd, file);
    const text = format ? await format(target, code).catch(() => code) : code;
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, crlf.has(file) || (!files.has(file) && crlf.size > files.size / 2) ? text.replaceAll("\n", "\r\n") : text);
  }
  log.info("\nReady. Look through the changes and run the type check before you commit them.");
}

/** All the folder of components, and in a folder of blocks of its own only ours: people keep their files there too. */
async function libraryFiles(cwd: string): Promise<(file: string) => boolean> {
  const config = await readConfig(cwd);
  const places = placesOf(cwd, config);
  const ours = new Set(Object.keys(config.versions ?? {}).map((key) => places.target(key)));
  return (file) => file.startsWith(`${places.components}${path.sep}`) || ours.has(file);
}

async function choose(steps: Step[], apply: string | undefined): Promise<Step[]> {
  let answer = apply;
  if (answer === undefined) {
    if (!process.stdin.isTTY) {
      log.info("\nNothing was changed. To do it: npx jasro-ui architect --apply 1,2 or --apply all");
      return [];
    }
    log.info("\nCommit your work first: then git shows what changed and can take it back.");
    const prompt = createInterface({ input: process.stdin, output: process.stdout });
    try {
      answer = await prompt.question("What to do? Numbers like 1,3, all, or Enter for nothing: ");
    } finally {
      prompt.close();
    }
  }
  const text = answer.trim().toLowerCase();
  if (text === "") {
    log.info("Nothing was changed.");
    return [];
  }
  if (text === "all") return steps;
  const numbers = [...new Set(text.split(/[\s,]+/).filter(Boolean).map(Number))].sort((a, b) => a - b);
  const wrong = numbers.some((number) => !Number.isInteger(number) || !steps[number - 1]);
  if (wrong) throw new CliError(`Choose numbers from 1 to ${steps.length}, or "all"`);
  return numbers.flatMap((number) => steps[number - 1] ?? []);
}

/** "@/*": ["./src/*"] from tsconfig.json. Its comments are not JSON, so only this part is read. */
async function readAliases(cwd: string): Promise<[string, string][]> {
  const result: [string, string][] = [];
  for (const name of ["tsconfig.json", "tsconfig.app.json", "jsconfig.json"]) {
    const file = path.join(cwd, name);
    if (!existsSync(file)) continue;
    const text = await readFile(file, "utf8");
    const base = /"baseUrl"\s*:\s*"([^"]*)"/.exec(text)?.[1] ?? ".";
    for (const [, alias = "", folder = ""] of text.matchAll(/"([^"*]+)\*"\s*:\s*\[\s*"([^"*]+)\*"/g)) {
      result.push([alias, path.posix.join(base, folder)]);
    }
  }
  return result;
}
