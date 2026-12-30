# Jasro

Light, simple UI components that you copy into your project and own.

```bash
npx jasro-ui init         # in an empty folder: a new project, in yours: settings and theme
npx jasro-ui add button   # copies the button's code into your project
npx jasro-ui add login-01 # copies a block: a ready part of a page
npx jasro-ui add          # lists all components and blocks
npx jasro-ui@latest update  # brings new versions and keeps your changes
```

```tsx
import { Button } from "./components/ui/button";

<Button variant="outline" size="lg">Save</Button>
```

In an empty folder `init` creates a project with Vite, React, TypeScript and Tailwind CSS. In a Vite or Next.js project without Tailwind it offers to set it up. Nothing is created or installed without your yes, or `--yes`.

`init` creates `jasro.json` (settings) and `jasro.css` (colors and radius), and imports the theme in the CSS file that loads Tailwind. `add` never replaces a file you already have unless you pass `--overwrite`.

`update` compares three texts: the version you started from, your file and the new version. Your changes stay, new ones are added. Where both changed the same lines, both are left between conflict marks, like in git. It shows the list and asks before it writes anything. `update button` updates only the button and what it needs.

React only for now. Requires Node 20 or newer, and Tailwind CSS 4.1 in an existing project.

Components are styled with Tailwind classes. Classes you pass win over the built-in ones: `<Button className="h-12 rounded-full">`.

## For AI tools

`npx jasro-ui mcp` is an MCP server: Claude Code, Cursor, VS Code and others can search the library, read the code and add components to your project.

```bash
npx jasro-ui@latest mcp init   # asks which tool you use and connects it
```

More: https://jasro.vercel.app/docs/mcp

## Adding or changing a component

Components are ordinary files in `components/react`.

- Change one: edit `button.tsx`.
- Add one: create `tabs.tsx` and add a line to `index.json`: `"tabs": "Several views in one place"`.
- Add a block: create `blocks/pricing.tsx` and a line in `blocks/index.json`. It imports components as `"../button"` and lands in `components/ui/blocks`.

Then run `pnpm ui:build`. It checks the types and packs every component into `registry/<platform>/<name>.json`, the format the CLI downloads. Never edit `registry` by hand: each build replaces it.

## Registry

For now the registry ships inside the package (`"registry": "builtin"`). Once it is hosted, point `jasro.json` at it, for example `"registry": "https://example.com/r"`.

## Development

```bash
pnpm install   # from the root of the project
pnpm ui:test
node packages/ui/dist/index.js --help
```

## License

MIT
