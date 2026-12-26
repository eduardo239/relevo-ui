import { type DialogHTMLAttributes, type ReactNode } from "react";
export interface DialogProps extends Omit<DialogHTMLAttributes<HTMLDialogElement>, "title" | "open" | "onClose"> {
    open: boolean;
    /** Chamado com Esc, no botão de fechar e ao clicar fora. */
    onClose: () => void;
    title: ReactNode;
    description?: ReactNode;
    /** Botões de decisão. */
    footer?: ReactNode;
    /**
     * Largura máxima.
     * @default "md"
     */
    size?: "sm" | "md" | "lg";
    /** Impede fechar com Esc ou clicando fora. Use só quando a escolha for obrigatória. */
    persistent?: boolean;
}
/** Janela modal sobre o `<dialog>` nativo: prende o foco e devolve ao fechar. */
export declare function Dialog({ size, className, ...rest }: DialogProps): import("react").JSX.Element;
export interface DrawerProps extends Omit<DialogProps, "size"> {
    /**
     * Borda de onde a gaveta sai.
     * @default "right"
     */
    side?: "left" | "right" | "bottom";
}
/** Gaveta lateral, para navegação no celular, filtros e detalhes. */
export declare function Drawer({ side, className, ...rest }: DrawerProps): import("react").JSX.Element;
