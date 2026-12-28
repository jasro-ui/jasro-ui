export type TokenKind =
  | "comment"
  | "string"
  | "keyword"
  | "number"
  | "function"
  | "type"
  | "tag"
  | "attribute";

export interface Token {
  text: string;
  /** Нет у обычного текста и знаков. */
  kind?: TokenKind;
}

/** Общий список для всех языков из документации. */
const keywords = new Set(
  (
    "import from export default function return const let var val fun fn func def class struct enum " +
    "interface extends implements new async await if else for while switch case break continue try " +
    "catch finally throw typeof instanceof in as of use mut self this static auto void public " +
    "private protected true false null undefined None True False"
  ).split(" "),
);

/** У этих тегов HTML нет закрывающей пары. */
const voidTags = new Set(["area", "br", "col", "hr", "img", "input", "link", "meta", "source"]);

const shellCommand = /^(?:npx|npm|pnpm|yarn|bunx?)\s/;

const codePattern =
  /(?<comment>\/\/.*|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->)|(?<include>#include)(?<path>\s*<[^>\n]+>)?|(?<string>"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\[\s\S])*`)|(?<tag>(?<![\w)\]])<\/?(?:[A-Za-z][\w.:-]*|(?=>)))|(?<number>#(?:[\da-f]{6}|[\da-f]{3})\b|\b\d[\w.]*)|(?<word>[\p{L}_$][\p{L}\d_$]*)|(?<other>[\s\S])/uy;
const tagPattern =
  /(?<string>"[^"]*"|'[^']*')|(?<end>\/?>)|(?<open>\{)|(?<attribute>[^\s=>"'{}/]+)|(?<other>[\s\S])/uy;
const textPattern =
  /(?<comment><!--[\s\S]*?-->)|(?<tag><\/?(?:[A-Za-z][\w.:-]*|(?=>)))|(?<open>\{)|(?<other>[^<{]+|[\s\S])/uy;

/**
 * Где сейчас находится разбор. `code` и `text` — содержимое тега, `braces` — код в фигурных скобках,
 * `tag` — сам тег с атрибутами.
 */
type Mode = "code" | "braces" | "text" | "tag";

/** Делит код на части для подсветки. Склеенные обратно, они дают исходную строку. */
export function highlight(code: string): Token[] {
  if (shellCommand.test(code)) return highlightShell(code);

  const tokens: Token[] = [];
  const modes: Mode[] = ["code"];
  let tagName = "";
  let index = 0;

  const add = (text: string, kind?: TokenKind) => {
    const last = tokens.at(-1);
    if (last && last.kind === kind) last.text += text;
    else tokens.push({ text, kind });
  };

  while (index < code.length) {
    const mode = modes.at(-1);
    const pattern = mode === "tag" ? tagPattern : mode === "text" ? textPattern : codePattern;
    pattern.lastIndex = index;
    const match = pattern.exec(code)!;
    const text = match[0];
    const groups = match.groups!;
    const before = code.slice(Math.max(0, index - 2), index);
    index += text.length;

    if (groups.comment) add(text, "comment");
    else if (groups.string) add(text, "string");
    else if (groups.number) add(text, "number");
    else if (groups.attribute) add(text, "attribute");
    else if (groups.include) {
      add(groups.include, "keyword");
      if (groups.path) add(groups.path, "string");
    } else if (groups.tag) {
      tagName = text;
      const name = text.replace(/^<\/?/, "");
      add(text.slice(0, text.length - name.length));
      if (name) add(name, "tag");
      modes.push("tag");
    } else if (groups.end) {
      add(text);
      modes.pop();
      if (tagName.startsWith("</")) {
        if (modes.length > 1) modes.pop();
      } else if (text === ">" && !voidTags.has(tagName.slice(1))) {
        modes.push(tagName === "<script" || tagName === "<style" ? "code" : "text");
      }
    } else if (groups.word) add(text, wordKind(text, before, code.slice(index)));
    else {
      add(text);
      if (text === "{") modes.push("braces");
      else if (text === "}" && mode === "braces") modes.pop();
    }
  }

  return tokens;
}

function wordKind(word: string, before: string, after: string): TokenKind | undefined {
  const isMember = /[^.]\.$|^\.$|::$|->$/.test(before);
  const isKey = /^\??:(?!:)/.test(after);
  if (keywords.has(word) && !isMember && !isKey) return "keyword";
  if (/^\s?\(/.test(after)) return "function";
  if (/^\p{Lu}/u.test(word) && !isKey) return "type";
}

/** Команда: программа выделена как функция, остальное как строка. */
function highlightShell(code: string): Token[] {
  const [program = ""] = code.split(/\s/, 1);
  return [
    { text: program, kind: "function" },
    { text: code.slice(program.length), kind: "string" },
  ];
}
