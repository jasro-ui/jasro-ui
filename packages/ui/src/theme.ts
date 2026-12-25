const DARK = `  --jasro-bg: #0f1115;
  --jasro-fg: #eceef2;
  --jasro-muted: #9aa1ad;
  --jasro-surface: #171a20;
  --jasro-border: #6b7280;
  --jasro-primary: #8b9cff;
  --jasro-primary-fg: #0f1115;
  --jasro-danger: #ff8a8a;
  --jasro-danger-fg: #0f1115;`;

/** Starter theme. It is copied into the user's project, who then owns it. */
export const THEME = `/* Jasro theme. This file is yours: change any value.
   Dark mode follows the system. To force one: <html data-theme="dark"> or "light". */
:root {
  --jasro-bg: #ffffff;
  --jasro-fg: #171a20;
  --jasro-muted: #5b6472;
  --jasro-surface: #f5f6f8;
  --jasro-border: #868e9b;
  --jasro-primary: #3b4fe0;
  --jasro-primary-fg: #ffffff;
  --jasro-danger: #c62f2f;
  --jasro-danger-fg: #ffffff;
  --jasro-radius: 8px;
  --jasro-font: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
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
