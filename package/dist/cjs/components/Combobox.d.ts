import { type CSSProperties, type ReactNode } from "react";
import type { Size } from "./Button.js";
import type { SelectOption } from "./Select.js";
export interface ComboboxOption extends SelectOption {
    /** Título do grupo em que a opção aparece. Opções do mesmo grupo devem vir juntas. */
    group?: string;
    /** Termos extras que também encontram a opção, como siglas. */
    keywords?: string;
}
/** O que `Combobox` e `MultiCombobox` têm em comum. */
export interface ComboboxBaseProps {
    options: ComboboxOption[];
    /** Texto quando nada foi escolhido nem digitado. */
    placeholder?: string;
    /** Chamado a cada letra. Use para buscar opções no servidor, junto com `filter={false}`. */
    onSearch?: (text: string) => void;
    /**
     * Filtra as opções no navegador, sem diferenciar acentos. Desligue quando a busca for do servidor.
     * @default true
     */
    filter?: boolean;
    /** Mostra que as opções estão chegando. */
    loading?: boolean;
    /** Oferece criar o que foi digitado quando não existe opção igual. Recebe o texto. */
    onCreate?: (text: string) => void;
    /** Mensagem quando nada corresponde. */
    emptyText?: ReactNode;
    /** @default "md" */
    size?: Size;
    /** Ícone antes do texto. */
    startIcon?: ReactNode;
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
export interface ComboboxProps extends ComboboxBaseProps {
    /** `null` é nada escolhido. */
    value?: string | null;
    /** @default null */
    defaultValue?: string | null;
    onValueChange?: (value: string | null) => void;
    /**
     * Permite voltar a ficar sem escolha.
     * @default true
     */
    clearable?: boolean;
}
/** Campo que busca enquanto você digita e deixa escolher uma opção. */
export declare const Combobox: import("react").ForwardRefExoticComponent<ComboboxProps & import("react").RefAttributes<HTMLInputElement>>;
export interface MultiComboboxProps extends ComboboxBaseProps {
    value?: string[];
    /** @default [] */
    defaultValue?: string[];
    onValueChange?: (value: string[]) => void;
    /**
     * Mostra o botão que limpa tudo.
     * @default true
     */
    clearable?: boolean;
    /** Quantas opções dá para escolher. */
    max?: number;
}
/** Como o `Combobox`, mas para escolher várias opções, mostradas como etiquetas dentro do campo. */
export declare const MultiCombobox: import("react").ForwardRefExoticComponent<MultiComboboxProps & import("react").RefAttributes<HTMLInputElement>>;
