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

Components go to the folder `components` from `jasro.json`, and blocks to the folder `blocks`. `init` writes both. To keep blocks somewhere else, change the path, for example to `"blocks": "src/blocks"`. If there is no such line, add it: without it blocks go to `blocks` inside the folder for components. `add` puts them there with the right imports, and `update` finds them. Blocks you already have do not move by themselves.

`update` compares three texts: the version you started from, your file and the new version. Your changes stay, new ones are added. Where both changed the same lines, both are left between conflict marks, like in git. It shows the list and asks before it writes anything. `update button` updates only the button and what it needs.

React only for now. Requires Node 20 or newer, and Tailwind CSS 4.1 in an existing project.

Components are styled with Tailwind classes. Classes you pass win over the built-in ones: `<Button className="h-12 rounded-full">`.

## Check your project

```bash
npx jasro-ui doctor         # shows problems, changes nothing
npx jasro-ui doctor --fix   # fixes what can be fixed without you
npx jasro-ui doctor src/app # checks only this folder
```

`doctor` looks for four things:

- colors that are not from the theme: `bg-white dark:bg-gray-900` becomes `bg-bg`
- spacing outside of the scale: `p-[13px]` becomes `p-3.5`
- contrast below WCAG AA, in the theme and between classes on one element
- accessibility: pictures without `alt`, icon buttons and fields without a name, clicks that do not work from the keyboard

It reads the code and does not open the page, so it does not see colors that meet only on the screen. A color it is not sure about it shows and leaves to you. To skip a line, write `jasro-ignore` in a comment on it or above it, to skip a file, `jasro-ignore-file`. While there are problems the command exits with code 1, so it can guard your CI.

## Put the code in order

```bash
npx jasro-ui architect             # shows a plan and asks what to do
npx jasro-ui architect --apply 1,3 # does it without a question
```

`architect` splits big components, joins repeated markup, moves logic to hooks and components to the pages that use them. It takes only what can be moved without changing how it works, and names the rest. Commit first and run the type check after.

## Change components in the browser

```bash
npx jasro-ui inspect
```

It adds a Vite plugin. Hold Alt and click an element to change its text, colors, size and padding: the changes are written into your code. The plugin works only in development.

## See it on a phone and catch changes

```bash
npx jasro-ui preview          # a QR code, the whole site opens on a phone in the same Wi-Fi
npx jasro-ui preview login-01 # only one component or block
npx jasro-ui snap             # takes pictures, the next run compares with them
npx jasro-ui snap --update    # the way it looks now is right
```

Components that need other parts inside are shown with an example: export it by default from `tabs.preview.tsx` next to `tabs.tsx`. `snap` uses Chrome or Edge from the computer.

These three need Vite 8. `architect` in other projects needs `oxc-parser`.

## For AI tools

`npx jasro-ui mcp` is an MCP server: Claude Code, Cursor, VS Code and others can search the library, read the code and add components to your project.

```bash
npx jasro-ui@latest mcp init   # asks which tool you use and connects it
```

More: https://jasro.vercel.app/docs/mcp

## Usage data

`add` sends the names of the components you asked for and the version of Jasro, so that we know what people use. There is nothing about you or your project in it. The notice is shown once, before anything is sent. To turn it off, write `"usage": false` in `jasro.json` or set the variable `DO_NOT_TRACK=1`. In CI and with your own registry nothing is sent.

## Adding or changing a component

Components are ordinary files in `components/react`.

- Change one: edit `button.tsx`.
- Add one: create `tabs.tsx` and add a line to `index.json`: `"tabs": "Several views in one place"`.
- Add a block: create `blocks/pricing.tsx` and a line in `blocks/index.json`. It imports components as `"../button"` and lands in `components/ui/blocks`, or in the folder `blocks` from `jasro.json`. Parts of a big block go to a folder with its name: `blocks/pricing/plan-card.tsx`. They import components as `"../../button"` and need no line in `index.json`.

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
