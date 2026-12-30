"use client";
import { forwardRef, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { cx, fold, useControlled, useFloating } from "../utils.js";
import { CheckIcon, ChevronDownIcon } from "../icons.js";
import type { Size } from "./Button.js";
import { useField, useFieldPopup } from "./Field.js";
import { useRelevo } from "./Provider.js";

export interface SelectOption {
  value: string;
  label: string;
  /** Linha de apoio na lista. */
  description?: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Texto quando nada foi escolhido. */
  placeholder?: string;
  /** @default "md" */
  size?: Size;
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

/** Lista de escolha única, com setas, Home, End e busca ao digitar sem diferenciar acentos. */
export const Select = /* @__PURE__ */ forwardRef<HTMLButtonElement, SelectProps>(function Select({ options, value, defaultValue = "", onValueChange, placeholder, size = "md", name, className, style, "aria-label": ariaLabel, ...p }, ref) {
  const f = useField({ ...p, "aria-label": ariaLabel });
  const { labels } = useRelevo();
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const [open, setOpen] = useFieldPopup(f.disabled);
  const [active, setActive] = useState(-1);
  const anchor = useRef<HTMLSpanElement>(null);
  const list = useId();
  const valueId = useId();
  const typed = useRef({ text: "", at: 0 });
  const floating = useFloating(anchor, open, { matchWidth: true, onDismiss: () => setOpen(false) });
  const current = options.find((o) => o.value === v);

  useEffect(() => {
    if (open) document.getElementById(`${list}-${active}`)?.scrollIntoView?.({ block: "nearest" });
  }, [open, active, list]);

  const show = () => {
    if (f.disabled) return;
    const i = options.findIndex((o) => o.value === v && !o.disabled);
    setActive(i >= 0 ? i : options.findIndex((o) => !o.disabled));
    setOpen(true);
  };
  const choose = (i: number) => {
    const o = options[i];
    if (!o || o.disabled) return;
    set(o.value);
    setOpen(false);
  };
  const move = (from: number, dir: 1 | -1) => {
    for (let i = from; i >= 0 && i < options.length; i += dir) if (!options[i]!.disabled) return setActive(i);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const { key } = e;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(key)) {
        e.preventDefault();
        show();
        return;
      }
    } else if (key === "ArrowDown") return e.preventDefault(), move(active + 1, 1);
    else if (key === "ArrowUp") return e.preventDefault(), move(active - 1, -1);
    else if (key === "Home") return e.preventDefault(), move(0, 1);
    else if (key === "End") return e.preventDefault(), move(options.length - 1, -1);
    else if (key === "Escape") return e.preventDefault(), e.stopPropagation(), setOpen(false);
    else if (key === "Tab") return choose(active);
    else if (key === "Enter" || (key === " " && Date.now() - typed.current.at > 600)) return e.preventDefault(), choose(active);
    if (key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      const t = typed.current;
      t.text = Date.now() - t.at > 600 ? key : t.text + key;
      t.at = Date.now();
      const prefix = fold(t.text);
      const i = options.findIndex((o) => !o.disabled && fold(o.label).startsWith(prefix));
      if (i >= 0) open ? setActive(i) : set(options[i]!.value);
    }
  };

  return (
    <span ref={anchor} className={cx("rv-select", className)} style={style}>
      <button
        ref={ref}
        type="button"
        id={f.id}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={list}
        aria-activedescendant={open && active >= 0 ? `${list}-${active}` : undefined}
        aria-label={ariaLabel ? `${ariaLabel}: ${current?.label ?? placeholder ?? labels.select}` : undefined}
        aria-labelledby={!ariaLabel && f.labelId ? `${f.labelId} ${valueId}` : undefined}
        aria-describedby={f.describedBy}
        aria-invalid={f.invalid || undefined}
        aria-required={f.required || undefined}
        disabled={f.disabled}
        className={cx("rv-select__btn", `rv-input--${size}`, f.invalid && "is-invalid")}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
      >
        {current?.icon}
        <span id={valueId} className={cx("rv-select__value", !current && "is-empty")}>{current?.label ?? placeholder ?? labels.select}</span>
        <ChevronDownIcon className="rv-select__chev" />
      </button>
      {name && <input type="hidden" name={name} value={v} disabled={f.disabled} />}
      <div ref={floating} className="rv-pop" hidden={!open}>
        <ul id={list} role="listbox" className="rv-list" aria-label={ariaLabel} aria-labelledby={ariaLabel ? undefined : f.labelId}>
          {options.map((o, i) => (
            <li
              key={o.value}
              id={`${list}-${i}`}
              role="option"
              aria-selected={o.value === v}
              aria-disabled={o.disabled || undefined}
              className={cx("rv-item", i === active && "is-active")}
              onPointerMove={() => !o.disabled && i !== active && setActive(i)}
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => choose(i)}
            >
              {o.icon}
              <span className="rv-item__text">
                {o.label}
                {o.description && <small>{o.description}</small>}
              </span>
              {o.value === v && <CheckIcon className="rv-item__check" />}
            </li>
          ))}
        </ul>
      </div>
    </span>
  );
});
