"use client";
import { createContext, forwardRef, useContext, useEffect, useId, useRef, type FieldsetHTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";
import { cx, mergeRefs, useControlled, useThumb } from "../utils.js";
import { CheckIcon, MinusIcon } from "../icons.js";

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
export const Checkbox = /* @__PURE__ */ forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox({ label, description, indeterminate = false, className, style, ...rest }, ref) {
  const inner = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (inner.current) inner.current.indeterminate = indeterminate;
  });
  return (
    <label className={cx("rv-choice", className)} style={style}>
      <input ref={mergeRefs(ref, inner)} type="checkbox" {...rest} />
      <span className="rv-check" aria-hidden="true">{indeterminate ? <MinusIcon strokeWidth={3} /> : <CheckIcon strokeWidth={3} />}</span>
      {(label || description) && (
        <span className="rv-choice__text">
          {label}
          {description && <small>{description}</small>}
        </span>
      )}
    </label>
  );
});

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
export const Switch = /* @__PURE__ */ forwardRef<HTMLInputElement, SwitchProps>(function Switch({ label, description, side = "start", className, style, ...rest }, ref) {
  return (
    <label className={cx("rv-choice", side === "end" && "rv-choice--end", className)} style={style}>
      <input ref={ref} type="checkbox" role="switch" {...rest} />
      <span className="rv-switch" aria-hidden="true"><i /></span>
      {(label || description) && (
        <span className="rv-choice__text">
          {label}
          {description && <small>{description}</small>}
        </span>
      )}
    </label>
  );
});

interface RadioCtx {
  name: string;
  value: string | undefined;
  set: (v: string) => void;
  disabled?: boolean;
}
const RadioContext = /* @__PURE__ */ createContext<RadioCtx | null>(null);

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
export function RadioGroup({ label, value, defaultValue, onValueChange, name, direction = "column", disabled, className, children, ...rest }: RadioGroupProps) {
  const auto = useId();
  const [v, set] = useControlled<string | undefined>(value, defaultValue, onValueChange as (v: string | undefined) => void);
  return (
    <RadioContext.Provider value={{ name: name ?? auto, value: v, set, disabled }}>
      <fieldset role="radiogroup" {...rest} disabled={disabled} className={cx("rv-radio-group", className)}>
        {label && <legend className="rv-field__label">{label}</legend>}
        <div className="rv-radio-group__items" style={{ flexDirection: direction }}>{children}</div>
      </fieldset>
    </RadioContext.Provider>
  );
}

export interface RadioProps extends Omit<Native, "value"> {
  value: string;
  /** Texto ao lado. */
  label?: ReactNode;
  /** Linha de apoio abaixo do texto. */
  description?: ReactNode;
}

/** Uma opção de `RadioGroup`. */
export const Radio = /* @__PURE__ */ forwardRef<HTMLInputElement, RadioProps>(function Radio({ value, label, description, className, style, ...rest }, ref) {
  const g = useContext(RadioContext);
  return (
    <label className={cx("rv-choice", className)} style={style}>
      <input ref={ref} type="radio" value={value} {...rest} {...(g ? { name: g.name, checked: g.value === value, onChange: () => g.set(value) } : null)} />
      <span className="rv-check rv-check--radio" aria-hidden="true" />
      {(label || description) && (
        <span className="rv-choice__text">
          {label}
          {description && <small>{description}</small>}
        </span>
      )}
    </label>
  );
});

export interface SegmentedControlProps extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "defaultValue"> {
  /** Nome do grupo para leitores de tela. */
  "aria-label": string;
  options: { value: string; label: ReactNode; icon?: ReactNode; disabled?: boolean }[];
  value?: string;
  /** Sem valor inicial, começa na primeira opção. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  /** Divide a largura total por igual. */
  fullWidth?: boolean;
}

/** De 2 a 5 opções lado a lado; a peça ativa desliza até a escolha. */
export function SegmentedControl({ options, value, defaultValue, onValueChange, name, fullWidth, className, ...rest }: SegmentedControlProps) {
  const auto = useId();
  const [v, set] = useControlled(value, defaultValue ?? options[0]?.value ?? "", onValueChange);
  const list = useRef<HTMLFieldSetElement>(null);
  useThumb(list, "label:has(input:checked)", v);
  return (
    <fieldset role="radiogroup" ref={list} {...rest} className={cx("rv-seg", fullWidth && "rv-seg--full", className)}>
      <span className="rv-thumb" aria-hidden="true" />
      {options.map((o) => (
        <label key={o.value} className="rv-seg__item">
          <input type="radio" name={name ?? auto} value={o.value} checked={v === o.value} disabled={o.disabled} onChange={() => set(o.value)} />
          {o.icon}
          <span>{o.label}</span>
        </label>
      ))}
    </fieldset>
  );
}
