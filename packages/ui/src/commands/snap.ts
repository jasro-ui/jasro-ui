import { existsSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

import { CliError, log } from "../log.ts";
import { findStories, startServer, storyUrl } from "../preview/server.ts";
import { Browser, type View } from "../snap/browser.ts";
import { compare, readPng, writePng } from "../snap/png.ts";

interface SnapOptions {
  cwd: string;
  /** Components, or pages of the application: button, /about. By default all components. */
  names: string[];
  /** The way it looks now is right: from now on compare with it. */
  update: boolean;
}

const FOLDER = ".jasro/snap";
const WIDE = 1280;
const PHONE = 390;
/** Pictures taken at the same time. */
const TOGETHER = 4;

interface Task {
  /** button-dark */
  id: string;
  title: string;
  url: string;
  view: View;
}

/** Takes pictures of components and says which of them have changed since the last time. */
export async function snap({ cwd, names, update }: SnapOptions): Promise<void> {
  const pages = names.filter((name) => name.startsWith("/"));
  const wanted = names.filter((name) => !name.startsWith("/"));
  const all = wanted.length > 0 || pages.length === 0 ? await findStories(cwd) : [];
  const stories = wanted.length > 0 ? all.filter((story) => wanted.includes(story.name)) : pages.length > 0 ? [] : all;
  const missing = wanted.find((name) => !all.some((story) => story.name === name));
  if (missing) throw new CliError(`"${missing}" is not in this project. A page of the project starts with a slash: /${missing}`);
  if (stories.length + pages.length === 0) throw new CliError("There are no components yet. Add one: npx jasro-ui add button");

  const folder = path.join(cwd, FOLDER);
  const base = path.join(folder, "before");
  const fresh = path.join(folder, "after");
  const differences = path.join(folder, "difference");
  for (const item of [fresh, differences]) await rm(item, { recursive: true, force: true });
  for (const item of [base, fresh, differences]) await mkdir(item, { recursive: true });
  // Letters look a little different on every computer, so pictures of one are of no use on another.
  await writeFile(path.join(cwd, ".jasro/.gitignore"), "*\n");

  const looks = (id: string, title: string, url: string, widths: number[]): Task[] =>
    widths.flatMap((width) =>
      [false, true].map((isDark) => {
        const suffix = `${width === PHONE ? "-phone" : ""}${isDark ? "-dark" : ""}`;
        const words = [width === PHONE ? "phone" : "", isDark ? "dark" : ""].filter(Boolean).join(", ");
        return { id: id + suffix, title: words ? `${title} (${words})` : title, url, view: { width, isDark } };
      }),
    );
  const tasks = [
    ...stories.flatMap(({ name, isBlock }) => looks(name, name, storyUrl(name), isBlock ? [WIDE, PHONE] : [640])),
    ...pages.flatMap((page) => looks(`page${page.replace(/[^\w-]+/g, "-").replace(/-$/, "")}`, page, page, [WIDE, PHONE])),
  ];

  const server = await startServer(cwd, stories, false);
  const changed: { task: Task; share: number }[] = [];
  const created: Task[] = [];
  const failed = new Map<string, string>();
  let browser: Browser | undefined;
  try {
    browser = await Browser.open();
    const shoot = browser.shoot.bind(browser);
    const isTerminal = process.stdout.isTTY;
    let done = 0;
    const take = async (task: Task) => {
      const shot = await shoot(`http://127.0.0.1:${server.port}${task.url}`, task.view);
      done++;
      if (isTerminal) process.stdout.write(`\r  ${done} of ${tasks.length}`);
      if (shot.failed !== undefined) {
        failed.set(task.url, task.title.replace(/ \(.*/, ""));
        return;
      }
      const old = path.join(base, `${task.id}.png`);
      if (!existsSync(old)) {
        created.push(task);
        await writeFile(old, shot.image);
        return;
      }
      const result = compare(readPng(await readFile(old)), readPng(shot.image));
      if (result.changed === 0) return;
      changed.push({ task, share: result.changed / (result.picture.width * result.picture.height) });
      await writeFile(path.join(update ? base : fresh, `${task.id}.png`), shot.image);
      if (!update) await writeFile(path.join(differences, `${task.id}.png`), writePng(result.picture));
    };
    // The first one alone: Vite prepares the packages, and the page reloads in the meantime.
    const [first, ...rest] = tasks;
    if (first) {
      await shoot(`http://127.0.0.1:${server.port}${first.url}`, first.view);
      await take(first);
    }
    await Promise.all(Array.from({ length: TOGETHER }, async () => {
      for (let task = rest.shift(); task; task = rest.shift()) await take(task);
    }));
    if (isTerminal) process.stdout.write("\r\x1b[K");
  } finally {
    await browser?.close();
    await server.close();
  }

  if (failed.size > 0) log.skip(`Need an example to be shown alone: ${[...failed.values()].join(", ")}\n  Create one next to the component, for example ${[...failed.values()][0]}.preview.tsx`);
  const same = tasks.length - created.length - changed.length - tasks.filter((task) => failed.has(task.url)).length;
  const pictures = (count: number) => `${count} ${count === 1 ? "picture" : "pictures"}`;
  if (created.length > 0) log.done(`${pictures(created.length)} taken, the next run compares with them`);
  if (changed.length === 0) {
    if (same > 0) log.done(`${pictures(same)} compared, nothing has changed`);
    return;
  }
  changed.sort((a, b) => b.share - a.share);
  if (update) {
    log.done(`${pictures(changed.length)} replaced, the next run compares with them`);
    return;
  }

  const report = path.join(folder, "report.html");
  await writeFile(report, page(changed));
  log.info(`\nLook different now:`);
  for (const { task, share } of changed) log.info(`  ${task.title.padEnd(32)} ${share < 0.001 ? "less than 0.1" : (share * 100).toFixed(1)}% of the picture`);
  log.info("");
  log.error(`${pictures(changed.length)} changed, ${same} the same. Compare them: ${path.relative(cwd, report).split(path.sep).join("/")}`);
  log.info("  If it should look like this now: npx jasro-ui snap --update");
  process.exitCode = 1;
}

function page(changed: { task: Task }[]): string {
  const rows = changed.map(({ task }) => {
    const picture = (folder: string, title: string) => `<figure><figcaption>${title}</figcaption><a href="${folder}/${task.id}.png"><img src="${folder}/${task.id}.png" alt="${task.title}: ${title}" loading="lazy"></a></figure>`;
    return `<section><h2>${task.title}</h2><div>${picture("before", "Before")}${picture("after", "Now")}${picture("difference", "Difference")}</div></section>`;
  });
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>What has changed</title>
<style>
  :root { color-scheme: light dark; }
  body { max-width: 90rem; margin: 0 auto; padding: 2rem 1rem; font: 15px/1.5 system-ui, sans-serif; background: light-dark(#fff, #0c0c0c); color: light-dark(#111, #f2f2f2); }
  h1 { font-size: 1.75rem; } h2 { font-size: 1.125rem; margin: 3rem 0 .75rem; }
  section div { display: grid; grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr)); gap: 1rem; align-items: start; }
  figure { margin: 0; } figcaption { margin-bottom: .375rem; color: light-dark(#666, #a0a0a0); }
  img { display: block; max-width: 100%; border: 1px solid light-dark(#e2e2e2, #333); border-radius: 10px; }
</style>
<h1>What has changed</h1>
${rows.join("\n")}
</html>
`;
}
