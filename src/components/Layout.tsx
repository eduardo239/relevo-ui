import { createElement, forwardRef, type CSSProperties, type ElementType, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../cx.js";
import { responsive, rule, type Breakpoint, type Responsive } from "../responsive.js";

const gapVar = (g?: number | string) => (typeof g === "number" ? `${g * 4}px` : g);

export interface SurfaceProps extends HTMLAttributes<HTMLElement> {
  /**
   * Elemento HTML renderizado.
   * @default "div"
   */
  as?: ElementType;
  /**
   * `raised` salta da página, `flat` fica no plano e `pressed` é escavado.
   * @default "raised"
   */
  variant?: "raised" | "flat" | "pressed";
  /**
   * Altura do relevo, de 1 (rente) a 5 (flutuando).
   * @default 2
   */
  level?: 1 | 2 | 3 | 4 | 5;
  /**
   * Arredondamento.
   * @default "card"
   */
  radius?: "none" | "small" | "control" | "card" | "full";
  /** Espaço interno, em passos de 4px (ou qualquer valor CSS). */
  padding?: number | string;
}

/** O bloco de construção: qualquer pedaço do material, em relevo, plano ou escavado. */
export const Surface = /* @__PURE__ */ forwardRef<HTMLElement, SurfaceProps>(function Surface({ as = "div", variant = "raised", level = 2, radius = "card", padding, className, style, ...rest }, ref) {
  return createElement(as, {
    ref,
    ...rest,
    className: cx("rv-surface", `rv-surface--${variant}`, `rv-r-${radius}`, className),
    "data-level": level,
    style: { padding: gapVar(padding), ...style },
  });
});

export type LayoutAlign = "start" | "center" | "end" | "stretch" | "baseline";
export type LayoutJustify = "start" | "center" | "end" | "stretch" | "between" | "around" | "evenly";
type Direction = "row" | "column" | "row-reverse" | "column-reverse";

const spread: Record<string, string> = { between: "space-between", around: "space-around", evenly: "space-evenly" };
const flexEdge: Record<string, string> = { start: "flex-start", end: "flex-end", ...spread };
const len = (v: number | string) => (typeof v === "number" ? `${v * 4}px` : v);
const px = (v: number | string) => (typeof v === "number" ? `${v}px` : v);

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Direção dos itens. Aceita um valor por faixa.
   * @default "column"
   */
  direction?: Responsive<"row" | "column">;
  /**
   * Espaço entre itens, em passos de 4px (ou qualquer valor CSS).
   * @default 4
   */
  gap?: Responsive<number | string>;
  align?: CSSProperties["alignItems"];
  justify?: CSSProperties["justifyContent"];
  /** Quebra linha quando não couber. */
  wrap?: boolean;
}

/** Empilha itens em linha ou coluna com espaçamento uniforme. */
export const Stack = /* @__PURE__ */ forwardRef<HTMLDivElement, StackProps>(function Stack({ direction = "column", gap = 4, align, justify, wrap, className, style, ...rest }, ref) {
  const r = responsive([rule("flexDirection", "dir", direction), rule("gap", "gap", gap, len, "0")]);
  return (
    <div
      ref={ref}
      {...rest}
      data-rv-r={r["data-rv-r"]}
      className={cx("rv-stack", className)}
      style={{ ...r.style, alignItems: align ?? (direction === "row" ? "center" : undefined), justifyContent: justify, flexWrap: wrap ? "wrap" : undefined, ...style }}
    />
  );
});

export interface FlexProps extends HTMLAttributes<HTMLElement> {
  /**
   * Elemento HTML renderizado.
   * @default "div"
   */
  as?: ElementType;
  /**
   * Direção dos itens. Aceita um valor por faixa.
   * @default "row"
   */
  direction?: Responsive<Direction>;
  /**
   * O que fazer quando não couber em uma linha.
   * @default "nowrap"
   */
  wrap?: Responsive<"nowrap" | "wrap" | "wrap-reverse">;
  /** Distribuição no sentido da direção. */
  justify?: Responsive<LayoutJustify>;
  /** Alinhamento no sentido oposto ao da direção. */
  align?: Responsive<LayoutAlign>;
  /**
   * Espaço entre itens, em passos de 4px (ou qualquer valor CSS).
   * @default 4
   */
  gap?: Responsive<number | string>;
  /** Todos os itens dividem o espaço por igual. */
  equal?: boolean;
  /** Ocupa só o espaço do conteúdo. */
  inline?: boolean;
}

/** Linha ou coluna flexível, com controle de direção, quebra, distribuição e alinhamento. */
export const Flex = /* @__PURE__ */ forwardRef<HTMLElement, FlexProps>(function Flex({ as = "div", direction = "row", wrap, justify, align, gap = 4, equal, inline, className, style, ...rest }, ref) {
  const edge = (v: string) => flexEdge[v] ?? v;
  const r = responsive([
    rule("flexDirection", "dir", direction),
    rule("flexWrap", "wrap", wrap),
    rule("justifyContent", "justify", justify, edge),
    rule("alignItems", "align", align, edge),
    rule("gap", "gap", gap, len, "0"),
  ]);
  return createElement(as, { ref, ...rest, "data-rv-r": r["data-rv-r"], className: cx("rv-flex", inline && "rv-flex--inline", equal && "rv-flex--equal", className), style: { ...r.style, ...style } });
});

export interface FlexItemProps extends HTMLAttributes<HTMLElement> {
  /**
   * Elemento HTML renderizado.
   * @default "div"
   */
  as?: ElementType;
  /** Quanto cresce para ocupar a sobra. `true` equivale a 1. */
  grow?: boolean | number;
  /**
   * Quanto encolhe quando falta espaço. `false` impede.
   * @default true
   */
  shrink?: boolean | number;
  /** Tamanho de partida: pixels, ou qualquer valor CSS, como `"40%"`. */
  basis?: number | string;
  /** Posição na ordem visual. O leitor de tela segue a ordem do código. */
  order?: Responsive<number>;
  /** Alinhamento só deste item. */
  align?: LayoutAlign;
}

/** Item de `Flex` com regras próprias de crescer, encolher e ordem. */
export const FlexItem = /* @__PURE__ */ forwardRef<HTMLElement, FlexItemProps>(function FlexItem({ as = "div", grow, shrink = true, basis, order, align, className, style, ...rest }, ref) {
  const r = responsive([rule("order", "order", order, Number, "0")]);
  return createElement(as, {
    ref,
    ...rest,
    "data-rv-r": r["data-rv-r"],
    className,
    style: { flexGrow: grow === undefined ? undefined : Number(grow), flexShrink: Number(shrink), flexBasis: basis === undefined ? undefined : px(basis), alignSelf: align && (flexEdge[align] ?? align), ...r.style, ...style },
  });
});

export interface GridProps extends HTMLAttributes<HTMLElement> {
  /**
   * Elemento HTML renderizado.
   * @default "div"
   */
  as?: ElementType;
  /**
   * Quantas colunas iguais, ou um modelo CSS como `"2fr 1fr"`. Aceita um valor por faixa. Com `minColumn`, um número vira o máximo.
   * @default 1
   */
  columns?: Responsive<number | string>;
  /** Largura mínima de cada coluna, em pixels. A grade decide sozinha quantas cabem. */
  minColumn?: number | string;
  /**
   * Espaço entre itens, em passos de 4px (ou qualquer valor CSS).
   * @default 4
   */
  gap?: Responsive<number | string>;
  /** Espaço só entre linhas. */
  rowGap?: number | string;
  /** Espaço só entre colunas. */
  columnGap?: number | string;
  /** Linhas fixas: quantidade ou modelo CSS. Necessário com `flow="column"`. */
  rows?: number | string;
  /**
   * Ordem de preenchimento. `dense` tapa buracos deixados por itens largos.
   * @default "row"
   */
  flow?: "row" | "column" | "dense";
  /** Alinhamento vertical dos itens na célula. */
  align?: Responsive<LayoutAlign>;
  /** Alinhamento horizontal dos itens na célula. */
  justify?: Responsive<Exclude<LayoutAlign, "baseline">>;
}

/** Grade de colunas: fixas, por faixa de tela ou calculadas pelo espaço disponível. */
export const Grid = /* @__PURE__ */ forwardRef<HTMLElement, GridProps>(function Grid({ as = "div", columns, minColumn, gap = 4, rowGap, columnGap, rows, flow, align, justify, className, style, ...rest }, ref) {
  const gutter = len(columnGap ?? (typeof gap === "object" ? (gap.lg ?? gap.md ?? gap.sm ?? gap.base ?? 0) : gap));
  const cols = (v: number | string) => {
    if (typeof v === "string") return v;
    if (minColumn === undefined) return `repeat(${v}, minmax(0, 1fr))`;
    return `repeat(auto-fit, minmax(min(100%, max(${px(minColumn)}, (100% - ${v - 1} * ${gutter}) / ${v})), 1fr))`;
  };
  // Preenchendo por coluna, sem quantidade definida, as colunas nascem conforme os itens.
  const free = flow === "column" && columns === undefined && minColumn === undefined;
  const auto = free ? "none" : minColumn === undefined ? 1 : `repeat(auto-fit, minmax(min(100%, ${px(minColumn)}), 1fr))`;
  const r = responsive([
    rule("gridTemplateColumns", "cols", columns ?? auto, cols, cols(1)),
    rule("gap", "gap", gap, len, "0"),
    rule("alignItems", "align", align),
    rule("justifyItems", "jitems", justify),
  ]);
  return createElement(as, {
    ref,
    ...rest,
    "data-rv-r": r["data-rv-r"],
    className: cx("rv-grid", className),
    style: {
      ...r.style,
      gridTemplateRows: typeof rows === "number" ? `repeat(${rows}, minmax(0, auto))` : rows,
      gridAutoFlow: flow,
      gridAutoColumns: free ? "minmax(0, 1fr)" : undefined,
      ...(rowGap !== undefined ? { rowGap: len(rowGap) } : null),
      ...(columnGap !== undefined ? { columnGap: len(columnGap) } : null),
      ...style,
    },
  });
});

export interface GridItemProps extends HTMLAttributes<HTMLElement> {
  /**
   * Elemento HTML renderizado.
   * @default "div"
   */
  as?: ElementType;
  /** Quantas colunas ocupa; `"full"` ocupa todas. Aceita um valor por faixa. */
  span?: Responsive<number | "full">;
  /** Quantas linhas ocupa. */
  rowSpan?: number;
  /** Coluna em que começa, a partir de 1. */
  start?: Responsive<number>;
  /** Posição na ordem visual. O leitor de tela segue a ordem do código. */
  order?: Responsive<number>;
  /** Alinhamento vertical só deste item. */
  align?: LayoutAlign;
  /** Alinhamento horizontal só deste item. */
  justify?: Exclude<LayoutAlign, "baseline">;
}

/** Item de `Grid` que ocupa mais de uma coluna ou linha. */
export const GridItem = /* @__PURE__ */ forwardRef<HTMLElement, GridItemProps>(function GridItem({ as = "div", span, rowSpan, start, order, align, justify, className, style, ...rest }, ref) {
  const r = responsive([
    rule("gridColumn", "span", span, (v) => (v === "full" ? "1 / -1" : `span ${v}`), "auto"),
    rule("gridColumnStart", "start", start, Number, "auto"),
    rule("order", "order", order, Number, "0"),
  ]);
  return createElement(as, { ref, ...rest, "data-rv-r": r["data-rv-r"], className, style: { ...r.style, gridRow: rowSpan ? `span ${rowSpan}` : undefined, alignSelf: align, justifySelf: justify, ...style } });
});

const widths = { sm: "640px", md: "860px", lg: "1120px", xl: "1360px", full: "none" };

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  /**
   * Elemento HTML renderizado.
   * @default "div"
   */
  as?: ElementType;
  /**
   * Largura máxima: `sm` 640, `md` 860, `lg` 1120, `xl` 1360, `full` sem limite, ou um número em pixels.
   * @default "lg"
   */
  size?: keyof typeof widths | number;
  /**
   * Margem lateral mínima, em passos de 4px.
   * @default 4
   */
  gutter?: number | string;
}

/** Centraliza o conteúdo e limita a largura. */
export const Container = /* @__PURE__ */ forwardRef<HTMLElement, ContainerProps>(function Container({ as = "div", size = "lg", gutter = 4, className, style, ...rest }, ref) {
  return createElement(as, { ref, ...rest, className: cx("rv-container", className), style: { "--gutter": len(gutter), maxWidth: typeof size === "number" ? size : widths[size], ...style } as CSSProperties });
});

export interface ShowProps {
  /** Mostra desta faixa para cima. */
  above?: Exclude<Breakpoint, "base">;
  /** Mostra só abaixo desta faixa. */
  below?: Exclude<Breakpoint, "base">;
  children: ReactNode;
}

/** Mostra ou esconde um trecho conforme a largura da tela, sem JavaScript. */
export const Show = ({ above, below, children }: ShowProps) => <div className="rv-show" data-above={above} data-below={below}>{children}</div>;

export interface DividerProps extends HTMLAttributes<HTMLElement> {
  /** Texto, ícone ou selo no meio da linha. */
  label?: ReactNode;
  /**
   * Onde fica o `label`.
   * @default "center"
   */
  labelAlign?: "start" | "center" | "end";
  /**
   * Orientação da linha. Na vertical, ela acompanha a altura do grupo.
   * @default "horizontal"
   */
  orientation?: "horizontal" | "vertical";
  /**
   * `groove` é um sulco entalhado, `line` é um fio simples e `dashed` é tracejado.
   * @default "groove"
   */
  variant?: "groove" | "line" | "dashed";
  /** Margem antes e depois, em passos de 4px. */
  spacing?: number;
}

/** Linha que separa grupos, com ou sem texto. */
export function Divider({ label, labelAlign = "center", orientation = "horizontal", variant = "groove", spacing, className, style, ...rest }: DividerProps) {
  const space = spacing === undefined ? undefined : spacing * 4;
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      {...rest}
      data-align={label ? labelAlign : undefined}
      className={cx("rv-divider", `rv-divider--${orientation}`, `rv-divider--${variant}`, className)}
      style={{ ...(orientation === "horizontal" ? { marginBlock: space } : { marginInline: space }), ...style }}
    >
      {label && <span>{label}</span>}
    </div>
  );
}

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /**
   * Nível semântico (h1 a h6).
   * @default 2
   */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Tamanho visual. Sem ele, acompanha o nível. */
  size?: "display" | "xl" | "lg" | "md" | "sm";
}

/** Título com a escala tipográfica do tema. */
export function Heading({ level = 2, size, className, ...rest }: HeadingProps) {
  const auto = (["display", "xl", "lg", "md", "sm", "sm"] as const)[level - 1]!;
  return createElement(`h${level}`, { ...rest, className: cx("rv-heading", `rv-heading--${size ?? auto}`, className) });
}

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /**
   * Elemento HTML renderizado.
   * @default "p"
   */
  as?: ElementType;
  /** @default "md" */
  size?: "xs" | "sm" | "md" | "lg";
  /**
   * Cor do texto.
   * @default "default"
   */
  tone?: "default" | "soft" | "accent" | "success" | "warning" | "danger" | "info";
}

/** Texto corrido. */
export function Text({ as = "p", size = "md", tone = "default", className, ...rest }: TextProps) {
  return createElement(as, { ...rest, className: cx("rv-text", `rv-text--${size}`, tone !== "default" && `rv-tone-text--${tone}`, className) });
}
