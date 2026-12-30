import { createHash } from "node:crypto";
import { gunzipSync } from "node:zlib";

import { CliError } from "./log.ts";
import { compareVersions } from "./version.ts";

/** Files of one version: the path in the components folder and the text. */
export type Files = Map<string, string>;

export const THEME_FILE = "theme.css";

interface Release {
  dist: { tarball: string; integrity?: string };
}

let releases: Promise<Map<string, Release>> | undefined;
const loaded = new Map<string, Promise<Files>>();

async function download(url: string, accept: string): Promise<Buffer> {
  try {
    const response = await fetch(url, { headers: { accept }, signal: AbortSignal.timeout(30_000) });
    if (response.ok) return Buffer.from(await response.arrayBuffer());
  } catch {
    // The same message for no network and for a bad answer.
  }
  throw new CliError(`Could not load the earlier versions of jasro-ui from npm: ${url}\nNothing was changed.`);
}

async function loadReleases(): Promise<Map<string, Release>> {
  // npm and pnpm pass the address here when a project uses its own mirror.
  const registry = (process.env.npm_config_registry || "https://registry.npmjs.org").replace(/\/+$/, "");
  const answer = await download(`${registry}/jasro-ui`, "application/vnd.npm.install-v1+json");
  const { versions } = JSON.parse(answer.toString("utf8")) as { versions: Record<string, Release> };
  return new Map(Object.entries(versions).filter(([version]) => /^\d+\.\d+\.\d+$/.test(version)));
}

/** Published versions, the newest first. */
export async function publishedVersions(): Promise<string[]> {
  releases ??= loadReleases();
  return [...(await releases).keys()].sort((a, b) => compareVersions(b, a));
}

/** What the components looked like in a published version. */
export function publishedFiles(version: string): Promise<Files> {
  let files = loaded.get(version);
  if (!files) loaded.set(version, (files = loadFiles(version)));
  return files;
}

async function loadFiles(version: string): Promise<Files> {
  releases ??= loadReleases();
  const release = (await releases).get(version);
  if (!release) return new Map();
  const archive = await download(release.dist.tarball, "*/*");
  const { integrity } = release.dist;
  if (integrity?.startsWith("sha512-") && createHash("sha512").update(archive).digest("base64") !== integrity.slice(7)) {
    throw new CliError(`jasro-ui ${version} came damaged from npm. Try again.`);
  }

  const files: Files = new Map();
  for (const [name, text] of untar(gunzipSync(archive))) {
    if (name === `package/registry/${THEME_FILE}`) files.set(THEME_FILE, text);
    else if (/^package\/registry\/react\/(?!index\.json$)[\w-]+\.json$/.test(name)) {
      for (const file of (JSON.parse(text) as { files?: { path: string; content: string }[] }).files ?? []) {
        files.set(file.path, file.content);
      }
    }
  }
  return files;
}

/** Reads a tar archive: a block of 512 bytes with the name and size, then the file, padded to 512. */
function* untar(archive: Buffer): Generator<[name: string, text: string]> {
  const field = (from: number, length: number) => archive.toString("utf8", from, from + length).replace(/\0.*$/s, "");
  for (let at = 0; at + 512 <= archive.length && archive[at] !== 0; ) {
    const size = Number.parseInt(field(at + 124, 12).trim(), 8) || 0;
    const prefix = field(at + 345, 155);
    const name = field(at, 100);
    yield [prefix ? `${prefix}/${name}` : name, archive.toString("utf8", at + 512, at + 512 + size)];
    at += 512 + Math.ceil(size / 512) * 512;
  }
}
