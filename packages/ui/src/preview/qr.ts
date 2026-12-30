// A QR code for a short address: bytes, the lowest error correction, versions 1 to 5 (up to 106 bytes).
// One block of error correction in all of them, which keeps the code small.
const VERSIONS = [
  { data: 19, check: 7 },
  { data: 34, check: 10 },
  { data: 55, check: 15 },
  { data: 80, check: 20 },
  { data: 108, check: 26 },
];

const EXP: number[] = [];
const LOG: number[] = [];
for (let i = 0, value = 1; i < 255; i++) {
  EXP[i] = value;
  LOG[value] = i;
  value = value & 128 ? (value << 1) ^ 285 : value << 1;
}
const multiply = (a: number, b: number) => (a && b ? (EXP[((LOG[a] ?? 0) + (LOG[b] ?? 0)) % 255] ?? 0) : 0);

/** Reed-Solomon: bytes that let a camera restore a damaged code. */
function checkBytes(data: number[], count: number): number[] {
  let divisor = [1];
  for (let i = 0; i < count; i++) {
    const next = [...divisor, 0];
    for (const [j, value] of divisor.entries()) next[j + 1] = (next[j + 1] ?? 0) ^ multiply(value, EXP[i] ?? 0);
    divisor = next;
  }
  const rest = [...data, ...Array<number>(count).fill(0)];
  for (let i = 0; i < data.length; i++) {
    const factor = rest[i] ?? 0;
    for (const [j, value] of divisor.entries()) rest[i + j] = (rest[i + j] ?? 0) ^ multiply(value, factor);
  }
  return rest.slice(data.length);
}

/** Rows of dark and light squares. Undefined: the text is too long. */
export function qrCode(text: string): boolean[][] | undefined {
  const bytes = [...new TextEncoder().encode(text)];
  const index = VERSIONS.findIndex(({ data }) => bytes.length + 2 <= data);
  const version = VERSIONS[index];
  if (!version) return undefined;

  const bits = [...`0100${bytes.length.toString(2).padStart(8, "0")}${bytes.map((byte) => byte.toString(2).padStart(8, "0")).join("")}0000`];
  const data: number[] = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) data.push(Number.parseInt(bits.slice(i, i + 8).join(""), 2));
  for (let pad = 236; data.length < version.data; pad ^= 236 ^ 17) data.push(pad);
  const stream = [...data, ...checkBytes(data, version.check)].flatMap((byte) => [7, 6, 5, 4, 3, 2, 1, 0].map((bit) => ((byte >> bit) & 1) === 1));

  const size = 21 + index * 4;
  const cells: (boolean | undefined)[][] = Array.from({ length: size }, () => Array<boolean | undefined>(size).fill(undefined));
  const set = (x: number, y: number, isDark: boolean) => {
    const row = cells[y];
    if (row && x >= 0 && x < size) row[x] = isDark;
  };
  const square = (cx: number, cy: number, reach: number, isDark: (distance: number) => boolean) => {
    for (let y = -reach; y <= reach; y++) for (let x = -reach; x <= reach; x++) set(cx + x, cy + y, isDark(Math.max(Math.abs(x), Math.abs(y))));
  };
  for (let i = 8; i < size - 8; i++) {
    set(i, 6, i % 2 === 0);
    set(6, i, i % 2 === 0);
  }
  for (const [x, y] of [[3, 3], [size - 4, 3], [3, size - 4]] as const) square(x, y, 4, (distance) => distance !== 2 && distance !== 4);
  if (index > 0) square(size - 7, size - 7, 2, (distance) => distance !== 1);

  // Mask 0 with the level L. The value is fixed, so there is nothing to compute.
  const format = [..."111011111000100"].map((bit) => bit === "1");
  for (const [i, isDark] of format.entries()) {
    const near = i < 6 ? i : i < 8 ? i + 1 : 14 - i;
    if (i < 8) set(near, 8, isDark);
    else set(8, i === 8 ? 7 : near, isDark);
    if (i < 7) set(8, size - 1 - i, isDark);
    else set(size - 15 + i, 8, isDark);
  }
  set(8, size - 8, true);

  let next = 0;
  for (let right = size - 1, up = true; right > 0; right -= 2, up = !up) {
    if (right === 6) right--;
    for (let step = 0; step < size; step++) {
      const y = up ? size - 1 - step : step;
      for (const x of [right, right - 1]) {
        if (cells[y]?.[x] !== undefined) continue;
        set(x, y, (stream[next++] ?? false) !== ((x + y) % 2 === 0));
      }
    }
  }
  return cells.map((row) => row.map(Boolean));
}

/** Two rows in one line. Colors are set directly: a code must be dark on white in any terminal. */
export function drawQr(rows: boolean[][]): string {
  const size = rows.length;
  const at = (x: number, y: number) => rows[y]?.[x] ?? false;
  const lines: string[] = [];
  for (let y = -2; y < size + 2; y += 2) {
    let line = "";
    for (let x = -2; x < size + 2; x++) line += `\x1b[${at(x, y) ? 30 : 97};${at(x, y + 1) ? 40 : 107}m▀`;
    lines.push(`  ${line}\x1b[0m`);
  }
  return lines.join("\n");
}
