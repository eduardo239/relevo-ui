import type { CSSProperties } from "react";
/** Larguras mínimas de cada faixa, em pixels. `base` vale desde o celular. */
export declare const breakpoints: {
    readonly sm: 640;
    readonly md: 900;
    readonly lg: 1200;
};
export type Breakpoint = "base" | keyof typeof breakpoints;
/** Um valor só, ou um por faixa: `{ base: 1, md: 3 }`. Faixas omitidas repetem a anterior. */
export type Responsive<T> = T | Partial<Record<Breakpoint, T>>;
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
export declare function responsive(rules: Rule<never>[]): {
    style: CSSProperties;
    "data-rv-r"?: string;
};
export declare const rule: <T>(css: keyof CSSProperties, key: string, value: Responsive<T> | undefined, to?: (v: T) => string | number, initial?: string) => Rule<never>;
export {};
