import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";

import { BUILTIN_REGISTRY, CONFIG_FILE } from "./config.ts";
import { log } from "./log.ts";
import { VERSION } from "./version.ts";

const ADDRESS = "https://jasro.vercel.app/api/usage";

/** Lies in the settings of the user: the notice is shown once on a computer, not in every project. */
function noticeFile(): string {
  const { APPDATA, XDG_CONFIG_HOME } = process.env;
  const folder = (process.platform === "win32" && APPDATA) || XDG_CONFIG_HOME || path.join(homedir(), ".config");
  return path.join(folder, "jasro", "usage-notice");
}

/** DO_NOT_TRACK is understood by many tools. Builds in CI would only spoil the numbers. */
async function isOff(cwd: string): Promise<boolean> {
  const { DO_NOT_TRACK, CI } = process.env;
  if ([DO_NOT_TRACK, CI].some((value) => value && value !== "0" && value !== "false")) return true;
  try {
    const { usage, registry } = JSON.parse(await readFile(path.join(cwd, CONFIG_FILE), "utf8"));
    // Names from a registry of a company are nobody's business.
    return usage === false || registry !== BUILTIN_REGISTRY;
  } catch {
    return true;
  }
}

/** Tells once what is counted. Returns true only if it was told before. */
async function wasTold(): Promise<boolean> {
  const file = noticeFile();
  if (existsSync(file)) return true;
  // A script or an AI tool is reading, not a person: the notice waits for one.
  if (!process.stdout.isTTY) return false;
  try {
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, "");
  } catch {
    return false;
  }
  log.info(`
Jasro counts which components are added: only the name and the version, nothing about you or your project.
To turn it off, write "usage": false in ${CONFIG_FILE}. More: https://jasro.vercel.app/docs/installation#usage-data`);
  return false;
}

/** Shows the notice before anything is ever sent, so that there is time to turn it off. */
export async function tellAboutUsage(cwd: string): Promise<void> {
  if (!(await isOff(cwd))) await wasTold();
}

/** Counts components the user asked for. Never fails and never holds the command for long. */
export async function countAdded(cwd: string, names: string[]): Promise<void> {
  if (names.length === 0 || (await isOff(cwd)) || !(await wasTold())) return;
  try {
    await fetch(process.env.JASRO_USAGE_URL || ADDRESS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ version: VERSION, names }),
      signal: AbortSignal.timeout(1500),
    });
  } catch {
    // No network or no answer: the component is already in the project, and that is what matters.
  }
}
