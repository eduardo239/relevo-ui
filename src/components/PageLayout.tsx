"use client";
import { forwardRef, useEffect, useRef, type CSSProperties, type ElementType, type HTMLAttributes, type ReactNode } from "react";
import type { Breakpoint } from "../responsive.js";
import { cx, mergeRefs } from "../utils.js";

const px = (v: number | string) => (typeof v === "number" ? `${v}px` : v);

export interface PageLayoutProps extends HTMLAttributes<HTMLDivElement> {
  /** Faixa do topo, de ponta a ponta. */
  header?: ReactNode;
  /** Coluna principal de navegação. Sem ela e sem `aside`, a página tem uma coluna só. */
  sidebar?: ReactNode;
  /** Segunda coluna lateral, do lado oposto ao da `sidebar`. */
  aside?: ReactNode;
  /** Faixa do rodapé. Fica no fim da tela mesmo com pouco conteúdo. */
  footer?: ReactNode;
  /**
   * Lado da `sidebar`.
   * @default "left"
   */
  sidebarSide?: "left" | "right";
  /**
   * Largura da `sidebar`, em pixels ou valor CSS.
   * @default 240
   */
  sidebarWidth?: number | string;
  /**
   * Largura do `aside`, em pixels ou valor CSS.
   * @default 280
   */
  asideWidth?: number | string;
  /**
   * Largura máxima da página, em pixels, ou `"full"`.
   * @default 1360
   */
  maxWidth?: number | "full";
  /**
   * Espaço entre as regiões, em passos de 4px.
   * @default 6
   */
  gap?: number;
  /**
   * Margem em volta da página, em passos de 4px.
   * @default 4
   */
  padding?: number;
  /**
   * `panels` transforma topo, laterais e rodapé em placas em relevo; `flat` deixa só a estrutura.
   * @default "panels"
   */
  variant?: "panels" | "flat";
  /** Topo e laterais ficam à vista enquanto o conteúdo rola. */
  sticky?: boolean;
  /**
   * Abaixo desta faixa, as colunas viram uma pilha.
   * @default "md"
   */
  stackBelow?: Exclude<Breakpoint, "base"> | "always" | "never";
  /**
   * O que fazer com a `sidebar` quando as colunas empilham. Com `hide`, ofereça a navegação em um `Drawer`.
   * @default "show"
   */
  stackedSidebar?: "show" | "hide";
  /**
   * Ocupa pelo menos a altura da tela.
   * @default true
   */
  fill?: boolean;
  /**
   * Elemento do conteúdo. Troque quando a página já tiver um `<main>`.
   * @default "main"
   */
  mainAs?: ElementType;
}

/** Estrutura da página: topo, até três colunas e rodapé. As colunas existem conforme o que você passa. */
export const PageLayout = /* @__PURE__ */ forwardRef<HTMLDivElement, PageLayoutProps>(function PageLayout(
  { header, sidebar, aside, footer, sidebarSide = "left", sidebarWidth = 240, asideWidth = 280, maxWidth = 1360, gap = 6, padding = 4, variant = "panels", sticky, stackBelow = "md", stackedSidebar = "show", fill = true, mainAs: Main = "main", className, style, children, ...rest },
  ref,
) {
  const root = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLElement>(null);
  const hasHeader = !!header;

  // As laterais fixas param logo abaixo do topo, qualquer que seja a altura dele.
  useEffect(() => {
    const h = top.current;
    if (!sticky || !hasHeader || !h || typeof ResizeObserver === "undefined") return void root.current?.style.removeProperty("--rv-page-header");
    const ro = new ResizeObserver(() => root.current?.style.setProperty("--rv-page-header", `${h.offsetHeight + gap * 4}px`));
    ro.observe(h);
    return () => ro.disconnect();
  }, [sticky, hasHeader, gap]);

  const first = sidebar && { key: "sidebar", node: sidebar, width: px(sidebarWidth) };
  const second = aside && { key: "aside", node: aside, width: px(asideWidth) };
  const [left, right] = sidebarSide === "left" ? [first, second] : [second, first];
  const side = (s: typeof left) => s && <div key={s.key} data-side={s.key} className="rv-page__side">{s.node}</div>;
  const vars = {
    "--cols": [left && left.width, "minmax(0, 1fr)", right && right.width].filter(Boolean).join(" "),
    "--rows": [header && "auto", "1fr", footer && "auto"].filter(Boolean).join(" "),
    "--gap": `${gap * 4}px`,
    "--pad": `${padding * 4}px`,
    "--max": maxWidth === "full" ? "none" : `${maxWidth}px`,
    ...style,
  } as CSSProperties;

  return (
    <div ref={mergeRefs(ref, root)} {...rest} data-stack={stackBelow} data-stacked-sidebar={stackedSidebar} className={cx("rv-page", `rv-page--${variant}`, sticky && "rv-page--sticky", fill && "rv-page--fill", className)} style={vars}>
      {header && <header ref={top} className="rv-page__header">{header}</header>}
      {side(left)}
      <Main className="rv-page__main">{children}</Main>
      {side(right)}
      {footer && <footer className="rv-page__footer">{footer}</footer>}
    </div>
  );
});
