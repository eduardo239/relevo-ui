import { type CSSProperties, type ReactNode } from "react";
import type { Size } from "./Button.js";
export interface SelectOption {
    value: string;
    label: string;
    /** Linha de apoio na lista. */
    description?: string;
    icon?: ReactNode;
    disabled?: boolean;
}
export interface SelectProps {
    options: SelectOption[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** Texto quando nada foi escolhido. */
    placeholder?: string;
    /** @default "md" */
    size?: Size;
    /** Envia o valor em formulários. */
    name?: string;
    disabled?: boolean;
    required?: boolean;
    /** Marca como inválido. Dentro de `Field`, vem do `error`. */
    invalid?: boolean;
    id?: string;
    /** Nome do campo quando ele está fora de um `Field`. */
    "aria-label"?: string;
    className?: string;
    style?: CSSProperties;
}
/** Lista de escolha única, com setas, Home, End e busca ao digitar. */
export declare const Select: import("react").ForwardRefExoticComponent<SelectProps & import("react").RefAttributes<HTMLButtonElement>>;
