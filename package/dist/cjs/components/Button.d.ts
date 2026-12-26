import { type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from "react";
import { type ButtonVariant, type Size } from "./buttonClass.js";
export type { ButtonVariant, Size };
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /**
     * Papel do botão. Use um `primary` por região.
     * @default "secondary"
     */
    variant?: ButtonVariant;
    /** @default "md" */
    size?: Size;
    /** Ícone antes do texto. */
    startIcon?: ReactNode;
    /** Ícone depois do texto. */
    endIcon?: ReactNode;
    /** Mostra o indicador e bloqueia cliques, sem mudar a largura. */
    loading?: boolean;
    /** Ocupa toda a largura disponível. */
    fullWidth?: boolean;
}
/** Botão físico: salta em repouso, acende ao passar o cursor e afunda ao clicar. */
export declare const Button: import("react").ForwardRefExoticComponent<ButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /** Nome lido por leitores de tela. Obrigatório, já que não há texto visível. */
    "aria-label": string;
    /** @default "secondary" */
    variant?: ButtonVariant;
    /** @default "md" */
    size?: Size;
    /** Formato redondo, como um botão de aparelho de som. */
    round?: boolean;
    /** Mantém a tecla afundada e acesa, para ações que ligam e desligam. */
    pressed?: boolean;
}
/** Botão só com ícone. Com `pressed`, funciona como tecla de liga e desliga. */
export declare const IconButton: import("react").ForwardRefExoticComponent<IconButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
/** Une botões vizinhos em uma peça só. */
export declare function ButtonGroup({ className, ...rest }: HTMLAttributes<HTMLDivElement>): import("react").JSX.Element;
