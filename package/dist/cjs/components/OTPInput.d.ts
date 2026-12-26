import { type InputHTMLAttributes } from "react";
import type { Size } from "./Button.js";
export interface OTPInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type" | "value" | "defaultValue" | "onChange" | "maxLength" | "minLength"> {
    /**
     * Quantidade de casas.
     * @default 4
     */
    length?: number;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** Chamado quando a última casa é preenchida. Bom lugar para conferir o código sem exigir um botão. */
    onComplete?: (value: string) => void;
    /**
     * O que aceita. Letras viram maiúsculas.
     * @default "numeric"
     */
    type?: "numeric" | "alphanumeric";
    /** Mostra pontos no lugar dos caracteres. Use para senhas; em códigos recebidos por mensagem, deixe visível. */
    mask?: boolean;
    /** Separa as casas em blocos, como `[3, 3]`. */
    groups?: number[];
    /** @default "md" */
    size?: Size;
    /** Marca como inválido e balança as casas. Dentro de `Field`, vem do `error`. */
    invalid?: boolean;
    /** Nome do campo quando ele está fora de um `Field`. */
    "aria-label"?: string;
}
/**
 * Código em casas separadas, para PIN e verificação por mensagem. Por baixo é um campo só:
 * colar, preencher automaticamente e usar leitor de tela funcionam como em qualquer campo.
 */
export declare const OTPInput: import("react").ForwardRefExoticComponent<OTPInputProps & import("react").RefAttributes<HTMLInputElement>>;
