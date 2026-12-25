# Jasro

Light, simple UI components that you copy into your project and own.

```bash
npx jasro-ui init         # settings, theme, components folder
npx jasro-ui add button   # copies the button's code into your project
npx jasro-ui add          # lists all components
```

```tsx
import { Button } from "./components/ui/button";

<Button variant="outline" size="lg">Save</Button>
```

`init` creates `jasro.json` (settings) and `jasro.css` (colors, radius, font), and imports the theme in your app's entry file. `add` never replaces a file you already have unless you pass `--overwrite`.

React only for now. Requires Node 20 or newer.

## Adding or changing a component

Components are ordinary files in `components/react`.

- Change one: edit `button.tsx` or `button.css`.
- Add one: create `badge.tsx` and add a line to `index.json`: `"badge": "Small status label"`.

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
