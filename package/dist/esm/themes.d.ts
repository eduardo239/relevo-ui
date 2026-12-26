/** Todos os valores que mudam de um tema para outro. Cada chave vira uma variável CSS `--rv-*`. */
export interface RelevoTheme {
    colorScheme: "light" | "dark";
    /** Material principal: a cor de que tudo é feito. */
    surface: string;
    /** Face que recebe luz. */
    surfaceHi: string;
    /** Face que fica na sombra. */
    surfaceLo: string;
    /** Fundo de áreas escavadas (campos, trilhos). */
    well: string;
    /** Fundo da página. Aceita gradiente. */
    backdrop: string;
    ink: string;
    inkSoft: string;
    primary: string;
    primaryHi: string;
    primaryLo: string;
    /** Texto sobre `primary`. */
    onPrimary: string;
    /** Cor de destaque legível como texto sobre `surface`. */
    primaryInk: string;
    /** Anel de foco (mínimo 3:1). */
    focus: string;
    /** Brilho, em "R G B". */
    glow: string;
    /** Cor da sombra, em "R G B". */
    shade: string;
    shadeAlpha: string;
    /** Cor da luz, em "R G B". */
    light: string;
    lightAlpha: string;
    /** Contorno sutil de campos e trilhos. */
    controlEdge: string;
    /** Força do contorno colorido em avisos, de 0% a 100%. Nos temas escuros, separa o aviso do fundo. */
    toneEdge: string;
    /** Força do brilho em volta dos avisos, de 0% a 100%. */
    toneAura: string;
    success: string;
    onSuccess: string;
    successInk: string;
    warning: string;
    onWarning: string;
    warningInk: string;
    danger: string;
    onDanger: string;
    dangerInk: string;
    info: string;
    onInfo: string;
    infoInk: string;
    /** Dourado das notas em `Rating`. */
    star: string;
    /** Contorno do dourado, que garante o contraste em fundo claro. */
    starEdge: string;
    radiusSmall: string;
    radiusControl: string;
    radiusCard: string;
    /** Família tipográfica, com alternativas. A fonte em si é carregada pelo seu app. */
    font: string;
    /** Desenho na esfera do `Switch` ligado: uma imagem CSS ou `none`. */
    faceOn: string;
    /** Desenho na esfera do `Switch` desligado: uma imagem CSS ou `none`. */
    faceOff: string;
}
export declare const porcelana: RelevoTheme;
export declare const nevoa: RelevoTheme;
export declare const mochi: RelevoTheme;
export declare const onix: RelevoTheme;
export declare const themes: {
    porcelana: RelevoTheme;
    nevoa: RelevoTheme;
    mochi: RelevoTheme;
    onix: RelevoTheme;
};
export type ThemeName = keyof typeof themes;
export interface CreateThemeOptions extends Partial<RelevoTheme> {
    /** Tema de partida. Sem `surface`, o material dele é mantido. */
    base?: ThemeName;
}
/**
 * Cria um tema a partir de uma ou duas cores. Luz, sombra, texto e foco são
 * derivados e ajustados até passar no contraste WCAG AA.
 */
export declare function createTheme({ base, ...input }: CreateThemeOptions): RelevoTheme;
/** Converte um tema em variáveis CSS (`{ "--rv-surface": "#…" }`), para usar em `style`. */
export declare function themeToVars(theme: RelevoTheme): Record<string, string>;
/** Folha de estilo com os temas prontos; usada pelo build para gerar `styles.css`. */
export declare function themesToCss(): string;
