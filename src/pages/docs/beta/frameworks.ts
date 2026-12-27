import { m } from "@/paraglide/messages.js";

/**
 * Платформы и то, на чём для них пишут.
 * Electron, Tauri и Ionic здесь не нужны: внутри них работает код для веба.
 */
export const platforms = [
  {
    id: "web",
    title: m.beta_platform_web,
    frameworks: ["React", "HTML", "Vue", "Svelte", "Angular", "Solid", "Astro", "Lit"],
  },
  {
    id: "desktop",
    title: m.beta_platform_desktop,
    frameworks: [
      "C++ Qt",
      "C++ ImGui",
      "C# WPF",
      "C# WinUI",
      "C# Avalonia",
      "Java JavaFX",
      "Python PySide",
      "Rust egui",
    ],
  },
  {
    id: "mobile",
    title: m.beta_platform_mobile,
    frameworks: [
      "React Native",
      "Flutter",
      "SwiftUI",
      "UIKit",
      "Compose",
      "Android XML",
      ".NET MAUI",
    ],
  },
] as const;

export type Framework = (typeof platforms)[number]["frameworks"][number];

export const frameworks: readonly Framework[] = platforms.flatMap(
  (platform): readonly Framework[] => platform.frameworks,
);

export type Platform = (typeof platforms)[number];

export const platformOf = (framework: Framework): Platform =>
  platforms.find((platform) => platform.frameworks.some((name) => name === framework))!;

/** Для остальных код на странице пока только образец. */
export const isReady = (framework: Framework) => framework === "React" || framework === "HTML";

/** Другие слова, по которым человек может искать. */
const keywords: Partial<Record<Framework, string>> = {
  React: "next jsx javascript typescript",
  HTML: "css tailwind javascript",
  Vue: "nuxt javascript typescript",
  Svelte: "sveltekit javascript typescript",
  Angular: "typescript",
  Solid: "jsx javascript typescript",
  Lit: "web components javascript",
  "C++ Qt": "cpp windows linux macos",
  "C++ ImGui": "cpp games",
  "C# WPF": "csharp dotnet .net xaml windows",
  "C# WinUI": "csharp dotnet .net xaml windows",
  "C# Avalonia": "csharp dotnet .net xaml windows linux macos",
  "Java JavaFX": "windows linux macos",
  "Python PySide": "pyqt qt windows linux macos",
  "Rust egui": "windows linux macos",
  "React Native": "expo ios android iphone javascript typescript",
  Flutter: "dart ios android iphone",
  SwiftUI: "swift ios iphone apple",
  UIKit: "swift ios iphone apple",
  Compose: "kotlin jetpack android",
  "Android XML": "kotlin java views",
  ".NET MAUI": "csharp c# dotnet xaml ios android",
};

/** Подходит, если каждое слово запроса есть в названии или в похожих словах. */
export function matches(framework: Framework, query: string) {
  const text = `${framework} ${keywords[framework] ?? ""}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word));
}
