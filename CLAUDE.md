# Jasro

## UI components

- The library is in `packages/ui` (npm package `jasro-ui`), its components in
  `packages/ui/components/react`. The website imports them as `@jasro/button.tsx`.
- Build UI from Jasro components. If one is missing, add it to the library when it is useful to
  library users, otherwise keep it in `src/components/`.
- A component is one `name.tsx`, listed in `index.json`. Style it with Tailwind classes and the theme
  colors from `packages/ui/src/theme.ts`; pass `className` through `twMerge`. Inside the library use relative imports without `.tsx`: these files are copied into users' projects as they are.
- Never edit `packages/ui/registry` and `packages/ui/dist`, the build creates them.

## Conventions

- Imports use the `@/` alias with file extensions (`@/lib/utils.ts`), no relative paths.
- Routes live in `src/apps/routes/`, page code in `src/pages/`, styles in `src/apps/styles/index.css`.
- UI texts go to `messages/{locale}.json` and are used as `m.key()` during render, never at module
  level. Every new text needs all locales.
- Check with `pnpm check`, `pnpm build` and `pnpm ui:test`.
