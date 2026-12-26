import { type HTMLAttributes } from "react";
export interface InputGroupProps extends HTMLAttributes<HTMLDivElement> {
}
/** Une um campo a textos, seletores e botões vizinhos em uma peça só. */
export declare const InputGroup: import("react").ForwardRefExoticComponent<InputGroupProps & import("react").RefAttributes<HTMLDivElement>>;
export interface InputAddonProps extends HTMLAttributes<HTMLSpanElement> {
}
/** Texto ou ícone fixo ao lado do campo, dentro de um `InputGroup`. */
export declare function InputAddon({ className, ...rest }: InputAddonProps): import("react").JSX.Element;
