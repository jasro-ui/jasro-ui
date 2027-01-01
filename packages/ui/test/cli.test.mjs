import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, symlinkSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

// Tests must not add to the real numbers. The commands started from here get the same variables.
process.env.DO_NOT_TRACK = "1";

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
  assert.equal(JSON.parse(read(dir, "jasro.json")).blocks, "src/components/ui/blocks");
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

test("blocks go to their own folder with imports that work, and update finds them there", async () => {
  const setBlocks = (dir, blocks) => writeFileSync(path.join(dir, "jasro.json"), JSON.stringify({ ...JSON.parse(read(dir, "jasro.json")), blocks }));
  const wanted = { "src/blocks": "../components/ui/", "src/components": "./ui/", "src/components/ui/parts/big": "../../", "src/components/blocks": "../ui/" };
  for (const [blocks, way] of Object.entries(wanted)) {
    const dir = project();
    run(dir, "init", "-y");
    setBlocks(dir, blocks);
    assert.equal(run(dir, "add", "login-01").code, 0);
    const block = read(dir, `${blocks}/login-01.tsx`);
    const imports = [...block.matchAll(/from "(\.[^"]+)"/g)].map((match) => match[1]);
    assert.ok(imports.length > 0);
    for (const name of imports) {
      assert.ok(name.startsWith(way), `${blocks}: ${name}`);
      assert.ok(existsSync(path.join(dir, blocks, `${name}.tsx`)), `${blocks}: ${name}`);
    }
    assert.ok(!existsSync(path.join(dir, "src/components/ui/blocks")));
  }

  const dir = project();
  run(dir, "init", "-y");
  run(dir, "add", "login-02");
  setBlocks(dir, "src/blocks");
  run(dir, "add", "login-01");
  const file = "src/blocks/login-01.tsx";
  const ours = read(dir, file);
  const { files } = JSON.parse(readFileSync(path.join(REGISTRY, "react/login-01.json"), "utf8"));
  const config = JSON.parse(read(dir, "jasro.json"));
  // With the version known and unknown: the published text has the usual imports in both cases.
  for (const version of ["0.0.1", undefined]) {
    writeFileSync(path.join(dir, file), `// old\n${ours}\nexport const mine = 1;\n`);
    writeFileSync(path.join(dir, "jasro.json"), JSON.stringify({ ...config, versions: { ...config.versions, "blocks/login-01.tsx": version } }));
    await withNpm({ "0.0.1": { "blocks/login-01.tsx": `// old\n${files[0].content}` } }, async (update) => {
      const { out } = await update(dir, "-y");
      assert.match(out, /1 file still in src\/components\/ui\/blocks\. Move to src\/blocks[^]*login-02\.tsx/);
      assert.match(out, /src\/blocks\/login-01\.tsx: updated, your changes are kept/);
    });
    assert.equal(read(dir, file), `${ours}\nexport const mine = 1;\n`);
  }
  run(dir, "init", "--force", "-y");
  assert.equal(JSON.parse(read(dir, "jasro.json")).blocks, "src/blocks");
  // The usual folder is not a choice: it follows the folder of components.
  writeFileSync(path.join(dir, "jasro.json"), JSON.stringify({ ...config, components: "src/ui", blocks: "src/ui/blocks" }));
  run(dir, "init", "--force", "-y");
  assert.equal(JSON.parse(read(dir, "jasro.json")).blocks, "src/components/ui/blocks");

  setBlocks(dir, "src/components/ui");
  assert.match(run(dir, "add", "login-03").out, /must be different folders/);
  setBlocks(dir, "../outside");
  assert.match(run(dir, "add", "login-03").out, /must be inside/);
  setBlocks(dir, 5);
  assert.match(run(dir, "add", "login-03").out, /"blocks" must be a folder/);
});

test("a big block comes with its parts in a folder", () => {
  for (const [blocks, way] of Object.entries({ "src/components/ui/blocks": "../../", "src/blocks": "../../components/ui/" })) {
    const dir = project();
    run(dir, "init", "-y");
    writeFileSync(path.join(dir, "jasro.json"), JSON.stringify({ ...JSON.parse(read(dir, "jasro.json")), blocks }));
    assert.equal(run(dir, "add", "sidebar-01").code, 0);
    assert.ok(read(dir, `${blocks}/sidebar-01/user-menu.tsx`).includes(`from "${way}avatar"`));
    // Every import leads to a file that is there: to a component, to the block and to its parts.
    for (const file of ["sidebar-01.tsx", ...readdirSync(path.join(dir, blocks, "sidebar-01")).map((name) => `sidebar-01/${name}`)]) {
      for (const [, name] of read(dir, `${blocks}/${file}`).matchAll(/from "(\.[^"]+)"/g)) {
        const target = path.join(dir, blocks, path.dirname(file), name);
        assert.ok(existsSync(`${target}.tsx`) || existsSync(`${target}.ts`), `${blocks}/${file}: ${name}`);
      }
    }
  }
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

/** A small npm registry with earlier versions of the library: { "0.0.1": { "button.tsx": "text" } }. */
const withNpm = async (published, body) => {
  const tar = (name, text) => {
    const header = Buffer.alloc(512);
    header.write(name);
    header.write(`${Buffer.byteLength(text).toString(8).padStart(11, "0")}\0`, 124);
    return Buffer.concat([header, Buffer.from(text), Buffer.alloc((512 - (Buffer.byteLength(text) % 512)) % 512)]);
  };
  const server = createServer((req, res) => {
    const version = /(\d+\.\d+\.\d+)\.tgz$/.exec(req.url)?.[1];
    if (version) {
      const parts = Object.entries(published[version]).map(([file, content]) =>
        tar(`package/registry/react/${path.basename(file, ".tsx")}.json`, JSON.stringify({ files: [{ path: file, content }] })),
      );
      return res.end(gzipSync(Buffer.concat([...parts, Buffer.alloc(1024)])));
    }
    const dist = (v) => ({ dist: { tarball: `http://${req.headers.host}/${v}.tgz` } });
    res.end(JSON.stringify({ versions: Object.fromEntries(Object.keys(published).map((v) => [v, dist(v)])) }));
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const env = { ...process.env, npm_config_registry: `http://127.0.0.1:${server.address().port}/` };
  const update = async (cwd, ...args) => {
    const child = spawn(process.execPath, [CLI, "update", ...args, "--cwd", cwd], { env });
    let out = "";
    child.stdout.on("data", (part) => (out += part));
    child.stderr.on("data", (part) => (out += part));
    return { code: await new Promise((done) => child.on("close", done)), out };
  };
  try {
    await body(update);
  } finally {
    server.close();
  }
};
const latest = (name) => JSON.parse(readFileSync(path.join(REGISTRY, `react/${name}.json`), "utf8")).files[0].content;
const BUTTON = "src/components/ui/button.tsx";
/** A project with an old button. Without a version: added before versions were written down. */
const oldProject = (text, version) => {
  const dir = project();
  run(dir, "init", "-y");
  mkdirSync(path.join(dir, "src/components/ui"), { recursive: true });
  writeFileSync(path.join(dir, BUTTON), text);
  const config = JSON.parse(read(dir, "jasro.json"));
  if (version) config.versions["button.tsx"] = version;
  writeFileSync(path.join(dir, "jasro.json"), JSON.stringify(config));
  return dir;
};
const NEW = latest("button");
const FIRST = 'import type { ComponentProps } from "react";\n';
/** The button before our change: another first line. */
const OLD = NEW.replace(FIRST, 'import { type ComponentProps } from "react";\n');

test("update takes a new version, keeps the user's changes and writes only after a yes", async () => {
  assert.notEqual(OLD, NEW);
  const mine = (text) => `${text}\nexport const mine = 1;\n`;
  await withNpm({ "0.0.1": { "button.tsx": OLD } }, async (update) => {
    for (const version of ["0.0.1", undefined]) {
      const dir = oldProject(mine(OLD).replaceAll("\n", "\r\n"), version);
      const plan = await update(dir);
      assert.match(plan.out, /button\.tsx: updated, your changes are kept[^]*Nothing was changed/);
      assert.equal(read(dir, BUTTON), mine(OLD).replaceAll("\n", "\r\n"));

      assert.equal((await update(dir, "-y")).code, 0);
      assert.equal(read(dir, BUTTON), mine(NEW).replaceAll("\n", "\r\n"));
      assert.match((await update(dir, "-y")).out, /up to date[^]*your changes in 1 file are kept/);
    }
  });
});

test("update marks a conflict like git, and does not touch it again until it is resolved", async () => {
  const mine = OLD.replace(/^.*\n/, "// mine\n");
  await withNpm({ "0.0.1": { "button.tsx": OLD } }, async (update) => {
    const dir = oldProject(mine, "0.0.1");
    assert.match((await update(dir, "button", "-y")).out, /1 place to look at[^]*choose between/);
    const marked = read(dir, BUTTON);
    assert.ok(marked.startsWith(`<<<<<<< yours\n// mine\n=======\n${FIRST}>>>>>>> jasro `), marked.slice(0, 200));
    assert.match((await update(dir, "-y")).out, /resolve them first/);
    writeFileSync(path.join(dir, BUTTON), mine);
    assert.match((await update(dir, "-y")).out, /up to date/);
    assert.equal(read(dir, BUTTON), mine);
  });
});

test("update leaves files that are not from Jasro, and explains what is wrong", async () => {
  await withNpm({ "0.0.1": { "button.tsx": OLD } }, async (update) => {
    const dir = oldProject("export const Button = () => null;\n");
    assert.match((await update(dir, "-y")).out, /does not look like a file from Jasro/);
    assert.equal(read(dir, BUTTON), "export const Button = () => null;\n");
    assert.match((await update(dir, "card")).out, /"card" is not in this project/);
    const config = JSON.parse(read(dir, "jasro.json"));
    writeFileSync(path.join(dir, "jasro.json"), JSON.stringify({ ...config, versions: { "button.tsx": "99.0.0" } }));
    assert.match((await update(dir)).out, /components from 99\.0\.0[^]*jasro-ui@latest update/);
  });
});

test("add and init write down the version, update adds what a new version needs", async () => {
  const dir = project();
  run(dir, "init", "-y");
  run(dir, "add", "login-01");
  const { versions } = JSON.parse(read(dir, "jasro.json"));
  const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  for (const key of ["theme.css", "button.tsx", "blocks/login-01.tsx"]) assert.equal(versions[key], version);

  const block = "src/components/ui/blocks/login-01.tsx";
  const old = `// old\n${read(dir, block)}`;
  writeFileSync(path.join(dir, block), old);
  rmSync(path.join(dir, BUTTON));
  writeFileSync(path.join(dir, "jasro.json"), JSON.stringify({ ...JSON.parse(read(dir, "jasro.json")), versions: { ...versions, "blocks/login-01.tsx": "0.0.1" } }));
  await withNpm({ "0.0.1": { "blocks/login-01.tsx": old } }, async (update) => {
    assert.match((await update(dir, "login-01", "-y")).out, /login-01\.tsx: updated\n[^]*button\.tsx: new, the others need it/);
    assert.equal(read(dir, block), latest("login-01"));
    assert.equal(read(dir, BUTTON), NEW);
  });
});

/** A connected project with one component file, checked by the doctor. */
const checkup = (code, { fix = false, theme = (css) => css } = {}) => {
  const dir = project();
  run(dir, "init", "-y");
  writeFileSync(path.join(dir, "src/page.tsx"), code);
  writeFileSync(path.join(dir, "src/styles/jasro.css"), theme(read(dir, "src/styles/jasro.css")));
  const r = run(dir, "doctor", ...(fix ? ["--fix"] : []));
  return { ...r, dir, text: read(dir, "src/page.tsx") };
};
const fixed = (code) => checkup(code, { fix: true }).text;

test("doctor finds nothing wrong in the library itself", () => {
  const dir = project();
  run(dir, "init", "-y");
  const names = JSON.parse(readFileSync(path.join(REGISTRY, "react/index.json"), "utf8")).map((item) => item.name);
  withFakeNpm(dir, "add", ...names);
  const r = run(dir, "doctor");
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /\d{3,} files checked, no problems/);
});

test("doctor only reports until it is asked to fix", () => {
  const code = '<div className="bg-white p-[13px]" />';
  const r = checkup(code);
  assert.equal(r.code, 1);
  assert.equal(r.text, code);
  assert.match(r.out, /src\/page\.tsx[^]*1  color[^]*→ bg-bg[^]*1  spacing[^]*→ p-3\.5 \(14px\)[^]*2 can be fixed/);
  assert.match(run(project(), "doctor").out, /Run first: npx jasro-ui init/);
  assert.match(run(r.dir, "doctor", "src/nope").out, /not found/);
  assert.match(run(r.dir, "doctor", "../..").out, /must be inside/);
  assert.equal(run(r.dir, "doctor", "src/styles").code, 0);
});

test("doctor --fix moves colors to the theme and drops their dark twins", () => {
  assert.equal(
    fixed('<div className="bg-white dark:bg-gray-900 border-gray-200 hover:bg-gray-100 text-[#6b7280]" />'),
    '<div className="bg-bg border-line hover:bg-soft text-muted" />',
  );
  assert.equal(
    fixed('<button className="bg-black text-white hover:bg-gray-800">Buy</button>'),
    '<button className="bg-primary text-primary-fg hover:bg-primary/85">Buy</button>',
  );
  assert.equal(fixed('const a = "dark:bg-gray-900 bg-white";'), 'const a = "bg-bg";');
  assert.equal(fixed('<p className={`a ${on ? "bg-gray-50" : "x"}`}>It\'s</p>'), '<p className={`a ${on ? "bg-surface" : "x"}`}>It\'s</p>');
});

test("doctor leaves to a person what it cannot be sure about", () => {
  for (const code of [
    '<span className="bg-blue-500 text-white">New</span>',
    // The text would vanish on the dark box around it, and on a page that turned dark without it.
    '<footer className="bg-gray-900 text-white"><p className="text-gray-400">a</p></footer>',
    '<div className="bg-white"><footer className="bg-gray-900" /></div>',
  ]) {
    const r = checkup(code, { fix: true });
    assert.equal(r.code, 1, code);
    assert.equal(r.text.includes("text-muted") || r.text.includes("bg-bg"), false, r.text);
  }
  for (const code of [
    '<img alt="QR" className="bg-white p-2" />',
    '<i className="size-4 rounded-full bg-white" />',
    '<div className="bg-black/50"><a className="bg-white text-black">Go</a></div>',
    "// text-gray-500\n/* bg-gray-100 */",
    '// jasro-ignore\n<b className="bg-green-500" />',
    '<p className="p-[3px] mt-[calc(1rem+2px)] top-[13px]" />',
  ]) {
    assert.equal(checkup(code).code, 0, code);
  }
});

test("doctor --fix moves spacing to the scale", () => {
  assert.equal(
    fixed('<p className="mt-[16px] -ml-[7px] mb-[-12px] sm:!px-[10px] gap-x-[1.5rem]" />'),
    '<p className="mt-4 -ml-2 -mb-3 sm:!px-2.5 gap-x-6" />',
  );
});

test("doctor makes unreadable theme colors and pairs of classes readable", () => {
  const theme = (css) => css.replace("--jasro-muted: #666666", "--jasro-muted: #aaaaaa").replaceAll("--jasro-muted: #a0a0a0", "--jasro-muted: #444444");
  const r = checkup('<b className="bg-primary text-muted" />', { fix: true, theme });
  assert.equal(r.code, 0, r.out);
  assert.equal(r.text, '<b className="bg-primary text-primary-fg" />');
  const values = [...read(r.dir, "src/styles/jasro.css").matchAll(/--jasro-muted: (#\w+)/g)].map((match) => match[1]);
  assert.equal(values.length, 3);
  // Both dark blocks, by choice and by the system, get the same color.
  assert.equal(values[1], values[2]);
  assert.ok(!values.includes("#aaaaaa") && !values.includes("#444444"));
  const named = checkup("", { theme: (css) => css.replace("--jasro-muted: #666666", "--jasro-muted: gray") });
  assert.match(named.out, /Contrast not checked[^]*--jasro-muted: gray/);
});

test("doctor finds what a keyboard or a screen reader cannot use", () => {
  const icon = 'import { X } from "lucide-react";\n';
  for (const code of [
    '<img src="a.png" />',
    `${icon}<button onClick={() => a > b}><X size={16} /></button>`,
    `${icon}<Button iconOnly><X /></Button>`,
    '<input type="text" placeholder="Name" />',
    "<div onClick={() => go()}>Open</div>",
  ]) {
    assert.match(checkup(code).out, /accessibility/, code);
  }
  for (const code of [
    '<img src="a.png" alt="" />',
    `${icon}<button aria-label="Close"><X /></button>`,
    `${icon}<button><X /> Close</button>`,
    `${icon}<Trigger aria-label="Menu" render={<Button iconOnly />}><X /></Trigger>`,
    '<label>Name <input type="text" /></label>',
    "<input {...props} />",
    "const f = useRef<img>(null); const g = a<b;",
  ]) {
    assert.equal(checkup(code).code, 0, code);
  }
  assert.equal(fixed('<a tabIndex={3} className="focus:outline-none">a</a>'), '<a tabIndex={0} className="">a</a>');
  assert.equal(checkup('<a className="focus:outline-none focus:ring-2">a</a>').code, 0);
});

/** A connected project that can find Vite, which brings the parser. */
const viteProject = (files) => {
  const dir = project();
  run(dir, "init", "-y");
  mkdirSync(path.join(dir, "node_modules"));
  symlinkSync(fileURLToPath(new URL("../../../node_modules/vite", import.meta.url)), path.join(dir, "node_modules/vite"), "junction");
  for (const [file, text] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
    writeFileSync(path.join(dir, file), text);
  }
  return dir;
};
const paragraphs = (count, name) => Array.from({ length: count }, (_, i) => `        <p>${name} ${i}</p>`).join("\n");

test("architect shows a plan, and changes only what was chosen", () => {
  const card = (icon, title) => `        <div className="rounded-xl border p-6">
          <${icon} className="size-6" />
          <h3 className="text-lg font-semibold">${title}</h3>
          <p className="text-muted">Some text about ${title}</p>
          <a href="/${title}">Read more</a>
        </div>`;
  const page = `import { useEffect, useState } from "react";
import { Bell, Star, Zap } from "lucide-react";
import { Badge } from "../../components/Badge";

const faq = [{ q: "One?" }, { q: "Two?" }];

export function HomePage({ user }: { user: string }) {
  const [count, setCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    document.title = String(count);
  }, [count]);
${Array.from({ length: 12 }, (_, i) => `  const value${i} = count + ${i};`).join("\n")}

  return (
    <main>
      <section id="hero">
${paragraphs(80, "Hero")}
      </section>
      <section id="controls">
        <button onClick={() => setCount(count + 1)}>{user} {value3} {isOpen ? "a" : "b"}</button>
        <button onClick={() => setIsOpen(!isOpen)}>Open</button>
        <Badge />
      </section>
      <section id="cards">
${card("Zap", "Fast")}
${card("Star", "Good")}
${card("Bell", "Loud")}
      </section>
      <section id="faq">
        {faq.map((item) => (
          <b key={item.q}>{item.q}</b>
        ))}
${paragraphs(30, "Faq")}
      </section>
    </main>
  );
}
`;
  const files = {
    "src/pages/home/HomePage.tsx": page,
    "src/components/Badge.tsx": "export function Badge() {\n  return <i>!</i>;\n}\n",
  };
  const dir = viteProject(files);
  const plan = run(dir, "architect").out;
  assert.match(plan, /1\. Make HomePageCard[^]*props: icon, title, text, href[^]*Take Hero out[^]*Take Faq out[^]*with faq[^]*useHomePage[^]*Move Badge\.tsx/);
  assert.equal(read(dir, "src/pages/home/HomePage.tsx"), page);
  assert.match(run(dir, "architect", "--apply", "99").out, /Choose numbers from 1/);

  assert.equal(run(dir, "architect", "--apply", "2").code, 0);
  assert.match(read(dir, "src/pages/home/components/Hero.tsx"), /^export function Hero\(\) \{\n  return \(\n    <section id="hero">\n      <p>Hero 0/);
  assert.ok(existsSync(path.join(dir, "src/components/Badge.tsx")));

  const all = viteProject(files);
  const r = run(all, "architect", "--apply", "all");
  assert.equal(r.code, 0, r.out);
  const next = read(all, "src/pages/home/HomePage.tsx");
  assert.match(next, /const \{ count, setCount, isOpen, setIsOpen, value3 \} = useHomePage\(\);/);
  assert.match(next, /<Hero \/>\n[^]*<Cards \/>\n\s*<Faq \/>/);
  assert.match(next, /from "\.\/components\/Badge"/);
  assert.doesNotMatch(next, /lucide-react|useState|const faq/);
  assert.match(read(all, "src/pages/home/components/Cards.tsx"), /<HomePageCard icon=\{<Zap className="size-6" \/>\} title="Fast"/);
  assert.match(read(all, "src/pages/home/components/Faq.tsx"), /const faq =[^]*export function Faq/);
  assert.ok(!existsSync(path.join(all, "src/components/Badge.tsx")));
});

test("inspect marks elements and writes changes where they belong", async () => {
  const { loadParser } = await import("../dist/parser.js");
  const { describe, editClasses, editText, mark } = await import("../dist/inspect/source.js");
  const { setClass } = await import("../dist/inspect/classes.js");
  const parse = await loadParser(fileURLToPath(new URL("../../..", import.meta.url)));
  const code = `const base = "p-4";
export const A = ({ className }: { className?: string }) => (
  <>
    <h1 className="text-3xl text-muted hover:text-fg">Привет</h1>
    <Button>Save</Button>
    <p className={twMerge(base, className)}>{1 + 1} a</p>
    <i className={className} />
  </>
);
`;
  const at = (tag) => code.indexOf(`<${tag}`);
  const marked = mark(code, "a.tsx", parse);
  assert.match(marked, new RegExp(`<h1 data-jasro-at="a.tsx:${at("h1")}" className`));
  assert.match(marked, new RegExp(`<Button data-jasro-use="a.tsx:${at("Button")}">`));
  assert.equal(marked.split("\n").length, code.split("\n").length);

  const color = (tag, name) => editClasses(code, "a.tsx", at(tag), parse, (old) => setClass(old, "color", name));
  assert.match(color("h1", "text-danger"), /"text-3xl text-danger hover:text-fg"/);
  assert.match(color("h1", ""), /"text-3xl hover:text-fg"/);
  assert.match(color("Button", "text-fg"), /<Button className="text-fg">Save/);
  assert.match(color("p", "text-fg"), /const base = "p-4 text-fg"/);
  assert.equal(describe(code, "a.tsx", at("i"), parse).classes, undefined);
  assert.equal(describe(code, "a.tsx", at("p"), parse).text, undefined);
  assert.match(editText(code, "a.tsx", at("h1"), parse, "Hi"), />Hi<\/h1>/);
  assert.match(editText(code, "a.tsx", at("h1"), parse, "a {b}"), />\{"a \{b\}"\}<\/h1>/);
  assert.throws(() => describe(code, "a.tsx", 5, parse), /has changed/);
});

test("inspect adds its plugin to the Vite config once", () => {
  const dir = project({ dependencies: { react: "^19", tailwindcss: "^4" }, devDependencies: { vite: "^8" } });
  writeFileSync(path.join(dir, "vite.config.ts"), 'import react from "@vitejs/plugin-react";\n\nexport default { plugins: [react()] };\n');
  assert.match(run(dir, "inspect").out, /Nothing was changed/);
  assert.match(withFakeNpm(dir, "inspect", "-y").out, /npm install -D jasro-ui@/);
  const config = read(dir, "vite.config.ts");
  assert.match(config, /import \{ jasroInspect \} from "jasro-ui\/vite";[^]*plugins: \[jasroInspect\(\), react\(\)\]/);
  withFakeNpm(dir, "inspect", "-y");
  assert.equal(read(dir, "vite.config.ts"), config);
  assert.match(run(project(), "inspect", "-y").out, /projects with Vite/);
});

test("snap sees a changed point, and reads the pictures it writes", async () => {
  const { compare, readPng, writePng } = await import("../dist/snap/png.js");
  const picture = (width, height) => ({ width, height, data: Uint8Array.from({ length: width * height * 4 }, (_, i) => (i % 4 === 3 ? 255 : (i * 7) % 256)) });
  const before = picture(9, 5);
  assert.deepEqual(readPng(writePng(before)), before);
  const after = { ...before, data: before.data.slice() };
  assert.equal(compare(before, after).changed, 0);
  after.data[40] = (after.data[40] + 100) % 256;
  assert.equal(compare(before, after).changed, 1);
  assert.equal(compare(before, picture(9, 6)).changed, 9);
});

test("preview draws a QR code of the right size, and explains what is missing", async () => {
  const { qrCode } = await import("../dist/preview/qr.js");
  assert.deepEqual([17, 32, 53, 78, 106, 107].map((size) => qrCode("a".repeat(size))?.length), [21, 25, 29, 33, 37, undefined]);
  const dir = project();
  run(dir, "init", "-y");
  assert.match(run(dir, "preview", "button").out, /"button" is not in this project/);
  assert.match(run(dir, "snap").out, /no components yet/);
});

test("add counts what was asked for, and only after the notice and with permission", async () => {
  const received = [];
  const server = createServer((request, response) => {
    let body = "";
    request.on("data", (part) => (body += part));
    request.on("end", () => {
      received.push(JSON.parse(body));
      response.end();
    });
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const home = mkdtempSync(path.join(tmpdir(), "jasro-home-"));
  const env = { ...process.env, CI: "", DO_NOT_TRACK: "", APPDATA: home, XDG_CONFIG_HOME: home };
  env.JASRO_USAGE_URL = `http://127.0.0.1:${server.address().port}`;
  const dir = project();
  run(dir, "init", "-y");
  // Not spawnSync: the server lives in this process and has to answer.
  const add = (variables, ...names) =>
    new Promise((done) => {
      const child = spawn(process.execPath, [CLI, "add", ...names, "--cwd", dir], { env: { ...env, ...variables } });
      child.on("exit", done);
    });

  try {
    // Nobody has seen the notice, and it must not be marked as seen.
    assert.equal(await add({}, "separator"), 0);
    assert.deepEqual(received, []);
    assert.ok(!existsSync(path.join(home, "jasro")));

    mkdirSync(path.join(home, "jasro"));
    writeFileSync(path.join(home, "jasro/usage-notice"), "");
    const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
    // separator is there already, so it was not added.
    await add({}, "kbd", "separator");
    assert.deepEqual(received.splice(0), [{ version, names: ["kbd"] }]);
    await add({}, "kbd");
    await add({ DO_NOT_TRACK: "1" }, "label");
    await add({ CI: "true" }, "skeleton");
    assert.deepEqual(received, []);

    const config = JSON.parse(read(dir, "jasro.json"));
    writeFileSync(path.join(dir, "jasro.json"), JSON.stringify({ ...config, usage: false }));
    await add({}, "progress");
    assert.deepEqual(received, []);
    assert.equal(JSON.parse(read(dir, "jasro.json")).usage, false);
    assert.equal(await add({ JASRO_USAGE_URL: "http://127.0.0.1:1" }, "switch"), 0);
  } finally {
    server.close();
  }
});
