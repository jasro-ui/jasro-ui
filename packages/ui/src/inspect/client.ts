// Runs in the browser. Everything it shows lives in a shadow root, so styles do not mix with the page.
interface Target {
  name: string;
  file: string;
  line: number;
  classes?: string;
  isPartial: boolean;
  current: Record<string, string | undefined>;
  text?: string;
  undo: number;
}
interface Hot {
  on(event: string, listener: (data: { id: number; result?: Target; error?: string }) => void): void;
  send(event: string, data: unknown): void;
}

const hot = (import.meta as unknown as { hot?: Hot }).hot;
const AT = "data-jasro-at";
const USE = "data-jasro-use";

const FG = ["fg", "muted", "primary", "danger", "primary-fg"];
const BG = ["bg", "surface", "soft", "strong", "primary", "danger"];
const FILL: Record<string, string> = {
  soft: "color-mix(in oklab, var(--jasro-fg) 8%, var(--jasro-bg))",
  strong: "color-mix(in oklab, var(--jasro-fg) 13%, var(--jasro-bg))",
};
const SIZES = ["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl"];
const WEIGHTS = ["normal", "medium", "semibold", "bold"];
const CORNERS: [label: string, name: string][] = [
  ["0", "rounded-none"],
  ["S", "rounded-(--jasro-radius-sm)"],
  ["M", "rounded-(--jasro-radius)"],
  ["L", "rounded-(--jasro-radius-lg)"],
  ["XL", "rounded-(--jasro-radius-xl)"],
  ["Full", "rounded-full"],
];

const CSS = `
:host { all: initial; }
* { box-sizing: border-box; margin: 0; font: 500 12px/16px ui-sans-serif, system-ui, sans-serif; }
.frame { position: fixed; z-index: 2147483646; pointer-events: none; border: 2px solid #3b82f6; border-radius: 4px; }
.frame span { position: absolute; left: -2px; top: 100%; margin-top: 4px; padding: 3px 7px; border-radius: 6px;
  background: #111; color: #fff; white-space: nowrap; }
.frame.up span { top: auto; bottom: 100%; margin: 0 0 4px; }
.panel { position: fixed; z-index: 2147483647; right: 16px; top: 16px; width: 296px; max-width: calc(100vw - 32px);
  max-height: calc(100vh - 32px); overflow: auto; display: grid; gap: 12px; padding: 14px; border-radius: 16px;
  border: 1px solid #333; background: #0c0c0c; color: #f2f2f2; box-shadow: 0 16px 48px #0008; color-scheme: dark; }
[hidden] { display: none !important; }
.head { display: flex; align-items: center; gap: 6px; }
.head b { font-size: 14px; font-weight: 600; margin-right: auto; overflow: hidden; text-overflow: ellipsis; }
.row { display: grid; gap: 6px; }
.row > span, .hint { color: #a0a0a0; }
.list { display: flex; flex-wrap: wrap; gap: 4px; }
button, input, textarea { border: 1px solid #333; border-radius: 8px; background: #1a1a1a; color: inherit; }
button { padding: 5px 9px; cursor: pointer; }
button:hover { background: #262626; }
button[aria-pressed=true] { background: #f2f2f2; border-color: #f2f2f2; color: #111; }
button:disabled { opacity: .4; cursor: default; }
button:focus-visible, input:focus-visible, textarea:focus-visible { outline: 2px solid #3b82f6; outline-offset: 1px; }
input, textarea { width: 100%; padding: 7px 9px; font-weight: 400; }
textarea { resize: vertical; min-height: 56px; font-family: ui-monospace, monospace; }
.color { border-color: #5c5c5c; width: 28px; height: 28px; padding: 0; border-radius: 8px; }
.color[aria-pressed=true] { outline: 2px solid #3b82f6; outline-offset: 1px; }
.three { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
.file { justify-self: start; padding: 0; border: 0; background: none; color: #a0a0a0; text-align: left; word-break: break-all; }
.file:hover { background: none; color: #f2f2f2; text-decoration: underline; }
.error { color: #ff8a8a; }`;

function start(hot: Hot) {
  const host = document.createElement("jasro-inspect");
  const shadow = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = CSS;
  const frame = document.createElement("div");
  frame.className = "frame";
  frame.hidden = true;
  const label = document.createElement("span");
  frame.append(label);
  const panel = document.createElement("div");
  panel.className = "panel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Jasro inspect");
  shadow.append(style, frame, panel);

  let count = 0;
  const waiting = new Map<number, { resolve(result: Target): void; reject(error: Error): void }>();
  hot.on("jasro:answer", ({ id, result, error }) => {
    const request = waiting.get(id);
    waiting.delete(id);
    if (result) request?.resolve(result);
    else request?.reject(new Error(error));
  });
  const ask = (type: string, data: object = {}) =>
    new Promise<Target>((resolve, reject) => {
      waiting.set(++count, { resolve, reject });
      hot.send("jasro:ask", { id: count, type, ...data });
    });

  /** The chosen element of the page. */
  let element: Element | undefined;
  /** "use": only this place. "at": the component itself, so every place where it is. */
  let scope: "use" | "at" = "at";

  const attributeOf = (item: Element, name: "use" | "at") => item.getAttribute(name === "use" ? USE : AT) ?? undefined;
  const fileOf = (at: string | undefined) => at?.replace(/:\d+$/, "").split("/").pop() ?? "";
  /** The closest element we know the code of, except our own panel. */
  const elementAt = (x: number, y: number) => {
    const found = document.elementFromPoint(x, y);
    return found === host ? undefined : (found?.closest(`[${AT}], [${USE}]`) ?? undefined);
  };

  function outline(item: Element | undefined) {
    if (!host.isConnected) document.documentElement.append(host);
    frame.hidden = !item?.isConnected;
    if (!item || frame.hidden) return;
    const box = item.getBoundingClientRect();
    Object.assign(frame.style, {
      left: `${box.left - 2}px`,
      top: `${box.top - 2}px`,
      width: `${box.width + 4}px`,
      height: `${box.height + 4}px`,
    });
    frame.classList.toggle("up", box.bottom + 32 > innerHeight);
    label.textContent = `${item.localName} · ${fileOf(attributeOf(item, "use") ?? attributeOf(item, "at"))}`;
  }

  function close() {
    element = undefined;
    panel.hidden = true;
    outline(undefined);
  }

  const make = <K extends keyof HTMLElementTagNameMap>(tag: K, props: object = {}, ...inside: (Node | string)[]) => {
    const item = Object.assign(document.createElement(tag), props);
    item.append(...inside);
    return item;
  };
  const row = (title: string, ...inside: Node[]) => make("div", { className: "row" }, make("span", {}, title), ...inside);

  async function run(work: Promise<Target>) {
    try {
      const target = await work;
      if (element) show(target);
    } catch (error) {
      panel.querySelector(".error")?.remove();
      panel.append(make("p", { className: "error" }, (error as Error).message));
    }
  }
  const change = (type: string, data: object) => {
    const at = element && attributeOf(element, scope);
    if (at) void run(ask(type, { at, ...data }));
  };

  function show(target: Target) {
    const item = element;
    if (!item) return;
    const { current } = target;
    // Rebuilt after every change: the field one types in must not lose the cursor.
    const focused = (shadow.activeElement as HTMLElement | null)?.dataset.key;
    const [use, at] = [attributeOf(item, "use"), attributeOf(item, "at")];

    const undo = make("button", { type: "button", disabled: target.undo === 0, onclick: () => void undoLast() }, "Undo");
    const exit = make("button", { type: "button", onclick: close }, "✕");
    exit.setAttribute("aria-label", "Close");
    const parts: Node[] = [make("div", { className: "head" }, make("b", {}, `<${target.name}>`), undo, exit)];

    parts.push(
      make(
        "button",
        {
          type: "button",
          className: "file",
          title: "Open in the editor",
          onclick: () => void fetch(`/__open-in-editor?file=${encodeURIComponent(`${target.file}:${target.line}`)}`),
        },
        `${target.file}:${target.line}`,
      ),
    );

    if (use && at) {
      const choice = (value: typeof scope, title: string) => {
        const button = make("button", { type: "button", onclick: () => select(item, value) }, title);
        button.setAttribute("aria-pressed", String(scope === value));
        return button;
      };
      parts.push(row("Where to change", make("div", { className: "list" }, choice("use", "Only here"), choice("at", `Everywhere: ${fileOf(at)}`))));
    }

    if (target.text !== undefined) {
      const input = make("input", { value: target.text, onchange: () => change("text", { value: input.value }) });
      input.dataset.key = "text";
      input.setAttribute("aria-label", "Text");
      parts.push(row("Text", input));
    }

    if (target.classes === undefined) {
      parts.push(make("p", { className: "hint" }, "The classes here are put together by code. Click the file name to change them in the editor."));
    } else {
      const toggle = (group: string, name: string, title: string, color?: string) => {
        const isOn = current[group] === name;
        const button = make("button", { type: "button", title: name, onclick: () => change("class", { group, value: isOn ? "" : name }) });
        if (color) {
          button.className = "color";
          button.style.background = color;
          button.setAttribute("aria-label", title);
        } else button.textContent = title;
        button.dataset.key = `${group}:${name}`;
        button.setAttribute("aria-pressed", String(isOn));
        return button;
      };
      const colors = (group: string, prefix: string, names: string[]) =>
        make("div", { className: "list" }, ...names.map((name) => toggle(group, `${prefix}-${name}`, name, FILL[name] ?? `var(--jasro-${name})`)));
      const step = (group: string, prefix: string, title: string) => {
        const value = new RegExp(`^${prefix}-([\\d.]+)$`).exec(current[group] ?? "")?.[1] ?? "";
        const input = make("input", {
          type: "number", min: "0", max: "96", step: "0.5", value, placeholder: "–",
          onchange: () => change("class", { group, value: input.value && Number(input.value) >= 0 ? `${prefix}-${Number(input.value)}` : "" }),
        });
        input.dataset.key = group;
        input.setAttribute("aria-label", title);
        return row(title, input);
      };
      const classes = make("textarea", { value: target.classes, spellcheck: false, onchange: () => change("classes", { value: classes.value }) });
      classes.dataset.key = "classes";
      classes.setAttribute("aria-label", "Classes");

      parts.push(
        row("Text color", colors("color", "text", FG)),
        row("Background", colors("background", "bg", BG)),
        row("Text size", make("div", { className: "list" }, ...SIZES.map((name) => toggle("size", `text-${name}`, name)))),
        row("Weight", make("div", { className: "list" }, ...WEIGHTS.map((name) => toggle("weight", `font-${name}`, name)))),
        make("div", { className: "three" }, step("paddingX", "px", "Padding ↔"), step("paddingY", "py", "Padding ↕"), step("gap", "gap", "Gap")),
        row("Corners", make("div", { className: "list" }, ...CORNERS.map(([title, name]) => toggle("corners", name, title)))),
        row("Classes", classes),
      );
    }

    if (target.isPartial) {
      parts.push(make("p", { className: "hint" }, "Code adds more classes to this element. If a change is not visible, one of them wins."));
    }

    panel.replaceChildren(...parts);
    panel.hidden = false;
    if (focused) (panel.querySelector(`[data-key="${CSS_escape(focused)}"]`) as HTMLElement | null)?.focus();
    outline(item);
  }
  const CSS_escape = (text: string) => text.replace(/["\\]/g, "\\$&");

  async function undoLast() {
    const at = element && attributeOf(element, scope);
    try {
      await ask("undo");
    } catch (error) {
      return run(Promise.reject(error));
    }
    if (at) await run(ask("describe", { at }));
  }

  function select(item: Element, next: typeof scope) {
    // On the side where it does not cover the element.
    const { left, right } = item.getBoundingClientRect();
    const isLeft = item !== element && right > innerWidth - 328 && left > 328;
    if (item !== element) Object.assign(panel.style, isLeft ? { left: "16px", right: "auto" } : { left: "", right: "" });
    element = item;
    scope = next;
    void run(ask("describe", { at: attributeOf(item, next) }));
  }

  const stop = (event: Event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
  };
  const isOurs = (event: Event) => event.composedPath().includes(host);

  addEventListener("pointermove", (event) => {
    if (event.altKey && !isOurs(event)) outline(elementAt(event.clientX, event.clientY));
    else outline(element);
  }, true);
  // Without this the page would react as well: open a menu, follow a link.
  for (const type of ["pointerdown", "pointerup", "mousedown", "mouseup", "click"] as const) {
    addEventListener(type, (event) => {
      if (!event.altKey || event.button !== 0 || isOurs(event)) return;
      stop(event);
      const item = type === "pointerdown" && elementAt(event.clientX, event.clientY);
      if (item) select(item, attributeOf(item, "use") ? "use" : "at");
    }, true);
  }
  addEventListener("keydown", (event) => {
    // On Windows a single Alt opens the menu of the browser.
    if (event.key === "Alt") event.preventDefault();
    if (event.key === "Escape" && element) {
      stop(event);
      close();
    }
  }, true);
  addEventListener("keyup", (event) => {
    if (event.key === "Alt") outline(element);
  }, true);
  for (const type of ["scroll", "resize"]) addEventListener(type, () => outline(element), true);
  // What is typed in the panel must not reach the shortcuts of the page.
  for (const type of ["keydown", "keyup", "keypress"]) host.addEventListener(type, (event) => event.stopPropagation());

  // After a change React may put a new element in the place of the old one.
  new MutationObserver(() => {
    if (element && !element.isConnected) close();
    else if (element) outline(element);
  }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", AT, USE] });

  console.info("Jasro: hold Alt and click an element to change it");
}

if (hot && typeof document !== "undefined") start(hot);
export {};
