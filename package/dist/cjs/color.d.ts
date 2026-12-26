/** Utilitários de cor usados por `createTheme` e pelos testes de contraste. */
export type RGB = [number, number, number];
export declare function parseHex(hex: string): RGB;
export declare const toHex: (c: RGB) => string;
export declare const triplet: (hex: string) => string;
/** Mistura `a` com `b`; `t` = 0 devolve `a`, 1 devolve `b`. */
export declare function mix(a: string, b: string, t: number): string;
export declare function luminance(hex: string): number;
/** Razão de contraste WCAG entre duas cores (1 a 21). */
export declare function contrast(a: string, b: string): number;
/** Escurece ou clareia `color` até atingir `ratio` de contraste contra todos os fundos. */
export declare function ensureContrast(color: string, grounds: string[], ratio: number): string;
