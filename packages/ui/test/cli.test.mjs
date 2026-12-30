import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const CLI = fileURLToPath(new URL("../dist/index.js", import.meta.url));
const REGISTRY = fileURLToPath(new URL("../registry", import.meta.url));
const run = (cwd, ...args) => {
  const r = spawnSync(process.execPath, [CLI, ...args, "--cwd", cwd], { encoding: "utf8" });
  return { code: r.status, out: r.stdout + r.stderr };
};
const project = (pkg = { dependencies: { react: "^19", tailwindcss: "^4", "tailwind-merge": "^3" } }) => {
  const dir = mkdtempSync(path.join(tmpdir(), "jasro-"));
  mkdirSync(path.join(dir, "src"));
  if (pkg) writeFileSync(path.join(dir, "package.json"), JSON.stringify(pkg));
  writeFileSync(path.join(dir, "src/index.css"), '@import "tailwindcss";\nbody {}\n');
  return dir;
};
const read = (dir, file) => readFileSync(path.join(dir, file), "utf8");
const localRegistry = (item) => {
  const dir = mkdtempSync(path.join(tmpdir(), "jasro-reg-"));
  mkdirSync(path.join(dir, "react"));
  writeFileSync(path.join(dir, "react/evil.json"), JSON.stringify({ name: "evil", dependencies: [], components: [], ...item }));
  return dir;
};

test("init writes settings and theme, and imports the theme once", () => {
  const dir = project();
  assert.equal(run(dir, "init", "-y").code, 0);
  assert.equal(JSON.parse(read(dir, "jasro.json")).components, "src/components/ui");
  assert.match(read(dir, "src/styles/jasro.css"), /--jasro-primary/);
  assert.equal(run(dir, "init", "-y", "--force").code, 0);
  assert.equal(read(dir, "src/index.css"), '@import "tailwindcss";\n@import "./styles/jasro.css";\nbody {}\n');
});

test("init refuses a second run, a missing package.json and a project without React or Tailwind", () => {
  const dir = project();
  run(dir, "init", "-y");
  assert.match(run(dir, "init", "-y").out, /already exists/);
  assert.match(run(project(null), "init", "-y").out, /No package\.json/);
  assert.match(run(project({}), "init", "-y").out, /React not found/);
  assert.match(run(project({ dependencies: { react: "^19" } }), "init", "-y").out, /Tailwind CSS not found/);
});

/** A fake npm that only writes down what it was asked for, so the tests need no network. */
const withFakeNpm = (dir, ...args) => {
  const bin = mkdtempSync(path.join(tmpdir(), "jasro-bin-"));
  writeFileSync(path.join(bin, "npm"), '#!/bin/sh\necho "npm $@"\n', { mode: 0o755 });
  writeFileSync(path.join(bin, "npm.cmd"), "@echo npm %*\r\n");
  const env = { ...process.env, npm_config_user_agent: "npm/10" };
  // On Windows the variable is called Path.
  const key = Object.keys(env).find((name) => name.toUpperCase() === "PATH") ?? "PATH";
  env[key] = bin + path.delimiter + env[key];
  const r = spawnSync(process.execPath, [CLI, ...args, "--cwd", dir], { encoding: "utf8", env });
  return { code: r.status, out: r.stdout + r.stderr };
};

test("init creates a project in an empty folder and keeps what is there", () => {
  const dir = path.join(mkdtempSync(path.join(tmpdir(), "jasro-")), "Мой Shop 2");
  mkdirSync(dir);
  writeFileSync(path.join(dir, "README.md"), "mine");
  assert.match(run(dir, "init").out, /Nothing was created/);
  assert.ok(!existsSync(path.join(dir, "package.json")));

  const r = withFakeNpm(dir, "init", "-y");
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /npm install\s[^]*npm run dev/);
  assert.equal(JSON.parse(read(dir, "package.json")).name, "shop-2");
  assert.equal(read(dir, "README.md"), "mine");
  assert.match(read(dir, "src/index.css"), /^@import "tailwindcss";\n@import "\.\/styles\/jasro\.css";/);
  assert.ok(existsSync(path.join(dir, "src/components/ui/button.tsx")));
});

test("init adds Tailwind to a Vite project", () => {
  const dir = project({ dependencies: { react: "^19" } });
  writeFileSync(path.join(dir, "src/index.css"), "body {}\n");
  const config = `import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  worker: { format: 'es' },
  plugins: [
    react({
      babel: {
        plugins: ['x'],
      },
    }),
  ],
})
`;
  writeFileSync(path.join(dir, "vite.config.ts"), config);
  assert.match(run(dir, "init").out, /Tailwind CSS not found/);
  assert.match(run(dir, "init", "-y", "--connect-only").out, /Tailwind CSS not found/);
  assert.equal(read(dir, "vite.config.ts"), config);

  const r = withFakeNpm(dir, "init", "-y");
  assert.match(r.out, /npm install tailwindcss @tailwindcss\/vite/);
  assert.equal(
    read(dir, "vite.config.ts"),
    `import tailwindcss from '@tailwindcss/vite'\n${config.replace("plugins: [\n", "plugins: [\n    tailwindcss(),\n")}`,
  );
  assert.equal(read(dir, "src/index.css"), '@import "tailwindcss";\n@import "./styles/jasro.css";\n\nbody {}\n');
});

test("init adds Tailwind to a Next.js project and leaves its PostCSS config alone", () => {
  const next = () => {
    const dir = project({ dependencies: { react: "^19", next: "^16" } });
    mkdirSync(path.join(dir, "src/app"));
    writeFileSync(path.join(dir, "src/index.css"), "");
    writeFileSync(path.join(dir, "src/app/globals.css"), "body {}\n");
    return dir;
  };
  const dir = next();
  assert.match(withFakeNpm(dir, "init", "-y").out, /npm install tailwindcss @tailwindcss\/postcss/);
  assert.match(read(dir, "postcss.config.mjs"), /@tailwindcss\/postcss/);
  assert.match(read(dir, "src/app/globals.css"), /^@import "tailwindcss";\n@import "\.\.\/styles\/jasro\.css";/);

  const own = next();
  writeFileSync(path.join(own, "postcss.config.js"), "mine");
  assert.match(withFakeNpm(own, "init", "-y").out, /Tailwind CSS not found/);
  assert.equal(read(own, "src/app/globals.css"), "body {}\n");
});

test("init says what to do when no CSS file loads Tailwind 4", () => {
  const dir = project();
  writeFileSync(path.join(dir, "src/index.css"), "@tailwind base;\n");
  assert.match(run(dir, "init", "-y").out, /Import src\/styles\/jasro\.css yourself/);
  assert.equal(read(dir, "src/index.css"), "@tailwind base;\n");
});

test("add copies files and keeps the user's edits unless told otherwise", () => {
  const dir = project();
  run(dir, "init", "-y");
  assert.equal(run(dir, "add", "button", "card").code, 0);
  const file = "src/components/ui/button.tsx";
  assert.ok(existsSync(path.join(dir, "src/components/ui/card.tsx")));
  writeFileSync(path.join(dir, file), "mine");
  run(dir, "add", "button");
  assert.equal(read(dir, file), "mine");
  run(dir, "add", "button", "--overwrite");
  assert.match(read(dir, file), /export function Button/);
});

test("add explains what is wrong and writes nothing", () => {
  const dir = project();
  assert.match(run(dir, "add", "button").out, /Run first: npx jasro-ui init/);
  run(dir, "init", "-y");
  const r = run(dir, "add", "button", "nope");
  assert.equal(r.code, 1);
  assert.match(r.out, /"nope" not found/);
  assert.ok(!existsSync(path.join(dir, "src/components/ui/button.tsx")));
  assert.match(run(dir, "add", "../x").out, /not a valid component name/);
});

test("a registry cannot write outside the components folder or inject a command", () => {
  for (const item of [
    { files: [{ path: "../../../evil.txt", content: "x" }] },
    { files: [{ path: "a.txt", content: "x" }], dependencies: ["a; echo hi"] },
    { files: [{ path: "a.txt", content: "x" }], dependencies: ["--global"] },
  ]) {
    const dir = project();
    run(dir, "init", "-y", "--registry", localRegistry(item));
    assert.equal(run(dir, "add", "evil").code, 1);
    assert.ok(!existsSync(path.join(dir, "src/components/ui/a.txt")));
    assert.ok(!existsSync(path.join(dir, "evil.txt")));
  }
});

test("add loads components over http", async () => {
  const server = createServer((req, res) => {
    const file = path.join(REGISTRY, req.url);
    if (!existsSync(file)) return res.writeHead(404).end();
    res.end(readFileSync(file));
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const dir = project();
  run(dir, "init", "-y", "--registry", `http://127.0.0.1:${server.address().port}`);
  const code = await new Promise((done) => spawn(process.execPath, [CLI, "add", "input", "--cwd", dir]).on("close", done));
  server.close();
  assert.equal(code, 0);
  assert.ok(existsSync(path.join(dir, "src/components/ui/input.tsx")));
});

test("the registry is packed from components/react, with imports turned into dependencies", () => {
  const source = readFileSync(new URL("../components/react/button.tsx", import.meta.url), "utf8").replaceAll("\r\n", "\n");
  const item = JSON.parse(readFileSync(path.join(REGISTRY, "react/button.json"), "utf8"));
  assert.equal(item.files.find((file) => file.path === "button.tsx").content, source);
  assert.deepEqual(item.dependencies, ["tailwind-merge"]);
  assert.deepEqual(item.components, []);
});

test("add copies a block together with the components it needs", () => {
  const dir = project();
  run(dir, "init", "-y");
  assert.equal(run(dir, "add", "login-01").code, 0);
  const block = read(dir, "src/components/ui/blocks/login-01.tsx");
  for (const [, name] of block.matchAll(/from "\.\.\/([\w-]+)"/g)) {
    assert.ok(existsSync(path.join(dir, `src/components/ui/${name}.tsx`)), name);
  }
  assert.match(run(dir, "add").out, /Components:[^]*button[^]*Blocks:[^]*login-01/);
});

/** Sends messages to the MCP server and returns its answers by id. */
const mcp = async (cwd, ...messages) => {
  const child = spawn(process.execPath, [CLI, "mcp", "--cwd", cwd], { stdio: ["pipe", "pipe", "inherit"] });
  let out = "";
  child.stdout.on("data", (part) => (out += part));
  for (const message of messages) {
    child.stdin.write(typeof message === "string" ? `${message}\n` : `${JSON.stringify({ jsonrpc: "2.0", ...message })}\n`);
  }
  child.stdin.end();
  await new Promise((done) => child.on("close", done));
  // Every line is a message: nothing else may get into stdout.
  return Object.fromEntries(out.trim().split("\n").map((line) => JSON.parse(line)).map((answer) => [answer.id, answer]));
};
const call = (id, name, args) => ({ id, method: "tools/call", params: { name, arguments: args } });

test("mcp talks to old and new clients", async () => {
  const meta = (version) => ({ _meta: { "io.modelcontextprotocol/protocolVersion": version } });
  const r = await mcp(
    project(),
    { id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {} } },
    { method: "notifications/initialized" },
    { id: 2, method: "tools/list" },
    { id: 3, method: "server/discover", params: meta("2026-07-28") },
    { id: 4, method: "tools/list", params: meta("1900-01-01") },
    { id: 5, method: "nope" },
    call(6, "constructor", {}),
    "not json",
  );
  assert.equal(r[1].result.protocolVersion, "2025-06-18");
  assert.deepEqual(r[2].result.tools.map((tool) => tool.name), ["search", "get_code", "add"]);
  assert.ok(r[3].result.supportedVersions.includes("2026-07-28"));
  assert.equal(r[4].error.code, -32022);
  assert.equal(r[5].error.code, -32601);
  assert.equal(r[6].error.code, -32602);
  assert.equal(r.null.error.code, -32700);
});

test("mcp finds components and shows their code without touching the project", async () => {
  const dir = project();
  const r = await mcp(dir, call(1, "search", { query: "login" }), call(2, "search", { type: "block" }), call(3, "get_code", { names: ["login-01"] }), call(4, "search", { query: "zzzz" }));
  assert.match(r[1].result.content[0].text, /^- login-0\d \(block\)/);
  assert.doesNotMatch(r[2].result.content[0].text, /\(component\)/);
  assert.match(r[3].result.content[0].text, /export function Login01/);
  assert.match(r[4].result.content[0].text, /Everything there is/);
  assert.ok(!existsSync(path.join(dir, "jasro.json")));
});

test("mcp adds components, sets the project up the first time and explains mistakes", async () => {
  const dir = project();
  const bad = await mcp(dir, call(1, "add", { names: ["nope"] }), call(2, "add", { names: ["--overwrite"] }), call(3, "add", {}));
  for (const id of [1, 2, 3]) assert.equal(bad[id].result.isError, true);
  assert.ok(!existsSync(path.join(dir, "jasro.json")));

  const r = await mcp(dir, call(1, "add", { names: ["button"] }));
  assert.equal(r[1].result.isError, false);
  assert.match(r[1].result.content[0].text, /src\/components\/ui\/button\.tsx/);
  assert.match(read(dir, "src/components/ui/button.tsx"), /export function Button/);
  assert.match(read(dir, "src/index.css"), /jasro\.css/);

  writeFileSync(path.join(dir, "src/components/ui/button.tsx"), "mine");
  await mcp(dir, call(1, "add", { names: ["button"] }));
  assert.equal(read(dir, "src/components/ui/button.tsx"), "mine");
});

test("mcp init connects a client and keeps its other servers", () => {
  const dir = project();
  mkdirSync(path.join(dir, ".cursor"));
  writeFileSync(path.join(dir, ".cursor/mcp.json"), '\uFEFF{ "a": 1, "mcpServers": { "other": { "command": "x" } } }');
  assert.equal(run(dir, "mcp", "init", "--client", "cursor").code, 0);
  const cursor = JSON.parse(read(dir, ".cursor/mcp.json"));
  assert.deepEqual([cursor.a, cursor.mcpServers.other.command, cursor.mcpServers.jasro.command], [1, "x", "npx"]);
  assert.match(run(dir, "mcp", "init", "--client", "cursor").out, /already has/);

  run(dir, "mcp", "init", "--client", "claude");
  assert.deepEqual(JSON.parse(read(dir, ".mcp.json")).mcpServers.jasro.args, ["-y", "jasro-ui@latest", "mcp"]);
  run(dir, "mcp", "init", "--client", "vscode");
  assert.ok(JSON.parse(read(dir, ".vscode/mcp.json")).servers.jasro);
});

test("mcp init adds itself to the settings of Codex once", () => {
  const dir = project();
  const before = process.env.CODEX_HOME;
  process.env.CODEX_HOME = dir;
  writeFileSync(path.join(dir, "config.toml"), 'model = "x"\n[mcp_servers.other]\ncommand = "y"');
  run(dir, "mcp", "init", "--client", "codex");
  run(dir, "mcp", "init", "--client", "codex");
  if (before === undefined) delete process.env.CODEX_HOME;
  else process.env.CODEX_HOME = before;
  assert.equal(
    read(dir, "config.toml"),
    'model = "x"\n[mcp_servers.other]\ncommand = "y"\n\n[mcp_servers.jasro]\ncommand = "npx"\nargs = ["-y","jasro-ui@latest","mcp"]\n',
  );
});

test("mcp init leaves a file it cannot read as it is, and names the clients it knows", () => {
  const dir = project();
  const text = '{\n  // mine\n  "servers": {}\n}';
  mkdirSync(path.join(dir, ".vscode"));
  writeFileSync(path.join(dir, ".vscode/mcp.json"), text);
  const r = run(dir, "mcp", "init", "--client", "vscode");
  assert.equal(r.code, 1);
  assert.match(r.out, /yourself/);
  assert.equal(read(dir, ".vscode/mcp.json"), text);
  assert.match(run(dir, "mcp", "init", "--client", "nope").out, /claude, cursor, vscode, codex/);
  assert.match(run(dir, "mcp", "init").out, /--client claude\|cursor/);
});
