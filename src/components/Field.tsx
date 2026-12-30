"use client";
import { createContext, useContext, useEffect, useId, useState, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils.js";
import { DangerIcon } from "../icons.js";

interface FieldCtx {
  id: string;
  labelId: string;
  describedBy?: string;
  invalid: boolean;
  required: boolean;
  disabled: boolean;
}
const FieldContext = /* @__PURE__ */ createContext<FieldCtx | null>(null);

/** Liga um controle ao `Field` em volta: id, descrição, erro, obrigatório e desabilitado. */
export function useField(p: { id?: string; invalid?: boolean; required?: boolean; disabled?: boolean; "aria-describedby"?: string; "aria-label"?: string }) {
  const f = useContext(FieldContext);
  const auto = useId();
  const invalid = p.invalid ?? f?.invalid ?? false;
  return {
    // Com nome próprio, o controle é um vizinho dentro do Field (como um Select no InputGroup) e não usa o rótulo dele.
    id: p.id ?? (p["aria-label"] ? undefined : f?.id) ?? auto,
    labelId: p["aria-label"] ? undefined : f?.labelId,
    invalid,
    required: p.required ?? f?.required,
    disabled: p.disabled ?? f?.disabled,
    describedBy: cx(p["aria-describedby"], f?.describedBy) || undefined,
  };
}

// Ao desabilitar o campo, fecha a lista ou calendário até a próxima abertura explícita.
export function useFieldPopup(disabled?: boolean) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (disabled) setOpen(false);
  }, [disabled]);
  return [open && !disabled, setOpen] as const;
}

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
export function Field({ label, hint, error, required = false, disabled = false, controlId, className, children, ...rest }: FieldProps) {
  const auto = useId();
  const id = controlId ?? auto;
  const labelId = `${id}-label`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = cx(error ? errorId : null, hint ? hintId : null) || undefined;
  return (
    <FieldContext.Provider value={{ id, labelId, describedBy, invalid: !!error, required, disabled }}>
      <div {...rest} className={cx("rv-field", disabled && "is-disabled", className)}>
        <label id={labelId} htmlFor={id} className="rv-field__label">
          {label}
          {required && <span aria-hidden="true" className="rv-field__req"> *</span>}
        </label>
        {children}
        {error && (
          <p id={errorId} role="alert" className="rv-field__error">
            <DangerIcon /> <span>{error}</span>
          </p>
        )}
        {hint && <p id={hintId} className="rv-field__hint">{hint}</p>}
      </div>
    </FieldContext.Provider>
  );
}
