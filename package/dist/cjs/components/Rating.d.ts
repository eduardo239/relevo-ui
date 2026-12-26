import { type FieldsetHTMLAttributes, type ReactNode } from "react";
import type { Size } from "./Button.js";
export interface RatingProps extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "defaultValue"> {
    /**
     * Desenho da nota.
     * @default "star"
     */
    variant?: "star" | "heart" | "number";
    /** `null` é sem nota. */
    value?: number | null;
    /**
     * Nota inicial.
     * @default null
     */
    defaultValue?: number | null;
    /** Recebe a nota, ou `null` quando ela é limpa. */
    onValueChange?: (value: number | null) => void;
    /**
     * Nota máxima.
     * @default 5
     */
    max?: number;
    /**
     * Primeira nota, só em `number`. Use 0 com `max={10}` para perguntas de recomendação (NPS).
     * @default 1
     */
    min?: number;
    /**
     * Menor passo ao escolher. Com 0.5, cada metade do desenho é clicável.
     * @default 1
     */
    precision?: 1 | 0.5;
    /** Só mostra a nota, sem escolha. Aceita qualquer decimal, como 4.3. */
    readOnly?: boolean;
    /** Clicar de novo na nota atual, ou apertar Delete, limpa a escolha. */
    clearable?: boolean;
    /** @default "md" */
    size?: Size;
    /**
     * Cor dos desenhos acesos. Por padrão, dourado nas estrelas e a cor de ação nos corações.
     */
    tone?: "gold" | "primary";
    /** Mostra a nota em número ao lado. */
    showValue?: boolean;
    /** Texto de apoio ao lado, como o total de avaliações. */
    caption?: ReactNode;
    /** Descreve cada nota em palavras, como “Muito bom”. Aparece ao lado e é lido junto com a nota. */
    describe?: (value: number) => string;
    /** Texto na ponta da menor nota, só em `number`. */
    lowLabel?: ReactNode;
    /** Texto na ponta da maior nota, só em `number`. */
    highLabel?: ReactNode;
    /** Envia o valor em formulários. */
    name?: string;
    required?: boolean;
    /** Nome do grupo quando ele está fora de um `Field`. */
    "aria-label"?: string;
}
/** Avaliação com estrelas, corações ou números. São radios nativos por baixo: setas mudam a nota. */
export declare const Rating: import("react").ForwardRefExoticComponent<RatingProps & import("react").RefAttributes<HTMLFieldSetElement>>;
