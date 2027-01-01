# Jasro

## UI components

- The library is in `packages/ui` (npm package `jasro-ui`), its components in
  `packages/ui/components/react`. The website imports them as `@jasro/button.tsx`.
- Build UI from Jasro components. If one is missing, add it to the library when it is useful to
  library users, otherwise keep it in `src/components/`.
- A component is one `name.tsx`, listed in `index.json`. Style it with Tailwind classes and the theme
  colors from `packages/ui/src/theme.ts`; pass `className` through `twMerge`. Inside the library use relative imports without `.tsx`: these files are copied into users' projects as they are.
- Never edit `packages/ui/registry` and `packages/ui/dist`, the build creates them.

## Design

- Colors, corners and animation speeds come only from the theme: `bg-surface`,
  `rounded-(--jasro-radius-sm)`, `duration-(--jasro-speed)`. No hex values or custom numbers in
  components and pages. If a value is missing, add it to the theme first.
- The theme is written twice: `packages/ui/src/theme.ts` for users and `src/apps/styles/index.css`
  for the website. Change both together, and the preview of both themes in
  `src/pages/home/components/details.tsx`. A new color also goes on the Colors page
  (`src/pages/docs/colors`), and if it is a gray, in the shades of the theme builder
  (`src/pages/themes/build-theme.ts`), which writes the file from `theme.ts`.
- Spacing is the Tailwind scale, one step is 4px. Other steps only for optical fixes inside a component:
  - 1 (4px): around the items of menus and lists
  - 2 (8px): between buttons in a row, between an icon and text
  - 2.5 (10px): on the sides of fields and menu items
  - 3 (12px): on the sides of buttons and tabs
  - 4 (16px): inside toasts and Radio cards
  - 5 (20px): inside cards
  - 6 (24px): inside dialogs and above their buttons
  - 12 (48px): between the heading of a section and its content
  - 24 (96px): between the sections of a page
- Plain borders are `border`: their thickness is `--jasro-line-width` (1px). The focus outline is
  `outline-2`.
- Corners: `--jasro-radius-sm` for badges, keys and menu items, `--jasro-radius` for buttons and
  fields, `-lg` for menus and toasts, `-xl` for cards and dialogs.
- Headings and paragraphs on the website are `Heading`, `Text` and `Code` from
  `@jasro/typography.tsx`. Buttons, links and labels may use `text-sm` or `text-xs`. No other sizes;
  the only exception is the main heading of the home page.
- Headings of the home page have an accent: the main part is bright, the rest is `text-muted`. Put the
  main part between asterisks in the message and render it with `AccentText`. No second font.

## Blocks

- A block is a ready part of a page made of Jasro components: `packages/ui/components/react/blocks/name.tsx`
  and a line in `blocks/index.json`. It imports components as `"../button"`. Its name must differ from
  all components, because `npx jasro-ui add name` is one for both.
- A block of several components is split: `blocks/name.tsx` puts them together, every part is a file in
  `blocks/name/`, and the example data is there too. Parts import components as `"../../button"` and have
  no line in `index.json`. The website shows these files next to the code by itself.
- Texts inside a block are English and written in place: users change them in their own copy. What a
  user connects (sending data, addresses of links) goes in props.
- On the website every block has its own page, `/blocks/name`. A new block needs: an item in its
  section of `src/pages/blocks/blocks-list.ts` (the sidebar, the page and the search read it), a line
  in `lazy-blocks.ts` (so that a page loads only its own blocks), a preview in `blocks-preview.tsx`,
  texts in both locales and a line in `localizedPages` in `vite.config.ts`. The route is one for all blocks.
- Another look of the same block is a variant, not a new page: add it to `variants` of the block in
  `blocks-list.ts`, and `/view/name` to `hiddenPages` in `vite.config.ts`.

## Docs sidebar

- Sections: how to start and use the library (Installation, MCP). Components: only components, in
  alphabetical order. Foundations come last: what all components share (Colors, Typography).
- A new page needs a route, an item in `src/pages/docs/docs-pages.ts` (the sidebar and the search read it), a line in `localizedPages` in
  `vite.config.ts`, and `prev`/`next` links on the neighboring pages in the sidebar order.
- Mark the components of the latest batch with `isNew: true` in `docs-pages.ts` (the New label in the
  sidebar) and take it off the previous batch.
- A page outside `/docs/components/`, or a foundation inside it, also goes to `sections` of the
  "Docs" link in `src/components/site-header.tsx`.

## Conventions

- Imports use the `@/` alias with file extensions (`@/lib/utils.ts`), no relative paths.
- Routes live in `src/apps/routes/`, page code in `src/pages/`, styles in `src/apps/styles/index.css`.
- UI texts go to `messages/{locale}.json` and are used as `m.key()` during render, never at module
  level. Every new text needs all locales.
- Check with `pnpm check`, `pnpm build` and `pnpm ui:test`.
