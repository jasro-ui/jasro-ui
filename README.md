# Jasro

The Jasro component library and its website in one project.

- `packages/ui`: the library, published to npm as `jasro-ui`
- everything else: the website (React 19, TanStack Start on Vite, TypeScript, Tailwind CSS v4, Paraglide i18n)

## Components

Components live in `packages/ui/components/react`. The website uses these same files, so an edit shows up on the site at once.

To add one, for example tabs:

1. Create `tabs.tsx` in `packages/ui/components/react`. Style it with Tailwind classes and theme colors: `bg-primary`, `text-fg`, `border-line`.
2. Add a line to `index.json` there: `"tabs": "Several views in one place"`.
3. Use it on the website: `import { Tabs } from "@jasro/tabs.tsx"`.

## Publishing

1. Raise `version` in `packages/ui/package.json`. npm does not accept the same version twice.
2. Run `pnpm ui:publish`. It builds the package and runs the tests first.

## Scripts

```bash
pnpm dev      # dev server
pnpm build    # typecheck + prerendered production build
pnpm preview  # serve the production build
pnpm check    # format, lint and types
pnpm i18n     # compile messages/ into src/paraglide
pnpm ui:test  # build and test the library
```

Static site is written to `dist/client`. Set `VITE_SITE_URL` (see `.env.example`) before a
production build: canonical, hreflang and `sitemap.xml` need the real domain.

## Structure

- `src/apps/routes/` — file-based routes (`routeTree.gen.ts` is generated automatically)
- `src/router.tsx`, `src/server.ts` — router and server entry, locale is resolved here
- `src/components/` — parts shared by all pages: header, sidebar, logo
- `src/lib/seo.ts` — `seo()` helper for the route `head`
- `src/apps/styles/index.css` — Tailwind and the Jasro theme
- `messages/{locale}.json` — UI texts, `project.inlang/settings.json` — list of locales

## Localization

English is served from `/`, other locales from `/{locale}/...`. Use texts as `m.key()` and call them
during render, not at module level: the server handles several locales at once.

To add a page: create a route, use `seo()` in its `head`, add the path to `localizedPages` in
`vite.config.ts`.
