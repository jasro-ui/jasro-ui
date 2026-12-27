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
  --jasro-radius: 10px;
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
