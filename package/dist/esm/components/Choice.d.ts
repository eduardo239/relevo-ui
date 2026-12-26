import { type FieldsetHTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";
type Native = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size">;
export interface CheckboxProps extends Native {
    /** Texto ao lado. Sem ele, passe `aria-label`. */
    label?: ReactNode;
    /** Linha de apoio abaixo do texto. */
    description?: ReactNode;
    /** Estado parcial, para “selecionar todos”. */
    indeterminate?: boolean;
}
/** Caixa de seleção. É um `<input type="checkbox">` nativo por baixo. */
export declare const Checkbox: import("react").ForwardRefExoticComponent<CheckboxProps & import("react").RefAttributes<HTMLInputElement>>;
export interface SwitchProps extends Native {
    /** Texto ao lado. Sem ele, passe `aria-label`. */
    label?: ReactNode;
    /** Linha de apoio abaixo do texto. */
    description?: ReactNode;
    /**
     * Lado do interruptor em relação ao texto.
     * @default "start"
     */
    side?: "start" | "end";
}
/** Interruptor com esfera que corre em um trilho escavado. Use quando a mudança vale na hora. */
export declare const Switch: import("react").ForwardRefExoticComponent<SwitchProps & import("react").RefAttributes<HTMLInputElement>>;
export interface RadioGroupProps extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "defaultValue"> {
    /** Pergunta do grupo. */
    label?: ReactNode;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    name?: string;
    /**
     * Direção das opções.
     * @default "column"
     */
    direction?: "row" | "column";
}
/** Agrupa opções em que só uma vale. */
export declare function RadioGroup({ label, value, defaultValue, onValueChange, name, direction, disabled, className, children, ...rest }: RadioGroupProps): import("react").JSX.Element;
export interface RadioProps extends Omit<Native, "value"> {
    value: string;
    /** Texto ao lado. */
    label?: ReactNode;
    /** Linha de apoio abaixo do texto. */
    description?: ReactNode;
}
/** Uma opção de `RadioGroup`. */
export declare const Radio: import("react").ForwardRefExoticComponent<RadioProps & import("react").RefAttributes<HTMLInputElement>>;
export interface SegmentedControlProps extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "defaultValue"> {
    /** Nome do grupo para leitores de tela. */
    "aria-label": string;
    options: {
        value: string;
        label: ReactNode;
        icon?: ReactNode;
        disabled?: boolean;
    }[];
    value?: string;
    /** Sem valor inicial, começa na primeira opção. */
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    name?: string;
    /** Divide a largura total por igual. */
    fullWidth?: boolean;
}
/** De 2 a 5 opções lado a lado; a peça ativa desliza até a escolha. */
export declare function SegmentedControl({ options, value, defaultValue, onValueChange, name, fullWidth, className, ...rest }: SegmentedControlProps): import("react").JSX.Element;
export {};
