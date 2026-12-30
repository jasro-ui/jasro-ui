// Put into the page after the imports of the component and its styles, see server.ts.
import { Component, createElement, type ComponentType, type ReactNode } from "react";
import { createRoot } from "react-dom/client";

/** First tries the component with its name inside, then empty, then explains what to do. */
class Attempt extends Component<{ attempts: ReactNode[]; name: string }, { failed: number; reason: string; isBroken: boolean }> {
  override state = { failed: 0, reason: "", isBroken: false };

  override componentDidCatch(error: Error) {
    this.setState(({ failed }) => ({ failed: failed + 1, reason: error.message, isBroken: false }));
  }

  static getDerivedStateFromError() {
    return { isBroken: true };
  }

  override render() {
    const { attempts, name } = this.props;
    const { failed, reason, isBroken } = this.state;
    if (isBroken) return null;
    if (failed < attempts.length) return createElement("div", { key: failed, style: { display: "contents" } }, attempts[failed]);
    return createElement(
      "p",
      { "data-jasro-failed": reason, style: { maxWidth: "26rem", font: "14px/1.5 system-ui" } },
      `${name} needs an example: other parts inside or its own props. Create ${name}.preview.tsx next to it and export a component by default. It will appear here.`,
    );
  }
}

export function show(story: Record<string, unknown>, name: string, isBlock: boolean) {
  const isComponent = (value: unknown) => typeof value === "function" || (typeof value === "object" && value !== null && "$$typeof" in value);
  const plain = (text: string) => text.replaceAll("-", "").toLowerCase();
  const exported = Object.entries(story).filter(([key, value]) => /^[A-Z]/.test(key) && isComponent(value));
  const found = story.default ?? (exported.find(([key]) => plain(key) === plain(name)) ?? exported[0])?.[1];
  const title = name.charAt(0).toUpperCase() + name.slice(1).replaceAll("-", " ");
  const Example = found as ComponentType<{ children?: ReactNode }> | undefined;

  const attempts = !Example ? [] : story.default || isBlock ? [createElement(Example)] : [createElement(Example, null, title), createElement(Example)];
  const content = createElement(Attempt, { attempts, name });
  const place = document.getElementById("jasro-preview");
  if (!place) return;
  if (!isBlock) Object.assign(place.style, { display: "grid", placeItems: "center", minHeight: "100dvh", padding: "24px", boxSizing: "border-box" });
  Object.assign(document.body.style, { margin: "0", background: "var(--jasro-bg)", color: "var(--jasro-fg)" });
  createRoot(place).render(content);
}
