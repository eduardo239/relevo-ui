import type { CSSProperties } from "react";

/** Larguras mínimas de cada faixa, em pixels. `base` vale desde o celular. */
export const breakpoints = { sm: 640, md: 900, lg: 1200 } as const;
export type Breakpoint = "base" | keyof typeof breakpoints;

/** Um valor só, ou um por faixa: `{ base: 1, md: 3 }`. Faixas omitidas repetem a anterior. */
export type Responsive<T> = T | Partial<Record<Breakpoint, T>>;

const order = ["base", "sm", "md", "lg"] as const;
type Primitive = string | number | boolean | undefined;
interface Rule<T> {
  /** Propriedade CSS usada quando o valor é único. */
  css: keyof CSSProperties;
  /** Nome da variável e da marca em `data-rv-r`; tem par em 5-layout.css. */
  key: string;
  value: Responsive<T> | undefined;
  to?: (v: T) => string | number;
  /** Vale antes da primeira faixa informada. */
  initial?: string;
}

/**
 * Valor único vira estilo direto. Valor por faixa vira quatro variáveis, lidas por
 * media queries no CSS: funciona no servidor e não pisca ao carregar. As quatro são
 * sempre preenchidas para que um layout dentro de outro não herde faixas do de fora.
 */
export function responsive(rules: Rule<never>[]): { style: CSSProperties; "data-rv-r"?: string } {
  const style: Record<string, string | number> = {};
  const marks: string[] = [];
  for (const { css, key, value, to = String as never, initial = "initial" } of rules as unknown as Rule<Primitive>[]) {
    if (value === undefined) continue;
    if (typeof value !== "object") {
      style[css] = to(value);
      continue;
    }
    let now: string | number = initial;
    for (const bp of order) {
      if (value[bp] !== undefined) now = to(value[bp]);
      style[`--rv-l-${key}-${bp}`] = now;
    }
    marks.push(key);
  }
  return { style: style as CSSProperties, "data-rv-r": marks.length ? marks.join(" ") : undefined };
}

export const rule = <T,>(css: keyof CSSProperties, key: string, value: Responsive<T> | undefined, to?: (v: T) => string | number, initial?: string) => ({ css, key, value, to, initial }) as unknown as Rule<never>;
