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
