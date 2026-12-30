"use client";
import { forwardRef, Fragment, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { cx, fold, mergeRefs, useControlled, useFloating } from "../utils.js";
import { CheckIcon, ChevronDownIcon, CloseIcon, PlusIcon } from "../icons.js";
import type { Size } from "./Button.js";
import { useField, useFieldPopup } from "./Field.js";
import { useRelevo } from "./Provider.js";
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
  /** Mostra que as opções estão chegando e impede selecionar resultados antigos. */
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

interface CoreProps extends ComboboxBaseProps {
  multi: boolean;
  chosen: string[];
  setChosen: (v: string[]) => void;
  clearable: boolean;
  max?: number;
}

const Core = /* @__PURE__ */ forwardRef<HTMLInputElement, CoreProps>(function Core({ multi, chosen, setChosen, clearable, max, options, placeholder, onSearch, filter = true, loading, onCreate, emptyText, size = "md", startIcon, name, className, style, "aria-label": ariaLabel, ...p }, ref) {
  const f = useField({ ...p, "aria-label": ariaLabel });
  const { labels } = useRelevo();
  const [text, setText] = useState<string | null>(null);
  const [open, setOpen] = useFieldPopup(f.disabled);
  const [cursor, setCursor] = useState(0);
  const [selectedLabels, setSelectedLabels] = useState(() => new Map<string, string>());
  const anchor = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useId();
  const floating = useFloating(anchor, open, { matchWidth: true, onDismiss: () => setOpen(false) });

  const labelFor = (v: string) => options.find((o) => o.value === v)?.label ?? (!filter ? selectedLabels.get(v) : undefined);
  const current = multi || !chosen.length ? "" : (labelFor(chosen[0]!) ?? "");
  const update = (values: string[]) => {
    // A busca remota pode limpar as opções assim que uma delas é escolhida.
    if (!filter) setSelectedLabels(new Map(values.map((v) => [v, labelFor(v) ?? v])));
    setChosen(values);
  };
  const typed = text ?? "";
  const needle = fold(typed.trim());
  const found = loading ? [] : filter && needle ? options.filter((o) => fold(`${o.label} ${o.keywords ?? ""}`).includes(needle)) : options;
  const fresh = !!onCreate && !!needle && !loading && !options.some((o) => fold(o.label) === needle);
  const full = multi && max !== undefined && chosen.length >= max;
  const blocked = (o: ComboboxOption) => !!o.disabled || (full && !chosen.includes(o.value));
  const total = found.length + (fresh ? 1 : 0);
  const candidate = cursor < total && (!found[cursor] || !blocked(found[cursor])) ? cursor : found.findIndex((o) => !blocked(o));
  const active = candidate < 0 && fresh ? found.length : candidate;

  useEffect(() => {
    if (open && active >= 0) document.getElementById(`${list}-${active}`)?.scrollIntoView?.({ block: "nearest" });
  }, [open, active, list]);

  const show = () => {
    if (f.disabled || open) return;
    const at = multi ? -1 : options.findIndex((o) => o.value === chosen[0]);
    setCursor(Math.max(at, 0));
    setOpen(true);
  };
  const search = (t: string) => {
    setText(t);
    setCursor(0);
    setOpen(true);
    onSearch?.(t);
  };
  const reset = () => {
    if (text) onSearch?.("");
    setText(null);
  };
  const remove = (v: string) => update(chosen.filter((x) => x !== v));
  const pick = (i: number) => {
    if (fresh && i === found.length) {
      onCreate!(typed.trim());
      reset();
      return setOpen(multi);
    }
    const o = found[i];
    if (!o || blocked(o)) return;
    if (multi) {
      if (chosen.includes(o.value)) remove(o.value);
      else update([...chosen, o.value]);
      if (text) {
        reset();
        setCursor(options.indexOf(o));
      }
    } else {
      update([o.value]);
      reset();
      setOpen(false);
    }
  };
  const move = (dir: 1 | -1) => {
    for (let n = 1; n <= total; n++) {
      const i = (active + dir * n + total) % total;
      if (i === found.length || !blocked(found[i]!)) return setCursor(i);
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) show();
      else if (total) move(e.key === "ArrowDown" ? 1 : -1);
    } else if (e.key === "Enter" && open) {
      e.preventDefault();
      pick(active);
    } else if (e.key === "Escape" && (open || text)) {
      e.preventDefault();
      e.stopPropagation();
      reset();
      setOpen(false);
    } else if (e.key === "Backspace" && multi && !typed && chosen.length) remove(chosen.at(-1)!);
  };

  /** Destaca no rótulo o trecho procurado. */
  const mark = (label: string) => {
    const at = needle ? fold(label).indexOf(needle) : -1;
    if (at < 0 || fold(label).length !== label.length) return label;
    return <>{label.slice(0, at)}<mark>{label.slice(at, at + needle.length)}</mark>{label.slice(at + needle.length)}</>;
  };

  const row = (o: ComboboxOption, i: number) => {
    const on = chosen.includes(o.value);
    return (
      <div key={o.value} id={`${list}-${i}`} role="option" aria-selected={on} aria-disabled={blocked(o) || undefined} className={cx("rv-item", i === active && "is-active")} onPointerMove={() => i !== active && !blocked(o) && setCursor(i)} onPointerDown={(e) => e.preventDefault()} onClick={() => pick(i)}>
        {o.icon}
        <span className="rv-item__text">
          {mark(o.label)}
          {o.description && <small>{o.description}</small>}
        </span>
        {on && <CheckIcon className="rv-item__check" />}
      </div>
    );
  };
  const groups: { name?: string; rows: ReactNode[] }[] = [];
  found.forEach((o, i) => {
    if (!groups.length || groups.at(-1)!.name !== o.group) groups.push({ name: o.group, rows: [] });
    groups.at(-1)!.rows.push(row(o, i));
  });

  const clear = clearable && !f.disabled && (chosen.length > 0 || typed !== "");
  return (
    <div ref={anchor} className={cx("rv-combo", className)} style={style}>
      <div
        className={cx("rv-input", `rv-input--${size}`, multi && "rv-combo--multi", f.invalid && "is-invalid", f.disabled && "is-disabled")}
        onPointerDown={(e) => {
          if (e.target === input.current || (e.target as HTMLElement).closest("button")) return;
          e.preventDefault();
          input.current?.focus();
          show();
        }}
      >
        {startIcon && <span className="rv-input__icon">{startIcon}</span>}
        {multi && chosen.map((v) => {
          const label = labelFor(v) ?? v;
          return (
            <span key={v} className="rv-chip rv-combo__chip">
              <span>{label}</span>
              <button type="button" tabIndex={-1} disabled={f.disabled} className="rv-chip__x" aria-label={`${labels.remove} ${label}`} onClick={() => { remove(v); input.current?.focus(); }}><CloseIcon /></button>
            </span>
          );
        })}
        <input
          ref={mergeRefs(ref, input)}
          id={f.id}
          type="text"
          role="combobox"
          autoComplete="off"
          spellCheck={false}
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={list}
          aria-activedescendant={open && active >= 0 ? `${list}-${active}` : undefined}
          aria-label={ariaLabel}
          aria-describedby={f.describedBy}
          aria-invalid={f.invalid || undefined}
          required={f.required && !chosen.length}
          disabled={f.disabled}
          placeholder={multi && chosen.length ? undefined : (placeholder ?? labels.select)}
          value={text ?? current}
          onChange={(e) => search(e.target.value)}
          onClick={show}
          onFocus={(e) => !multi && e.target.select()}
          onBlur={() => {
            // Apagar todo o texto e sair é um jeito de limpar; qualquer outro texto solto volta ao que estava.
            if (!multi && clearable && text === "" && chosen.length) update([]);
            reset();
            setOpen(false);
          }}
          onKeyDown={onKeyDown}
        />
        {clear && (
          <button
            type="button"
            tabIndex={-1}
            className="rv-input__action rv-combo__clear"
            aria-label={labels.clear}
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => {
              update([]);
              reset();
              input.current?.focus();
            }}
          >
            <CloseIcon />
          </button>
        )}
        <ChevronDownIcon className={cx("rv-select__chev rv-combo__chev", open && "is-open")} />
      </div>
      {name && (multi ? chosen.map((v) => <input key={v} type="hidden" name={name} value={v} disabled={f.disabled} />) : <input type="hidden" name={name} value={chosen[0] ?? ""} disabled={f.disabled} />)}
      <div ref={floating} className="rv-pop" hidden={!open}>
        <div id={list} role="listbox" aria-multiselectable={multi || undefined} aria-label={ariaLabel} aria-labelledby={ariaLabel ? undefined : f.labelId} aria-busy={loading || undefined} className="rv-list">
          {!loading && groups.map((g, i) => (g.name ? <div key={g.name} role="group" aria-labelledby={`${list}-g${i}`}><div id={`${list}-g${i}`} role="presentation" className="rv-list__head">{g.name}</div>{g.rows}</div> : <Fragment key={i}>{g.rows}</Fragment>))}
          {fresh && (
            <div id={`${list}-${found.length}`} role="option" aria-selected={false} className={cx("rv-item", active === found.length && "is-active")} onPointerMove={() => setCursor(found.length)} onPointerDown={(e) => e.preventDefault()} onClick={() => pick(found.length)}>
              <PlusIcon />
              <span className="rv-item__text">{labels.create} “{typed.trim()}”</span>
            </div>
          )}
        </div>
        <div role="status" className={cx("rv-list__note", !loading && total > 0 && "rv-sr")}>
          {loading ? <><span className="rv-spinner" aria-hidden="true" /> {labels.loading}</> : open && !total && (emptyText ?? labels.noResults)}
        </div>
      </div>
    </div>
  );
});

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
export const Combobox = /* @__PURE__ */ forwardRef<HTMLInputElement, ComboboxProps>(function Combobox({ value, defaultValue = null, onValueChange, clearable = true, ...rest }, ref) {
  const [v, set] = useControlled<string | null>(value, defaultValue, onValueChange);
  return <Core ref={ref} {...rest} multi={false} clearable={clearable} chosen={v === null ? [] : [v]} setChosen={(l) => set(l[0] ?? null)} />;
});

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

const empty: string[] = [];

/** Como o `Combobox`, mas para escolher várias opções, mostradas como etiquetas dentro do campo. */
export const MultiCombobox = /* @__PURE__ */ forwardRef<HTMLInputElement, MultiComboboxProps>(function MultiCombobox({ value, defaultValue = empty, onValueChange, clearable = true, ...rest }, ref) {
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  return <Core ref={ref} {...rest} multi clearable={clearable} chosen={v} setChosen={set} />;
});
