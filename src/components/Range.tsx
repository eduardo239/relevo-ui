"use client";
import { forwardRef, useRef, type CSSProperties, type InputHTMLAttributes, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { clamp, cx, useControlled } from "../utils.js";
import { useField } from "./Field.js";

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
export const Slider = /* @__PURE__ */ forwardRef<HTMLInputElement, SliderProps>(function Slider({ value, defaultValue = 0, onValueChange, min = 0, max = 100, step = 1, showValue, format = String, className, style, ...rest }, ref) {
  const f = useField(rest);
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const p = max > min ? (clamp(v, min, max) - min) / (max - min) : 0;
  return (
    <span className={cx("rv-slider", f.disabled && "is-disabled", className)} style={{ "--p": p, ...style } as CSSProperties}>
      <input ref={ref} {...rest} id={f.id} type="range" min={min} max={max} step={step} value={v} disabled={f.disabled} aria-describedby={f.describedBy} aria-valuetext={format(v)} onChange={(e) => set(Number(e.target.value))} />
      {showValue && <output htmlFor={f.id}>{format(v)}</output>}
    </span>
  );
});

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

const SWEEP = 270;
const TICKS = 41;

/** Botão giratório. Arraste em volta, use a roda das setas ou Page Up e Page Down. */
export const Knob = /* @__PURE__ */ forwardRef<HTMLDivElement, KnobProps>(function Knob({ value, defaultValue = 0, onValueChange, min = 0, max = 100, step = 1, size = 160, format = String, children, disabled: disabledProp, name, className, style, ...rest }, ref) {
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const { disabled } = useField({ disabled: disabledProp });
  const span = max - min || 1;
  const p = clamp((v - min) / span, 0, 1);
  const drag = useRef<{ last: number; raw: number } | null>(null);
  const decimals = (String(step).split(".")[1] ?? "").length;
  const commit = (n: number) => {
    const s = Number(clamp(min + Math.round((n - min) / step) * step, min, max).toFixed(decimals));
    if (s !== v) set(s);
  };
  const angleOf = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI;
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const big = Math.max(step, span / 10);
    const next = ({ ArrowUp: v + step, ArrowRight: v + step, ArrowDown: v - step, ArrowLeft: v - step, PageUp: v + big, PageDown: v - big, Home: min, End: max } as Record<string, number>)[e.key];
    if (next === undefined || disabled) return;
    e.preventDefault();
    commit(next);
  };
  return (
    <div className={cx("rv-knob", disabled && "is-disabled", className)} style={{ "--size": `${size}px`, "--a": `${-SWEEP / 2 + p * SWEEP}deg`, ...style } as CSSProperties}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        {Array.from({ length: TICKS }, (_, i) => {
          const t = i / (TICKS - 1);
          const a = ((-SWEEP / 2 + t * SWEEP - 90) * Math.PI) / 180;
          return <circle key={i} className={t <= p + 1e-6 && p > 0 ? "on" : undefined} cx={(50 + 47.5 * Math.cos(a)).toFixed(2)} cy={(50 + 47.5 * Math.sin(a)).toFixed(2)} r={i % 10 === 0 ? 1.25 : 0.8} />;
        })}
      </svg>
      <div
        ref={ref}
        {...rest}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={v}
        aria-valuetext={format(v)}
        aria-disabled={disabled || undefined}
        className="rv-knob__dial"
        onKeyDown={onKeyDown}
        onPointerDown={(e) => {
          if (disabled) return;
          e.currentTarget.setPointerCapture?.(e.pointerId);
          drag.current = { last: angleOf(e), raw: v };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d || disabled) return;
          const a = angleOf(e);
          const delta = ((a - d.last + 540) % 360) - 180;
          d.last = a;
          d.raw = clamp(d.raw + (delta / SWEEP) * span, min, max);
          commit(d.raw);
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        <i className="rv-knob__mark" aria-hidden="true" />
        <span className="rv-knob__value" aria-hidden="true">{children ?? format(v)}</span>
      </div>
      {name && <input type="hidden" name={name} value={v} disabled={disabled} />}
    </div>
  );
});
