import { type HTMLAttributes, type ReactNode } from "react";
/** Liga um controle ao `Field` em volta: id, descrição, erro, obrigatório e desabilitado. */
export declare function useField(p: {
    id?: string;
    invalid?: boolean;
    required?: boolean;
    disabled?: boolean;
    "aria-describedby"?: string;
    "aria-label"?: string;
}): {
    id: string;
    labelId: string | undefined;
    invalid: boolean;
    required: boolean | undefined;
    disabled: boolean | undefined;
    describedBy: string | undefined;
};
export interface FieldProps extends Omit<HTMLAttributes<HTMLDivElement>, "id"> {
    /** Rótulo visível. Clicar nele foca o controle. */
    label: ReactNode;
    /** Ajuda curta abaixo do campo. */
    hint?: ReactNode;
    /** Mensagem de erro. Quando existe, o campo fica marcado como inválido. */
    error?: ReactNode;
    /** Marca como obrigatório. */
    required?: boolean;
    disabled?: boolean;
    /** Id do controle, se você precisar de um fixo. */
    controlId?: string;
}
/** Rótulo, ajuda e erro em volta de qualquer controle de formulário, já conectados para leitores de tela. */
export declare function Field({ label, hint, error, required, disabled, controlId, className, children, ...rest }: FieldProps): import("react").JSX.Element;
