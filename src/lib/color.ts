/** Красный, зелёный и синий от 0 до 255 из записи #rrggbb. */
const channels = (hex: string) =>
  [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16));

/** Яркость по WCAG: 0 у чёрного, 1 у белого. */
export function luminance(hex: string) {
  const [r, g, b] = channels(hex).map((value) => {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

/** Контраст двух цветов: от 1 до 21. */
export function contrast(a: string, b: string) {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light! + 0.05) / (dark! + 0.05);
}

/** Чёрная или белая подпись: смотря что лучше видно на этом цвете. */
export const labelOn = (hex: string) => (luminance(hex) > 0.179 ? "#000000" : "#ffffff");

/** Смешивает цвета: при share 0 остаётся первый, при 1 второй. */
export function mix(from: string, to: string, share: number) {
  const target = channels(to);
  const mixed = channels(from).map((value, index) =>
    Math.round(value + (target[index]! - value) * share)
      .toString(16)
      .padStart(2, "0"),
  );
  return `#${mixed.join("")}`;
}
