import { type AnchorHTMLAttributes, type ReactNode } from "react";
export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    /**
     * `inline` vive no meio do texto e é sempre sublinhado; `standalone` fica sozinho e sublinha com o cursor; `subtle` usa a cor do texto.
     * @default "inline"
     */
    variant?: "inline" | "standalone" | "subtle";
    /** Abre em nova aba, com ícone e aviso para leitores de tela. */
    external?: boolean;
    /** Ícone antes do texto. */
    startIcon?: ReactNode;
    /** Ícone depois do texto. Desliza com o cursor. */
    endIcon?: ReactNode;
    /** Troca o `<a>` pelo link do seu roteador. */
    renderLink?: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => ReactNode;
}
/** Link de texto. Para ações, use `Button`; para um link com cara de botão, `buttonClass()`. */
export declare const Link: import("react").ForwardRefExoticComponent<LinkProps & import("react").RefAttributes<HTMLAnchorElement>>;
