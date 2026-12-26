import { type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from "react";
import type { Size } from "./Button.js";
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
    /** @default "md" */
    size?: Size;
    /** Ícone ou texto antes do valor. */
    startIcon?: ReactNode;
    /** Ícone ou texto depois do valor. */
    endIcon?: ReactNode;
    /** Marca como inválido. Dentro de `Field`, vem do `error`. */
    invalid?: boolean;
    /** Só com `type="password"`: mostra a força da senha. `true` usa a estimativa da biblioteca; uma função recebe a senha e devolve de 0 a 4. */
    strength?: boolean | ((password: string) => number);
    /** Só com `type="password"`: lista o que a senha precisa ter e marca o que já foi cumprido. `true` usa quatro regras comuns. */
    rules?: boolean | PasswordRule[];
}
export interface PasswordRule {
    label: string;
    test: (password: string) => boolean;
}
/** Campo de texto escavado no material. Com `type="password"` ganha o botão de mostrar senha e, se você quiser, a força e as regras dela. */
export declare const Input: import("react").ForwardRefExoticComponent<InputProps & import("react").RefAttributes<HTMLInputElement>>;
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    /** Marca como inválido. Dentro de `Field`, vem do `error`. */
    invalid?: boolean;
}
/** Campo de texto de várias linhas. */
export declare const Textarea: import("react").ForwardRefExoticComponent<TextareaProps & import("react").RefAttributes<HTMLTextAreaElement>>;
export interface NumberInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "value" | "defaultValue" | "onChange" | "type"> {
    value?: number;
    /** @default 0 */
    defaultValue?: number;
    onValueChange?: (value: number) => void;
    min?: number;
    max?: number;
    /** @default 1 */
    step?: number;
    /** Marca como inválido. Dentro de `Field`, vem do `error`. */
    invalid?: boolean;
}
/** Número com teclas de menos e mais. */
export declare const NumberInput: import("react").ForwardRefExoticComponent<NumberInputProps & import("react").RefAttributes<HTMLInputElement>>;
