import { type ElementType, type HTMLAttributes, type ReactNode } from "react";
import type { Breakpoint } from "../responsive.js";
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
export declare const PageLayout: import("react").ForwardRefExoticComponent<PageLayoutProps & import("react").RefAttributes<HTMLDivElement>>;
