import { existsSync } from "node:fs";
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";

/** Files that may already be in a folder where a new project is created. None of them is replaced. */
const HARMLESS = new Set([".git", ".gitignore", ".gitattributes", ".vscode", ".idea", ".DS_Store", "README.md", "LICENSE"]);

export async function isEmptyFolder(dir: string): Promise<boolean> {
  if (!existsSync(dir)) return true;
  return (await readdir(dir)).every((name) => HARMLESS.has(name));
}

/** The folder name turned into a name npm accepts. */
function projectName(dir: string): string {
  const name = path
    .basename(dir)
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return name || "my-app";
}

const json = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`;

const projectFiles = (name: string): Record<string, string> => ({
  "package.json": json({
    name,
    private: true,
    version: "0.0.0",
    type: "module",
    scripts: { dev: "vite", build: "tsc && vite build", preview: "vite preview" },
    dependencies: {
      "@tailwindcss/vite": "^4.1.0",
      react: "^19.0.0",
      "react-dom": "^19.0.0",
      "tailwind-merge": "^3.0.0",
      tailwindcss: "^4.1.0",
    },
    devDependencies: {
      "@types/react": "^19.0.0",
      "@types/react-dom": "^19.0.0",
      "@vitejs/plugin-react": "^6.0.0",
      typescript: "^7.0.0",
      vite: "^8.0.0",
    },
  }),
  "tsconfig.json": json({
    compilerOptions: {
      target: "ES2022",
      lib: ["ES2022", "DOM", "DOM.Iterable"],
      module: "ESNext",
      moduleResolution: "bundler",
      types: ["vite/client"],
      jsx: "react-jsx",
      strict: true,
      skipLibCheck: true,
      noEmit: true,
    },
    include: ["src"],
  }),
  "vite.config.ts": `import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
`,
  "index.html": `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${name}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`,
  "src/main.tsx": `import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
`,
  "src/App.tsx": `import { Button } from "./components/ui/button";

export function App() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 p-6 text-center">
      <h1 className="text-3xl font-semibold">Your project is ready</h1>
      <p className="text-muted">Change src/App.tsx and the page updates by itself.</p>
      <Button>It works</Button>
    </main>
  );
}
`,
  "src/index.css": `@import "tailwindcss";

body {
  background: var(--color-bg);
  color: var(--color-fg);
}
`,
  ".gitignore": "node_modules\ndist\n*.local\n.DS_Store\n",
});

/** Vite, React, TypeScript and Tailwind. The packages are not installed yet. */
export async function createProject(dir: string): Promise<void> {
  for (const [file, content] of Object.entries(projectFiles(projectName(dir)))) {
    const target = path.join(dir, file);
    if (existsSync(target)) continue;
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, content);
  }
}
