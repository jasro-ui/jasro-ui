import { spawn, type ChildProcess } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import type { Readable, Writable } from "node:stream";

import { CliError } from "../log.ts";

/** Chrome or Edge that is already on the computer. */
function findBrowser(): string {
  const { env } = process;
  const windows = [env.PROGRAMFILES, env["PROGRAMFILES(X86)"], env.LOCALAPPDATA].flatMap((folder) =>
    folder ? ["Google/Chrome/Application/chrome.exe", "Microsoft/Edge/Application/msedge.exe", "Chromium/Application/chrome.exe"].map((file) => path.join(folder, file)) : [],
  );
  const mac = ["Google Chrome", "Microsoft Edge", "Chromium"].map((name) => `/Applications/${name}.app/Contents/MacOS/${name}`);
  const linux = ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "microsoft-edge"].flatMap((name) => [`/usr/bin/${name}`, `/snap/bin/${name}`]);
  const list = { win32: windows, darwin: mac }[process.platform as string] ?? linux;
  const found = [env.CHROME_PATH, ...list].find((file) => file && existsSync(file));
  if (!found) throw new CliError("Chrome or Edge not found. Install one or write its path to the variable CHROME_PATH");
  return found;
}

export interface View {
  width: number;
  isDark: boolean;
}

// The same in every run: time, chance and movement would make every picture new.
const STILL = `(() => {
  const now = new Date(2026, 0, 15, 12).getTime();
  const Real = Date;
  globalThis.Date = class extends Real {
    constructor(...args) { if (args.length === 0) super(now); else super(...args); }
    static now() { return now; }
  };
  let seed = 1;
  Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
})()`;

const READY = `(async () => {
  if (!document.body) await new Promise((done) => addEventListener("DOMContentLoaded", done));
  const wait = (time) => new Promise((done) => setTimeout(done, time));
  const style = document.createElement("style");
  style.textContent = "*, *::before, *::after { animation: none !important; transition: none !important; caret-color: transparent !important; } html { scrollbar-width: none; } vite-error-overlay { display: none; }";
  document.documentElement.append(style);
  for (let i = 0; i < 100; i++) {
    const place = document.getElementById("jasro-preview");
    if (place ? place.childElementCount > 0 : document.body?.childElementCount > 0) break;
    await wait(100);
  }
  await document.fonts.ready;
  await Promise.all([...document.images].map((image) => image.decode().catch(() => {})));
  // Charts and grids measure themselves after the first drawing.
  let last = "";
  for (let i = 0; i < 30; i++) {
    await wait(100);
    const next = document.body.innerHTML;
    if (next === last) break;
    last = next;
  }
  return {
    height: Math.ceil(document.documentElement.scrollHeight),
    failed: document.querySelector("[data-jasro-failed]")?.getAttribute("data-jasro-failed") ?? undefined,
  };
})()`;

export interface Shot {
  image: Buffer;
  /** Why the component could not be shown alone. */
  failed: string | undefined;
}

/** A browser without a window. It is controlled through pipes, so no port is opened. */
export class Browser {
  #process: ChildProcess;
  #profile: string;
  #count = 0;
  #waiting = new Map<number, { resolve(value: unknown): void; reject(error: Error): void }>();

  private constructor(child: ChildProcess, profile: string) {
    this.#process = child;
    this.#profile = profile;
    let rest = Buffer.alloc(0);
    (child.stdio[4] as Readable).on("data", (part: Buffer) => {
      rest = Buffer.concat([rest, part]);
      for (let end = rest.indexOf(0); end >= 0; end = rest.indexOf(0)) {
        const { id, result, error } = JSON.parse(rest.toString("utf8", 0, end));
        rest = rest.subarray(end + 1);
        const request = this.#waiting.get(id);
        this.#waiting.delete(id);
        if (error) request?.reject(new Error(error.message));
        else request?.resolve(result);
      }
    });
    child.on("exit", () => {
      for (const { reject } of this.#waiting.values()) reject(new CliError("The browser has closed"));
    });
    child.on("error", () => {});
  }

  static async open(): Promise<Browser> {
    const file = findBrowser();
    const profile = await mkdtemp(path.join(tmpdir(), "jasro-chrome-"));
    const args = [
      "--headless=new", "--remote-debugging-pipe", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check",
      "--disable-background-timer-throttling", "--disable-backgrounding-occluded-windows", "--disable-renderer-backgrounding",
      "--disable-extensions", "--disable-background-networking", "--disable-sync", "--mute-audio", "--hide-scrollbars",
      "--force-color-profile=srgb", "--font-render-hinting=none", "--disable-lcd-text",
      // Chrome does not start as root otherwise, and in containers everything runs as root.
      ...(process.getuid?.() === 0 ? ["--no-sandbox"] : []),
    ];
    const child = spawn(file, args, { stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"] });
    return new Browser(child, profile);
  }

  #send(method: string, params: object = {}, sessionId?: string): Promise<any> {
    const id = ++this.#count;
    return new Promise((resolve, reject) => {
      // A page that got stuck must not hold the rest.
      const timer = setTimeout(() => reject(new CliError(`The browser does not answer: ${method}`)), 30_000);
      const settle = <T>(next: (value: T) => void) => (value: T) => {
        clearTimeout(timer);
        next(value);
      };
      this.#waiting.set(id, { resolve: settle(resolve), reject: settle(reject) });
      (this.#process.stdio[3] as Writable).write(`${JSON.stringify({ id, method, params, sessionId })}\0`);
    });
  }

  /** Vite reloads the page when it finds a new package, so the first tries may fail. */
  async shoot(url: string, view: View): Promise<Shot> {
    for (let attempt = 1; ; attempt++) {
      try {
        return await this.#try(url, view);
      } catch (error) {
        if (attempt === 4 || this.#process.exitCode !== null) throw error;
        await new Promise((done) => setTimeout(done, attempt * 500));
      }
    }
  }

  async #try(url: string, { width, isDark }: View): Promise<Shot> {
    const { targetId } = await this.#send("Target.createTarget", { url: "about:blank", newWindow: true });
    const { sessionId } = await this.#send("Target.attachToTarget", { targetId, flatten: true });
    const send = (method: string, params?: object) => this.#send(method, params, sessionId);
    try {
      const resize = (height: number) => send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
      await send("Page.enable");
      await resize(800);
      await send("Emulation.setEmulatedMedia", {
        features: [{ name: "prefers-color-scheme", value: isDark ? "dark" : "light" }, { name: "prefers-reduced-motion", value: "reduce" }],
      });
      await send("Page.addScriptToEvaluateOnNewDocument", { source: STILL });
      const { errorText } = await send("Page.navigate", { url });
      if (errorText) throw new CliError(`Could not open ${url}: ${errorText}`);
      const { result, exceptionDetails } = await send("Runtime.evaluate", { expression: READY, awaitPromise: true, returnByValue: true });
      if (exceptionDetails) throw new CliError(`Could not read ${url}`);
      const { height, failed } = result.value as { height: number; failed?: string };
      if (height > 800) await resize(Math.min(height, 8000));
      const { data } = await send("Page.captureScreenshot", { format: "png" });
      return { image: Buffer.from(data, "base64"), failed };
    } finally {
      await this.#send("Target.closeTarget", { targetId }).catch(() => {});
    }
  }

  async close(): Promise<void> {
    const closed = new Promise((done) => this.#process.once("exit", done));
    this.#send("Browser.close").catch(() => {});
    const timer = setTimeout(() => this.#process.kill(), 3000);
    if (this.#process.exitCode === null) await closed;
    clearTimeout(timer);
    // Windows can hold the files a little longer. A forgotten temporary folder does no harm.
    await rm(this.#profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
  }
}
