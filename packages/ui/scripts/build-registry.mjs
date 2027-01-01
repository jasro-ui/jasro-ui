// Packs components/<platform>/* into registry/<platform>/*.json, the format the CLI downloads.
// A component is every file with its name, for example button.tsx. Styles are Tailwind classes.
// Blocks are ready parts of pages, they lie in components/<platform>/blocks. The parts of a big block
// lie in a folder with its name: blocks/sidebar-01.tsx and blocks/sidebar-01/user-menu.tsx.
// npm packages and other Jasro components it needs are read from its imports.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BLOCKS = "blocks";
const SERVICE_FILES = new Set(["index.json", "tsconfig.json", BLOCKS]);
const PROVIDED = new Set(["react", "react-dom"]);
const IMPORT = /^\s*(?:import|export)\s(?:[^;"']*?\sfrom\s+)?["']([^"']+)["']/gm;

const fail = (message) => {
  console.error(`✖ ${message}`);
  process.exit(1);
};
/** Whose file it is: button.tsx is "button", blocks/sidebar-01/user-menu.tsx is "sidebar-01". */
const nameOf = (file) => {
  const parts = file.split("/");
  return parts[parts[0] === BLOCKS ? 1 : 0].split(".")[0];
};
const packageOf = (specifier) => specifier.split("/").slice(0, specifier.startsWith("@") ? 2 : 1).join("/");
const toJson = (value) => `${JSON.stringify(value, null, 2)}\n`;

function build(platform) {
  const from = path.join(root, "components", platform);
  const to = path.join(root, "registry", platform);
  const describe = (folder) => {
    const file = path.join(from, folder, "index.json");
    return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
  };
  const listFiles = (folder) =>
    existsSync(path.join(from, folder))
      ? readdirSync(path.join(from, folder), { withFileTypes: true })
          .filter(({ name }) => !SERVICE_FILES.has(name))
          .sort((a, b) => (a.name < b.name ? 1 : -1))
          // The block itself goes first, then its parts.
          .flatMap((entry) =>
            entry.isDirectory() ? readdirSync(path.join(from, folder, entry.name)).sort().map((file) => `${entry.name}/${file}`) : entry.name,
          )
      : [];
  const blocks = describe(BLOCKS);
  const components = describe("");
  const descriptions = { ...components, ...blocks };
  // Always with "/": the same path goes into the registry on Windows.
  const files = [...listFiles(""), ...listFiles(BLOCKS).map((file) => `${BLOCKS}/${file}`)];

  for (const name of Object.keys(blocks)) {
    if (Object.hasOwn(components, name)) fail(`${platform}: "${name}" is both a component and a block`);
  }

  for (const file of files) {
    if (/\.css$|^css\.d\.ts$/.test(file)) fail(`${platform}/${file}: styles are Tailwind classes in the component, delete this file`);
    if (!Object.hasOwn(descriptions, nameOf(file))) fail(`${platform}/${file}: add "${nameOf(file)}" to the index.json next to it`);
  }

  rmSync(to, { recursive: true, force: true });
  mkdirSync(to, { recursive: true });
  for (const [name, description] of Object.entries(descriptions)) {
    const own = files.filter((file) => nameOf(file) === name);
    if (own.length === 0) fail(`components/${platform}: index.json lists "${name}", but there is no such file`);

    const dependencies = new Set();
    const needed = new Set();
    // Windows editors may save CRLF; users should get the same files either way.
    const packed = own.map((file) => ({ path: file, content: readFileSync(path.join(from, file), "utf8").replaceAll("\r\n", "\n") }));
    for (const { path: file, content } of packed) {
      if (!/\.[jt]sx?$/.test(file)) continue;
      for (const [, specifier] of content.matchAll(IMPORT)) {
        if (!specifier.startsWith(".")) {
          if (!PROVIDED.has(packageOf(specifier))) dependencies.add(packageOf(specifier));
          continue;
        }
        const target = nameOf(path.posix.join(path.posix.dirname(file), specifier));
        if (target === name) continue;
        if (!Object.hasOwn(descriptions, target)) fail(`${platform}/${file} imports "${specifier}", which is not a component`);
        needed.add(target);
      }
    }
    const item = { name, description, dependencies: [...dependencies], components: [...needed], files: packed };
    writeFileSync(path.join(to, `${name}.json`), toJson(item));
  }
  const index = Object.entries(descriptions).map(([name, description]) => ({
    name,
    description,
    ...(Object.hasOwn(blocks, name) && { type: "block" }),
  }));
  writeFileSync(path.join(to, "index.json"), toJson(index));
  console.log(`✔ ${platform}: ${index.length} components and blocks`);
}

for (const platform of readdirSync(path.join(root, "components"))) build(platform);
// "update" compares the user's theme with the one of the version it came from.
const { THEME } = await import("../dist/theme.js");
writeFileSync(path.join(root, "registry", "theme.css"), THEME);
