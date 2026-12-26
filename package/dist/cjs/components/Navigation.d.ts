import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from "react";
export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
    value?: string;
    /** Aba aberta no início. */
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /**
     * `pill` corre dentro de um trilho; `line` acende a linha de baixo.
     * @default "pill"
     */
    variant?: "pill" | "line";
}
/** Alterna entre painéis da mesma página. */
export declare function Tabs({ value, defaultValue, onValueChange, variant, className, ...rest }: TabsProps): import("react").JSX.Element;
/** Trilho com as abas. Dê um `aria-label` que diga o que elas alternam. */
export declare function TabList({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>): import("react").JSX.Element;
export interface TabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /** Identifica o `TabPanel` de mesmo valor. */
    value: string;
    icon?: ReactNode;
}
/** Uma aba. */
export declare function Tab({ value, icon, className, children, ...rest }: TabProps): import("react").JSX.Element;
export interface TabPanelProps extends HTMLAttributes<HTMLDivElement> {
    value: string;
}
/** Conteúdo de uma aba. Só é montado quando está aberto. */
export declare function TabPanel({ value, className, ...rest }: TabPanelProps): import("react").JSX.Element | null;
export interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
    /** Do nível mais alto até a página atual. O último item não vira link. */
    items: {
        label: ReactNode;
        href?: string;
    }[];
    /** Troca o `<a>` pelo link do seu roteador. */
    renderLink?: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => ReactNode;
}
/** Caminho até a página atual. */
export declare function Breadcrumbs({ items, renderLink, className, ...rest }: BreadcrumbsProps): import("react").JSX.Element;
export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, "onChange"> {
    /** Total de páginas. */
    count: number;
    /** Página atual, a partir de 1. */
    page?: number;
    /** @default 1 */
    defaultPage?: number;
    onPageChange?: (page: number) => void;
    /**
     * Vizinhos mostrados de cada lado da página atual.
     * @default 1
     */
    siblings?: number;
}
/** Navega por listas longas em páginas. */
export declare function Pagination({ count, page, defaultPage, onPageChange, siblings, className, ...rest }: PaginationProps): import("react").JSX.Element;
export interface StepperProps extends HTMLAttributes<HTMLOListElement> {
    steps: {
        label: ReactNode;
        description?: ReactNode;
    }[];
    /** Índice da etapa atual, a partir de 0. Igual ao total quando tudo terminou. */
    active: number;
}
/** Mostra em que etapa de um processo a pessoa está. */
export declare function Stepper({ steps, active, className, ...rest }: StepperProps): import("react").JSX.Element;
export interface DockProps extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
    /** Nome da navegação para leitores de tela. */
    "aria-label": string;
    items: {
        value: string;
        label: string;
        icon: ReactNode;
        badge?: ReactNode;
    }[];
    value?: string;
    /** Sem valor inicial, começa no primeiro item. */
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** Mostra os nomes abaixo dos ícones. */
    showLabels?: boolean;
}
/** Barra de navegação inferior de aplicativo. */
export declare function Dock({ items, value, defaultValue, onValueChange, showLabels, className, ...rest }: DockProps): import("react").JSX.Element;
