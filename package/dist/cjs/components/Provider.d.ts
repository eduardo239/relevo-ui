import { type HTMLAttributes } from "react";
import { type RelevoTheme, type ThemeName } from "../themes.js";
/** Textos internos da biblioteca (botões de fechar, paginação, leitor de tela). */
export interface RelevoLabels {
    close: string;
    remove: string;
    loading: string;
    previous: string;
    next: string;
    increase: string;
    decrease: string;
    showPassword: string;
    hidePassword: string;
    select: string;
    selectDate: string;
    selectRange: string;
    pickStart: string;
    pickEnd: string;
    rangeStart: string;
    rangeEnd: string;
    shortcuts: string;
    clear: string;
    day: string;
    days: string;
    of: string;
    star: string;
    stars: string;
    noResults: string;
    create: string;
    newTab: string;
    continueWith: string;
    signInWith: string;
    signUpWith: string;
    /** Da mais fraca à mais forte. */
    strength: [string, string, string, string];
    passwordStrength: string;
    /** Regras padrão da senha: tamanho, maiúsculas e minúsculas, número e símbolo. */
    passwordRules: [string, string, string, string];
    met: string;
    unmet: string;
    previousMonth: string;
    nextMonth: string;
    page: string;
    pagination: string;
    breadcrumbs: string;
    notifications: string;
}
export declare const labelsPt: RelevoLabels;
export declare const labelsEn: RelevoLabels;
interface Ctx {
    theme: ThemeName | "auto" | RelevoTheme;
    locale: string;
    labels: RelevoLabels;
    gradient: boolean;
}
/** Lê tema, idioma e textos do `RelevoProvider` mais próximo. */
export declare const useRelevo: () => Ctx;
export interface RelevoProviderProps extends HTMLAttributes<HTMLDivElement> {
    /**
     * Tema pronto, `auto` (segue o sistema: Porcelana de dia, Ônix à noite) ou um objeto de `createTheme`.
     * @default "porcelana"
     */
    theme?: ThemeName | "auto" | RelevoTheme;
    /**
     * Intensidade do relevo. 0 é plano; 1 é o padrão; até 1.6 para peças bem altas.
     * @default 1
     */
    depth?: number;
    /**
     * Degradê dentro das peças. Com `false`, cada face tem uma cor só, e o volume vem apenas da borda e da sombra. Sem valor, acompanha o provider de fora.
     * @default true
     */
    gradient?: boolean;
    /**
     * `more` desenha contornos nítidos em todos os controles. Também liga sozinho quando o sistema pede mais contraste.
     * @default "normal"
     */
    contrast?: "normal" | "more";
    /**
     * Idioma das datas.
     * @default "pt-BR"
     */
    locale?: string;
    /** Troca os textos internos. Use `labelsEn` ou passe só os que quiser mudar. */
    labels?: Partial<RelevoLabels>;
    /**
     * Pinta o fundo do tema e ocupa a altura da tela. Desligue em trechos dentro de outra página.
     * @default true
     */
    page?: boolean;
}
export declare function RelevoProvider({ theme, depth, gradient, contrast, locale, labels, page, className, style, children, ...rest }: RelevoProviderProps): import("react").JSX.Element;
export {};
