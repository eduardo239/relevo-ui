import { type ButtonHTMLAttributes, type ReactElement, type ReactNode } from "react";
import { type Placement } from "../utils.js";
export interface MenuProps {
    /** Elemento que abre o menu, em geral um `Button` ou `IconButton`. */
    trigger: ReactElement<Record<string, unknown>>;
    children: ReactNode;
    /** @default "bottom" */
    placement?: Placement;
    /**
     * Borda do gatilho com que o menu alinha.
     * @default "start"
     */
    align?: "start" | "center" | "end";
}
/** Menu de ações que abre a partir de um botão. */
export declare function Menu({ trigger, children, placement, align }: MenuProps): import("react").JSX.Element;
export interface MenuItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onSelect"> {
    /** Chamado ao escolher. O menu fecha em seguida. */
    onSelect?: () => void;
    icon?: ReactNode;
    /** Atalho mostrado à direita. */
    shortcut?: string;
    /** Pinta como ação destrutiva. */
    danger?: boolean;
}
/** Uma ação do `Menu`. */
export declare function MenuItem({ onSelect, icon, shortcut, danger, className, children, ...rest }: MenuItemProps): import("react").JSX.Element;
/** Sulco entre grupos do `Menu`. */
export declare const MenuSeparator: () => import("react").JSX.Element;
export interface TooltipProps {
    /** Texto curto da dica. */
    content: ReactNode;
    /** Primeira linha, em destaque. */
    title?: ReactNode;
    /** Atalho de teclado mostrado ao lado do texto. */
    shortcut?: string;
    /** Um único elemento focável. */
    children: ReactElement<Record<string, unknown>>;
    /** @default "top" */
    placement?: Placement;
    /**
     * Espera em milissegundos antes de abrir com o cursor.
     * @default 250
     */
    delay?: number;
}
/** Dica curta ao passar o cursor ou focar. Não coloque informação essencial só aqui. */
export declare function Tooltip({ content, title, shortcut, children, placement, delay }: TooltipProps): import("react").JSX.Element;
