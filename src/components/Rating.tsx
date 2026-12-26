"use client";
import { forwardRef, useId, useState, type CSSProperties, type FieldsetHTMLAttributes, type ReactNode } from "react";
import { clamp, cx, useControlled } from "../utils.js";
import type { Size } from "./Button.js";
import { useField } from "./Field.js";
import { useRelevo } from "./Provider.js";

const shapes = {
  star: "M12 2.9l2.72 5.72 6.18.84-4.51 4.34 1.11 6.2L12 17.05 6.5 20l1.11-6.2L3.1 9.46l6.18-.84z",
  heart: "M12 20.4C5.6 15.9 3 12.7 3 9.1 3 6.3 5.1 4.3 7.7 4.3c1.7 0 3.3.9 4.3 2.4 1-1.5 2.6-2.4 4.3-2.4 2.6 0 4.7 2 4.7 4.8 0 3.6-2.6 6.8-9 11.3z",
};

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
export const Rating = /* @__PURE__ */ forwardRef<HTMLFieldSetElement, RatingProps>(function Rating(
  { variant = "star", value, defaultValue = null, onValueChange, max = 5, min = 1, precision = 1, readOnly, clearable, size = "md", tone = variant === "heart" ? "primary" : "gold", showValue, caption, describe, lowLabel, highLabel, name, required, disabled, className, style, "aria-label": ariaLabel, ...rest },
  ref,
) {
  const f = useField({ ...rest, required, disabled });
  const { locale, labels } = useRelevo();
  const auto = useId();
  const [score, set] = useControlled<number | null>(value, defaultValue, onValueChange);
  const [hover, setHover] = useState<number | null>(null);
  const [picks, setPicks] = useState(0);
  const number = variant === "number";
  const fmt = (n: number) => n.toLocaleString(locale, { maximumFractionDigits: 1 });
  // Não existe “zero estrelas” para escolher, mas em números zero é uma nota como as outras.
  const none = score === null || (!number && score <= 0);
  const v = score ?? 0;
  const shown = readOnly ? v : (hover ?? v);
  const words = !none || hover !== null ? describe?.(shown) : undefined;
  const say = (n: number) => {
    const text = number ? `${fmt(n)} ${labels.of} ${max}` : `${fmt(n)} ${n === 1 ? labels.star : labels.stars}`;
    const more = describe?.(n);
    return more ? `${text}, ${more}` : text;
  };
  const cls = cx("rv-rate", `rv-rate--${size}`, `rv-rate--${tone}`, number && "rv-rate--number", f.disabled && "is-disabled", f.invalid && "is-invalid", className);

  const side = (showValue || words || caption) && (
    <span className="rv-rate__side">
      {showValue && <strong>{fmt(shown)}</strong>}
      {words && <span>{words}</span>}
      {caption && <span className="rv-rate__cap">{caption}</span>}
    </span>
  );

  const draw = (i: number, inputs?: ReactNode) => (
    <span key={i} className={cx("rv-rate__item", shown > i && "is-lit", shown >= i + 1 && "is-full")} style={{ "--f": clamp(shown - i, 0, 1), "--i": i } as CSSProperties}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path className="rv-rate__off" d={shapes[number ? "star" : variant]} /></svg>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="rv-rate__on">
        <defs>
          <linearGradient id={`${auto}-${i}`} x1="0.2" y1="0" x2="0.75" y2="1">
            <stop className="rv-rate__c1" />
            <stop className="rv-rate__c2" offset="0.62" />
          </linearGradient>
        </defs>
        <path d={shapes[number ? "star" : variant]} fill={`url(#${auto}-${i})`} />
      </svg>
      {inputs}
    </span>
  );

  if (readOnly) {
    return (
      <div role="img" aria-label={[ariaLabel, `${fmt(v)} ${labels.of} ${max}`, describe?.(v)].filter(Boolean).join(", ")} className={cls} style={style}>
        <span className="rv-rate__row" aria-hidden="true">{number ? <span className="rv-rate__key is-on">{fmt(v)}</span> : Array.from({ length: max }, (_, i) => draw(i))}</span>
        {number && <span className="rv-rate__cap" aria-hidden="true">{labels.of} {max}</span>}
        {(words || caption || (showValue && !number)) && (
          <span className="rv-rate__side" aria-hidden={typeof caption !== "string" || undefined}>
            {showValue && !number && <strong>{fmt(v)}</strong>}
            {words && <span>{words}</span>}
            {caption && <span className="rv-rate__cap">{caption}</span>}
          </span>
        )}
      </div>
    );
  }

  const choose = (n: number) => {
    set(n);
    setPicks((p) => p + 1);
  };
  const clear = () => {
    set(null);
    setPicks(0);
    setHover(null);
  };
  // O id do Field fica no radio que recebe o foco, para o clique no rótulo funcionar.
  const values = number ? Array.from({ length: max - min + 1 }, (_, i) => min + i) : Array.from({ length: max / precision }, (_, i) => (i + 1) * precision);
  const entry = values.includes(v) && !none ? v : values[0];
  const radio = (n: number, half?: "left" | "right") => (
    <input
      key={n}
      id={n === entry ? f.id : undefined}
      type="radio"
      name={name ?? auto}
      value={n}
      checked={!none && v === n}
      required={f.required}
      aria-label={say(n)}
      data-half={half}
      onChange={() => choose(n)}
      onClick={() => clearable && !none && v === n && clear()}
      onPointerEnter={(e) => e.pointerType !== "touch" && setHover(n)}
    />
  );

  return (
    <fieldset
      ref={ref}
      role="radiogroup"
      {...rest}
      id={undefined}
      disabled={f.disabled}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabel ? undefined : f.labelId}
      aria-describedby={f.describedBy}
      aria-invalid={f.invalid || undefined}
      aria-required={f.required || undefined}
      className={cls}
      style={number ? ({ "--n": values.length, ...style } as CSSProperties) : style}
      onKeyDown={(e) => {
        rest.onKeyDown?.(e);
        if (clearable && (e.key === "Delete" || e.key === "Backspace")) {
          e.preventDefault();
          clear();
        }
      }}
    >
      <div className="rv-rate__row" data-pick={picks ? (picks % 2 ? "a" : "b") : undefined} onPointerLeave={() => setHover(null)}>
        {number
          ? values.map((n) => (
              <label key={n} className={cx("rv-rate__key", !none && v === n && "is-on")}>
                {radio(n)}
                <span>{n}</span>
              </label>
            ))
          : Array.from({ length: max }, (_, i) => draw(i, precision === 0.5 ? [radio(i + 0.5, "left"), radio(i + 1, "right")] : radio(i + 1)))}
      </div>
      {number && (lowLabel || highLabel) && <div className="rv-rate__ends" aria-hidden="true"><span>{lowLabel}</span><span>{highLabel}</span></div>}
      {side}
    </fieldset>
  );
});
