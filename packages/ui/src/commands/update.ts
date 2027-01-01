import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { BUILTIN_REGISTRY, readConfig, resolveInside, writeConfig } from "../config.ts";
import { confirm } from "../confirm.ts";
import { CliError, log } from "../log.ts";
import { CONFLICT_START, merge, sameLines, similarity } from "../merge.ts";
import { placesOf } from "../place.ts";
import { projectFormatter, type Format } from "../prettier.ts";
import { installedPackages, installPackages, missingPackages } from "../project.ts";
import { type Files, publishedFiles, publishedVersions, THEME_FILE } from "../published.ts";
import { listItems, resolveItems } from "../registry.ts";
import { THEME } from "../theme.ts";
import { compareVersions, VERSION } from "../version.ts";

interface UpdateOptions {
  cwd: string;
  names: string[];
  yes: boolean;
}

interface Change {
  /** The path in the library, for example blocks/login-01.tsx. */
  key: string;
  target: string;
  text: string;
  note: string;
}

/** Less in common than this, and the file is not ours: it only has the same name. */
const OURS = 0.7;

/** Brings new versions of components into the project and keeps the user's own changes. */
export async function update({ cwd, names, yes }: UpdateOptions): Promise<void> {
  const config = await readConfig(cwd);
  if (config.registry !== BUILTIN_REGISTRY) throw new CliError("update works only with the built-in registry for now");
  const installed = await installedPackages(cwd);
  const places = placesOf(cwd, config);
  const versions = { ...config.versions };
  const targetOf = (key: string) => (key === THEME_FILE ? resolveInside(cwd, config.theme) : places.target(key));
  const shown = (key: string) => path.relative(cwd, targetOf(key)).split(path.sep).join("/");

  const newest = Object.values(versions).sort(compareVersions).pop();
  if (newest && compareVersions(newest, VERSION) > 0) {
    throw new CliError(`This project has components from ${newest}, and this is ${VERSION}. Run: npx jasro-ui@latest update`);
  }

  // With names, also everything these components need.
  const items = await resolveItems(config, names.length > 0 ? names : (await listItems(config)).map((item) => item.name));
  const library: Files = new Map(items.flatMap((item) => item.files.map((file) => [file.path, places.text(file.path, file.content)] as const)));
  if (names.length === 0) library.set(THEME_FILE, THEME);
  const left = [...library.keys()].flatMap((key) => places.leftBehind(key) ?? []);
  if (left.length > 0) {
    const folder = (dir: string) => path.relative(cwd, dir).split(path.sep).join("/");
    log.skip(`${files(left.length)} still in ${folder(path.dirname(left[0] ?? ""))}. Move to ${folder(places.blocks)} and fix the imports to get updates:\n  ${left.map((file) => path.relative(path.join(places.components, "blocks"), file).split(path.sep).join("/")).join("\n  ")}`);
  }
  for (const item of items) {
    if (names.includes(item.name) && !item.files.some((file) => existsSync(targetOf(file.path)))) {
      throw new CliError(`"${item.name}" is not in this project. Add it: npx jasro-ui add ${item.name}`);
    }
  }

  const changes: Change[] = [];
  const conflicted: string[] = [];
  let kept = 0;
  let format: Format | undefined;

  for (const [key, theirs] of library) {
    const target = targetOf(key);
    if (!existsSync(target)) continue;
    const source = await readFile(target, "utf8");
    // Git on Windows turns line ends into CRLF. They are compared without it and written back with it.
    const crlf = source.includes("\r\n");
    const yours = source.replaceAll("\r\n", "\n");

    if (yours === theirs) {
      versions[key] = VERSION;
      continue;
    }
    if (yours.includes(CONFLICT_START)) {
      log.skip(`${shown(key)}: conflicts of the last update are still there, resolve them first`);
      continue;
    }
    const base = await findBase((text) => places.text(key, text), key, yours, theirs, versions[key]);
    if (base === undefined) {
      log.skip(`${shown(key)}: does not look like a file from Jasro, left as is`);
      continue;
    }
    if (base === theirs) {
      versions[key] = VERSION;
      kept++;
      continue;
    }

    let result = merge(base, yours, theirs, `jasro ${VERSION}`);
    if (result.conflicts > 0) {
      format ??= (await projectFormatter(cwd)) ?? (async (_file, text) => text);
      try {
        const formatted = merge(await format(target, base), yours, await format(target, theirs), `jasro ${VERSION}`);
        if (formatted.conflicts < result.conflicts) result = formatted;
      } catch {
        // The formatter of the project could not read the file: the first result stays.
      }
    }
    versions[key] = VERSION;
    if (result.text === yours) {
      kept++;
      continue;
    }
    const { conflicts } = result;
    if (conflicts > 0) conflicted.push(shown(key));
    changes.push({
      key,
      target,
      text: crlf ? result.text.replaceAll("\n", "\r\n") : result.text,
      note:
        conflicts > 0
          ? `you and Jasro changed the same lines, ${conflicts} ${conflicts === 1 ? "place" : "places"} to look at`
          : yours === base
            ? "updated"
            : "updated, your changes are kept",
    });
  }

  if (changes.length === 0) {
    await writeConfig(cwd, { ...config, versions });
    log.done(`Everything is up to date with Jasro ${VERSION}${kept > 0 ? `, your changes in ${files(kept)} are kept` : ""}`);
    return;
  }

  // A new version may need components and packages that the old one did not.
  const changed = new Set(changes.map((change) => change.key));
  const needed = await resolveItems(
    config,
    items.filter((item) => item.files.some((file) => changed.has(file.path))).map((item) => item.name),
  );
  for (const file of needed.flatMap((item) => item.files)) {
    const target = targetOf(file.path);
    if (existsSync(target)) continue;
    versions[file.path] = VERSION;
    changes.push({ key: file.path, target, text: places.text(file.path, file.content), note: "new, the others need it" });
  }
  const packages = missingPackages(needed, installed);

  log.info(`Jasro ${VERSION}:`);
  for (const change of changes) log.info(`  ${shown(change.key)}: ${change.note}`);
  if (packages.length > 0) log.info(`  Packages to install: ${packages.join(", ")}`);
  if (!yes && !process.stdin.isTTY) {
    log.info("\nNothing was changed. To do it: npx jasro-ui@latest update --yes");
    return;
  }
  log.info("\nCommit your work first: then git shows what changed and can take it back.");
  if (!yes && !(await confirm(`Update ${files(changes.length)}?`))) {
    log.info("Nothing was changed.");
    return;
  }

  for (const { target, text } of changes) {
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, text);
  }
  await writeConfig(cwd, { ...config, versions });
  if (packages.length > 0) installPackages(cwd, packages);
  log.done(`Updated ${files(changes.length)}`);
  if (conflicted.length > 0) {
    log.skip(`Open these and choose between your lines and the new ones:\n  ${conflicted.join("\n  ")}`);
  }
}

const files = (count: number) => `${count} ${count === 1 ? "file" : "files"}`;

/** The text the user started from. Undefined: this file did not come from Jasro. */
async function findBase(
  local: (text: string) => string,
  key: string,
  yours: string,
  current: string,
  version?: string,
): Promise<string | undefined> {
  if (version === VERSION) return current;
  if (version) {
    const known = (await publishedFiles(version)).get(key);
    if (known !== undefined) return local(known);
  }

  // Added before versions were written down: the closest of all published texts.
  let best: string | undefined;
  let bestScore = 0;
  const consider = (text: string | undefined) => {
    if (text === undefined || text === best || best === yours) return;
    const words = similarity(text, yours);
    if (words < OURS) return;
    // Words find the version even after a formatter, lines tell apart versions with the same words.
    const score = words + sameLines(text, yours) / yours.split("\n").length;
    if (text === yours || score > bestScore) [best, bestScore] = [text, score];
  };
  consider(current);
  for (const published of await publishedVersions()) {
    if (best === yours) break;
    if (compareVersions(published, VERSION) < 0) {
      const text = (await publishedFiles(published)).get(key);
      consider(text === undefined ? undefined : local(text));
    }
  }
  return best;
}
