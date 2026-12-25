/** An expected problem: shown to the user as one line, without a stack trace. */
export class CliError extends Error {}

const color = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code: number, text: string) => (color ? `\x1b[${code}m${text}\x1b[0m` : text);

export const log = {
  done: (text: string) => console.log(`${paint(32, "✔")} ${text}`),
  skip: (text: string) => console.log(`${paint(33, "-")} ${text}`),
  info: (text: string) => console.log(text),
  error: (text: string) => console.error(`${paint(31, "✖")} ${text}`),
};
