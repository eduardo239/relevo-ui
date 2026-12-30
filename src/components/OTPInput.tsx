"use client";
import { forwardRef, Fragment, useRef, useState, type InputHTMLAttributes, type KeyboardEvent, type MouseEvent } from "react";
import { clamp, cx, mergeRefs, useControlled, useIsoLayoutEffect } from "../utils.js";
import type { Size } from "./Button.js";
import { useField } from "./Field.js";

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
export const OTPInput = /* @__PURE__ */ forwardRef<HTMLInputElement, OTPInputProps>(function OTPInput(
  { length = 4, value, defaultValue = "", onValueChange, onComplete, type = "numeric", mask, groups, size = "md", invalid, className, style, onFocus, onBlur, onKeyDown, autoComplete, ...rest },
  ref,
) {
  const f = useField({ ...rest, invalid });
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const [at, setAt] = useState<number | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const cells = useRef<HTMLDivElement>(null);
  const numeric = type === "numeric";
  const clean = (s: string) => (numeric ? s.replace(/\D/g, "") : s.replace(/[^a-z0-9]/gi, "").toUpperCase()).slice(0, length);

  /** Vai para uma casa. Se já tem caractere, ele fica selecionado e o próximo digitado o substitui. */
  const go = (i: number, len = v.length) => {
    const to = clamp(i, 0, len);
    input.current?.setSelectionRange(to, Math.min(to + 1, len));
    setAt(Math.min(to, length - 1));
  };
  const change = (next: string, to: number) => {
    pending.current = to;
    if (next === v) return go(to);
    set(next);
    if (next.length === length) onComplete?.(next);
  };
  // O cursor só pode ser posto depois que o valor novo está no campo.
  const pending = useRef<number | null>(null);
  useIsoLayoutEffect(() => {
    if (pending.current !== null && document.activeElement === input.current) go(pending.current);
    pending.current = null;
  }, [v]);

  const keys = (e: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || rest.readOnly) return;
    const el = e.currentTarget;
    const s = el.selectionStart ?? 0;
    const one = (el.selectionEnd ?? 0) - s === 1;
    const move = ({ ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: length } as Record<string, number>)[e.key];
    if (move !== undefined) {
      e.preventDefault();
      go(move);
    } else if ((e.key === "Backspace" || e.key === "Delete") && one) {
      // Apaga a casa atual. Na última preenchida, espera ali; no meio, volta uma.
      e.preventDefault();
      change(v.slice(0, s) + v.slice(s + 1), e.key === "Delete" || s === v.length - 1 ? s : s - 1);
    } else if (e.key.length === 1 && !clean(e.key)) e.preventDefault();
  };

  const pick = (e: MouseEvent<HTMLInputElement>) => {
    const all = Array.from(cells.current?.querySelectorAll<HTMLElement>(".rv-otp__cell") ?? []);
    const i = all.findIndex((c) => e.clientX <= c.getBoundingClientRect().right + 4);
    go(i < 0 ? length : i);
  };

  const breaks = new Set<number>();
  groups?.reduce((sum, n) => (breaks.add(sum + n), sum + n), 0);

  return (
    <div className={cx("rv-otp", `rv-otp--${size}`, f.invalid && "is-invalid", f.disabled && "is-disabled", className)} style={style}>
      <div ref={cells} className="rv-otp__cells" aria-hidden="true">
        {Array.from({ length }, (_, i) => (
          <Fragment key={i}>
            <span className={cx("rv-otp__cell", v[i] && "is-full", at === i && "is-now")}>
              {v[i] ? <b>{mask ? <i /> : v[i]}</b> : at === i && <em />}
            </span>
            {breaks.has(i + 1) && i + 1 < length && <span className="rv-otp__gap" />}
          </Fragment>
        ))}
      </div>
      <input
        ref={mergeRefs(ref, input)}
        {...rest}
        id={f.id}
        type={mask ? "password" : "text"}
        inputMode={numeric ? "numeric" : "text"}
        autoComplete={autoComplete ?? (mask ? "off" : "one-time-code")}
        autoCapitalize={numeric ? undefined : "characters"}
        spellCheck={false}
        pattern={numeric ? `[0-9]{${length}}` : `[A-Za-z0-9]{${length}}`}
        value={v}
        required={f.required}
        disabled={f.disabled}
        aria-invalid={f.invalid || undefined}
        aria-describedby={f.describedBy}
        onChange={(e) => {
          const next = clean(e.target.value);
          change(next, Math.min(e.target.selectionStart ?? next.length, next.length));
        }}
        onKeyDown={keys}
        onClick={pick}
        onFocus={(e) => {
          onFocus?.(e);
          go(v.length);
        }}
        onBlur={(e) => {
          onBlur?.(e);
          setAt(null);
        }}
      />
    </div>
  );
});
