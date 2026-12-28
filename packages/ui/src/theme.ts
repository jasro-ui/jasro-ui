const DARK = `  color-scheme: dark;
  --jasro-bg: #0c0c0c;
  --jasro-fg: #f2f2f2;
  --jasro-muted: #a0a0a0;
  --jasro-surface: #131313;
  --jasro-line: #333333;
  --jasro-border: #686868;
  --jasro-primary: #f2f2f2;
  --jasro-primary-fg: #111111;
  --jasro-danger: #ff8a8a;
  --jasro-danger-fg: #111111;`;

/** Starter theme. It is copied into the user's project, who then owns it. */
export const THEME = `/* Jasro theme. This file is yours: change any value.
   Dark mode follows the system. To force one: <html data-theme="dark"> or "light". */
@theme inline {
  --color-bg: var(--jasro-bg);
  --color-fg: var(--jasro-fg);
  --color-muted: var(--jasro-muted);
  --color-surface: var(--jasro-surface);
  --color-line: var(--jasro-line);
  --color-field: var(--jasro-border);
  --color-primary: var(--jasro-primary);
  --color-primary-fg: var(--jasro-primary-fg);
  --color-danger: var(--jasro-danger);
  --color-danger-fg: var(--jasro-danger-fg);

  /* The thickness of every border and divider. */
  --default-border-width: var(--jasro-line-width);

  /* See-through fills made of the text color: fields, quiet buttons, their hover. */
  --color-faint: color-mix(in oklab, var(--jasro-fg) 3%, transparent);
  --color-soft: color-mix(in oklab, var(--jasro-fg) 8%, transparent);
  --color-strong: color-mix(in oklab, var(--jasro-fg) 13%, transparent);
}

:root {
  color-scheme: light;
  --jasro-bg: #ffffff;
  --jasro-fg: #111111;
  --jasro-muted: #666666;
  --jasro-surface: #fafafa;
  --jasro-line: #e2e2e2;
  --jasro-border: #929292;
  --jasro-primary: #111111;
  --jasro-primary-fg: #ffffff;
  --jasro-danger: #b42323;
  --jasro-danger-fg: #ffffff;

  --jasro-line-width: 1px;

  /* Corners: change the first one and the others follow. */
  --jasro-radius: 10px;
  --jasro-radius-sm: calc(var(--jasro-radius) * 0.75); /* items, badges */
  --jasro-radius-lg: calc(var(--jasro-radius) * 1.25); /* menus, messages */
  --jasro-radius-xl: calc(var(--jasro-radius) * 1.6); /* cards, dialogs */

  /* Animations: set all three speeds to 0ms to turn them off everywhere. */
  --jasro-speed-fast: 120ms;
  --jasro-speed: 200ms;
  --jasro-speed-slow: 300ms;
  --jasro-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

[data-theme="dark"] {
${DARK}
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
${DARK.replace(/^/gm, "  ")}
  }
}
`;
