import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { readConfig, resolveInside } from "../config.ts";
import { checkAccessibility } from "../doctor/accessibility.ts";
import { checkClasses, checkValues } from "../doctor/classes.ts";
import { applyEdits, hideComments, ignored, type Problem } from "../doctor/problem.ts";
import { checkTheme, readTheme } from "../doctor/theme.ts";
import { listFiles } from "../files.ts";
import { CliError, log } from "../log.ts";

interface DoctorOptions {
  cwd: string;
  /** Files and folders to check, by default the whole project. */
  paths: string[];
  fix: boolean;
}

const CHECKED = /\.(?:[jt]sx?|css|html)$/;

/** Looks for what breaks the design system: foreign colors and spacing, poor contrast, accessibility. */
export async function doctor({ cwd, paths, fix }: DoctorOptions): Promise<void> {
  const config = await readConfig(cwd);
  const themeFile = resolveInside(cwd, config.theme);
  if (!existsSync(themeFile)) throw new CliError(`Theme file ${config.theme} not found. Fix "theme" in jasro.json`);

  const targets = paths.map((item) => (path.resolve(cwd, item) === cwd ? cwd : resolveInside(cwd, item)));
  const missing = targets.find((target) => !existsSync(target));
  if (missing) throw new CliError(`${path.relative(cwd, missing)} not found`);
  const all = await listFiles(cwd, CHECKED);
  const wanted = targets.length > 0 ? new Set((await Promise.all(targets.map((target) => listFiles(target, CHECKED)))).flat()) : new Set([...all, themeFile]);

  const texts = new Map<string, string>();
  await Promise.all([...new Set([...all, ...wanted, themeFile])].map(async (file) => texts.set(file, await readFile(file, "utf8"))));
  const files = [...wanted].sort();
  const before = new Map(texts);

  const own = new Set(
    [...texts].flatMap(([file, text]) =>
      file.endsWith(".css") ? [...hideComments(text).matchAll(/--color-([\w-]+)\s*:/g)].map((match) => match[1] ?? "") : [],
    ),
  );
  let unread: string[] = [];

  const check = (file: string): Problem[] => {
    const text = texts.get(file) ?? "";
    let problems: Problem[];
    if (file === themeFile) {
      const theme = checkTheme(text);
      unread = theme.unread;
      problems = theme.problems;
    } else if (file.endsWith(".css")) {
      problems = checkValues(text, true);
    } else {
      const schemes = readTheme(texts.get(themeFile) ?? "");
      problems = [
        ...checkClasses(text, { schemes, own }),
        ...checkAccessibility(text),
        ...(file.endsWith(".html") ? [] : checkValues(text, false)),
      ];
    }
    const isIgnored = ignored(text);
    return problems.filter((problem) => !isIgnored(problem.index)).sort((a, b) => a.index - b.index);
  };

  const show = (file: string, problems: Problem[], text: string) => {
    log.info(`\n${path.relative(cwd, file).split(path.sep).join("/")}`);
    for (const { index, message, rule, edits } of problems) {
      const line = text.slice(0, index).split("\n").length;
      const mark = edits ? (fix ? log.done : log.skip) : log.skip;
      mark(`${String(line).padStart(4)}  ${rule.padEnd(13)}  ${message}`);
    }
  };

  let fixed = 0;
  if (fix) {
    // The theme goes first: the contrast of classes is measured with its new colors.
    for (const file of [...files].sort((a, b) => Number(b === themeFile) - Number(a === themeFile))) {
      // One change can uncover another, so a few passes.
      for (let pass = 0; pass < 5; pass++) {
        const text = texts.get(file) ?? "";
        const solvable = check(file).filter((problem) => problem.edits);
        const next = applyEdits(text, solvable.flatMap((problem) => problem.edits ?? []));
        if (next === text) break;
        show(file, solvable, text);
        fixed += solvable.length;
        texts.set(file, next);
      }
    }
    for (const [file, text] of texts) if (text !== before.get(file)) await writeFile(file, text);
  }

  const left = files.map((file) => ({ file, problems: check(file) })).filter(({ problems }) => problems.length > 0);
  const count = left.reduce((sum, { problems }) => sum + problems.length, 0);
  const solvable = left.reduce((sum, { problems }) => sum + problems.filter((problem) => problem.edits).length, 0);
  if (fixed > 0 && count > 0) log.info("\nLeft for you:");
  for (const { file, problems } of left) show(file, problems, texts.get(file) ?? "");

  log.info("");
  if (unread.length > 0) log.skip(`Contrast not checked, the color is not hex, rgb or oklch: ${unread.join(", ")}`);
  const plural = (number: number) => `${number} ${number === 1 ? "problem" : "problems"}`;
  if (fixed > 0) log.done(`Fixed ${plural(fixed)}. Look through the changes before you commit them.`);
  if (count === 0) {
    log.done(`${files.length} files checked, no problems${fixed > 0 ? " left" : ""}`);
    return;
  }
  log.error(`${plural(count)} in ${left.length} of ${files.length} files`);
  if (solvable > 0) log.info(`  ${solvable} can be fixed automatically: npx jasro-ui doctor --fix`);
  // For CI: a project with problems does not pass.
  process.exitCode = 1;
}
