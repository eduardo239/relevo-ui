/** Utilitários de cor usados por `createTheme` e pelos testes de contraste. */
export type RGB = [number, number, number];

export function parseHex(hex: string): RGB {
  let h = hex.trim().replace(/^#/, "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  if (!/^[0-9a-f]{6}$/i.test(h)) throw new Error(`relevo-ui: cor inválida "${hex}". Use hexadecimal, como #a5dcc6.`);
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;
}

export const toHex = (c: RGB) => "#" + c.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("");
export const triplet = (hex: string) => parseHex(hex).join(" ");

/** Mistura `a` com `b`; `t` = 0 devolve `a`, 1 devolve `b`. */
export function mix(a: string, b: string, t: number): string {
  const x = parseHex(a);
  const y = parseHex(b);
  return toHex(x.map((v, i) => v + (y[i]! - v) * t) as RGB);
}

export function luminance(hex: string): number {
  const [r, g, b] = parseHex(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  }) as RGB;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Razão de contraste WCAG entre duas cores (1 a 21). */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

/** Escurece ou clareia `color` até atingir `ratio` de contraste contra todos os fundos. */
export function ensureContrast(color: string, grounds: string[], ratio: number): string {
  const ok = (c: string) => grounds.every((g) => contrast(c, g) >= ratio);
  const target = luminance(grounds[0]!) > 0.18 ? "#000000" : "#ffffff";
  for (let t = 0; t <= 1; t += 0.04) {
    const c = mix(color, target, t);
    if (ok(c)) return c;
  }
  return target;
}
