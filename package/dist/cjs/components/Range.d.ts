import { type CSSProperties, type InputHTMLAttributes, type ReactNode } from "react";
export interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue" | "onChange" | "size"> {
    value?: number;
    /** @default 0 */
    defaultValue?: number;
    onValueChange?: (value: number) => void;
    /** @default 0 */
    min?: number;
    /** @default 100 */
    max?: number;
    /** @default 1 */
    step?: number;
    /** Mostra o valor ao lado do trilho. */
    showValue?: boolean;
    /** Formata o valor mostrado e lido, por exemplo `(v) => v + "%"`. */
    format?: (value: number) => string;
}
/** Trilho escavado com esfera. É um `<input type="range">` nativo por baixo. */
export declare const Slider: import("react").ForwardRefExoticComponent<SliderProps & import("react").RefAttributes<HTMLInputElement>>;
export interface KnobProps {
    /** Nome lido por leitores de tela. */
    "aria-label": string;
    value?: number;
    /** @default 0 */
    defaultValue?: number;
    onValueChange?: (value: number) => void;
    /** @default 0 */
    min?: number;
    /** @default 100 */
    max?: number;
    /** @default 1 */
    step?: number;
    /**
     * Diâmetro em pixels, contando os marcadores.
     * @default 160
     */
    size?: number;
    /** Formata o valor mostrado e lido. */
    format?: (value: number) => string;
    /** Conteúdo no centro. Por padrão, o valor formatado. */
    children?: ReactNode;
    disabled?: boolean;
    /** Envia o valor em formulários. */
    name?: string;
    className?: string;
    style?: CSSProperties;
}
/** Botão giratório. Arraste em volta, use a roda das setas ou Page Up e Page Down. */
export declare const Knob: import("react").ForwardRefExoticComponent<KnobProps & import("react").RefAttributes<HTMLDivElement>>;
