"use client";
import { forwardRef, useId, useRef, useState, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from "react";
import { clamp, cx, mergeRefs, useControlled } from "../utils.js";
import { passwordScore } from "../password.js";
import { CheckIcon, EyeIcon, EyeOffIcon, MinusIcon, PlusIcon } from "../icons.js";
import type { Size } from "./Button.js";
import { useField } from "./Field.js";
import { useRelevo } from "./Provider.js";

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

function PasswordMeter({ id, password, strength, rules }: { id: string; password: string; strength: InputProps["strength"]; rules: InputProps["rules"] }) {
  const { labels } = useRelevo();
  const score = strength ? clamp(Math.round(typeof strength === "function" ? strength(password) : passwordScore(password)), 0, 4) : 0;
  const tests: PasswordRule["test"][] = [(p) => p.length >= 8, (p) => /[a-z]/.test(p) && /[A-Z]/.test(p), (p) => /\d/.test(p), (p) => /[^A-Za-z0-9\s]/.test(p)];
  const list = rules === true ? labels.passwordRules.map((label, i) => ({ label, test: tests[i]! })) : rules || [];
  const word = score ? labels.strength[score - 1] : "";
  return (
    <div id={id} className="rv-pass__meter" data-score={score}>
      {strength && (
        <div className="rv-pass__bar">
          <span className="rv-pass__steps" aria-hidden="true">{[1, 2, 3, 4].map((n) => <i key={n} className={n <= score ? "is-on" : undefined} />)}</span>
          <span className="rv-pass__word" aria-hidden="true">{word}</span>
          <span role="status" className="rv-sr">{word && `${labels.passwordStrength}: ${word}`}</span>
        </div>
      )}
      {list.length > 0 && (
        <ul className="rv-pass__rules">
          {list.map((r) => {
            const ok = r.test(password);
            return (
              <li key={r.label} className={ok ? "is-ok" : undefined}>
                <i aria-hidden="true"><CheckIcon strokeWidth={3.2} /></i>
                {r.label}
                <span className="rv-sr">, {ok ? labels.met : labels.unmet}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/** Campo de texto escavado no material. Com `type="password"` ganha o botão de mostrar senha e, se você quiser, a força e as regras dela. */
export const Input = /* @__PURE__ */ forwardRef<HTMLInputElement, InputProps>(function Input({ size = "md", startIcon, endIcon, invalid, strength, rules, className, type = "text", style, onChange, ...rest }, ref) {
  const f = useField({ ...rest, invalid });
  const { labels } = useRelevo();
  const [show, setShow] = useState(false);
  const [typed, setTyped] = useState(String(rest.defaultValue ?? ""));
  const meterId = useId();
  const password = type === "password";
  const metered = password && !!(strength || rules);
  const box = (
    <span className={cx("rv-input", `rv-input--${size}`, f.invalid && "is-invalid", f.disabled && "is-disabled", !metered && className)} style={metered ? undefined : style}>
      {startIcon && <span className="rv-input__icon">{startIcon}</span>}
      <input ref={ref} {...rest} id={f.id} type={password && show ? "text" : type} required={f.required} disabled={f.disabled} aria-invalid={f.invalid || undefined}
        aria-describedby={cx(f.describedBy, metered && rules && meterId) || undefined}
        onChange={(e) => {
          if (metered) setTyped(e.target.value);
          onChange?.(e);
        }}
      />
      {password ? (
        <button type="button" className="rv-input__action" disabled={f.disabled} aria-label={show ? labels.hidePassword : labels.showPassword} onClick={() => setShow(!show)}>
          {show ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      ) : (
        endIcon && <span className="rv-input__icon">{endIcon}</span>
      )}
    </span>
  );
  if (!metered) return box;
  return (
    <div className={cx("rv-pass", className)} style={style}>
      {box}
      <PasswordMeter id={meterId} password={rest.value === undefined ? typed : String(rest.value)} strength={strength} rules={rules} />
    </div>
  );
});

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Marca como inválido. Dentro de `Field`, vem do `error`. */
  invalid?: boolean;
}

/** Campo de texto de várias linhas. */
export const Textarea = /* @__PURE__ */ forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea({ invalid, className, rows = 4, ...rest }, ref) {
  const f = useField({ ...rest, invalid });
  return <textarea ref={ref} rows={rows} {...rest} id={f.id} required={f.required} disabled={f.disabled} aria-invalid={f.invalid || undefined} aria-describedby={f.describedBy} className={cx("rv-textarea", className)} />;
});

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
export const NumberInput = /* @__PURE__ */ forwardRef<HTMLInputElement, NumberInputProps>(function NumberInput({ value, defaultValue = 0, onValueChange, min = -Infinity, max = Infinity, step = 1, invalid, className, style, ...rest }, ref) {
  const f = useField({ ...rest, invalid });
  const { labels } = useRelevo();
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const [draft, setDraft] = useState<string | null>(null);
  const inner = useRef<HTMLInputElement>(null);
  const locked = f.disabled || rest.readOnly;
  const decimals = (String(step).split(".")[1] ?? "").length;
  const commit = (n: number) => set(clamp(Number(n.toFixed(decimals)), min, max));
  const bump = (dir: 1 | -1) => {
    setDraft(null);
    commit(v + dir * step);
  };
  return (
    <span className={cx("rv-number", f.invalid && "is-invalid", f.disabled && "is-disabled", className)} style={style}>
      <button type="button" tabIndex={-1} aria-label={labels.decrease} disabled={locked || v <= min} onClick={() => bump(-1)}>
        <MinusIcon />
      </button>
      <input
        ref={mergeRefs(ref, inner)}
        {...rest}
        id={f.id}
        inputMode={decimals ? "decimal" : "numeric"}
        role="spinbutton"
        aria-valuenow={v}
        aria-valuemin={Number.isFinite(min) ? min : undefined}
        aria-valuemax={Number.isFinite(max) ? max : undefined}
        aria-invalid={f.invalid || undefined}
        aria-describedby={f.describedBy}
        required={f.required}
        disabled={f.disabled}
        value={draft ?? String(v)}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={(e) => {
          if (draft !== null) {
            const n = Number(draft.replace(",", "."));
            if (!locked && draft.trim() && Number.isFinite(n)) commit(n);
            setDraft(null);
          }
          rest.onBlur?.(e);
        }}
        onKeyDown={(e) => {
          if (!locked && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
            e.preventDefault();
            bump(e.key === "ArrowUp" ? 1 : -1);
          } else if (e.key === "Enter") inner.current?.blur();
          rest.onKeyDown?.(e);
        }}
      />
      <button type="button" tabIndex={-1} aria-label={labels.increase} disabled={locked || v >= max} onClick={() => bump(1)}>
        <PlusIcon />
      </button>
    </span>
  );
});
