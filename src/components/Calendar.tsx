"use client";
import { forwardRef, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent, type ReactNode, type Ref } from "react";
import { clamp, cx, mergeRefs, useControlled, useFloating } from "../utils.js";
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "../icons.js";
import type { Size } from "./Button.js";
import { useField, useFieldPopup } from "./Field.js";
import { useRelevo } from "./Provider.js";

const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const add = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d: Date, n: number) => {
  const last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last));
};
const same = (a?: Date | null, b?: Date | null) => !!a && !!b && a.toDateString() === b.toDateString();
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function useFormats(locale: string) {
  return useMemo(
    () => ({
      month: new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }),
      short: new Intl.DateTimeFormat(locale, { weekday: "short" }),
      long: new Intl.DateTimeFormat(locale, { weekday: "long" }),
      full: new Intl.DateTimeFormat(locale, { dateStyle: "full" }),
    }),
    [locale],
  );
}

/** Para onde o foco vai com cada tecla; `undefined` quando a tecla não é de navegação. */
function dateFromKey(e: KeyboardEvent, focus: Date, weekStartsOn: number): Date | undefined {
  const col = (focus.getDay() - weekStartsOn + 7) % 7;
  return (
    {
      ArrowLeft: () => add(focus, -1),
      ArrowRight: () => add(focus, 1),
      ArrowUp: () => add(focus, -7),
      ArrowDown: () => add(focus, 7),
      Home: () => add(focus, -col),
      End: () => add(focus, 6 - col),
      PageUp: () => addMonths(focus, e.shiftKey ? -12 : -1),
      PageDown: () => addMonths(focus, e.shiftKey ? 12 : 1),
    } as Record<string, () => Date>
  )[e.key]?.();
}

const outOf = (d: Date, min?: Date, max?: Date) => (min && d < day(min)) || (max && d > day(max)) || false;

interface MonthProps {
  /** Qualquer dia do mês mostrado. */
  month: Date;
  focus: Date;
  weekStartsOn: 0 | 1;
  /** Mostra os dias vizinhos que completam as semanas. */
  outside: boolean;
  off: (d: Date) => boolean;
  /** Estado de cada dia: selecionado, posição no período e complemento do texto lido. */
  state: (d: Date) => { selected: boolean; pressed: boolean; part?: string; note?: string };
  onPick: (d: Date) => void;
  onHover?: (d: Date | null) => void;
  prev?: ReactNode;
  next?: ReactNode;
}

function Month({ month, focus, weekStartsOn, outside, off, state, onPick, onHover, prev, next }: MonthProps) {
  const { locale } = useRelevo();
  const fmt = useFormats(locale);
  const title = useId();
  const today = new Date();
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const start = add(first, -((first.getDay() - weekStartsOn + 7) % 7));
  const weeks = Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, d) => add(start, w * 7 + d)));
  return (
    <div className="rv-cal__month">
      <div className="rv-cal__head">
        {prev || <span />}
        <strong id={title} aria-live="polite">{fmt.month.format(first)}</strong>
        {next || <span />}
      </div>
      <table role="grid" aria-labelledby={title} onPointerLeave={onHover && (() => onHover(null))}>
        <thead>
          <tr>
            {weeks[0]!.map((d) => (
              <th key={d.getDay()} scope="col" abbr={fmt.long.format(d)}>{fmt.short.format(d).replace(".", "").slice(0, 3)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((w) => (
            <tr key={iso(w[0]!)}>
              {w.map((d) => {
                const out = d.getMonth() !== first.getMonth();
                if (out && !outside) return <td key={iso(d)}><span className="rv-cal__blank" /></td>;
                const s = state(d);
                return (
                  <td key={iso(d)} role="gridcell" aria-selected={s.selected} data-part={s.part}>
                    <button
                      type="button"
                      tabIndex={same(d, focus) ? 0 : -1}
                      disabled={off(d)}
                      aria-label={s.note ? `${fmt.full.format(d)}, ${s.note}` : fmt.full.format(d)}
                      aria-current={same(d, today) ? "date" : undefined}
                      aria-pressed={s.pressed}
                      className={out ? "is-out" : undefined}
                      onClick={() => onPick(d)}
                      onPointerEnter={onHover && (() => onHover(d))}
                      onFocus={onHover && (() => onHover(d))}
                    >
                      {d.getDate()}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Arrow({ dir, onClick }: { dir: "previous" | "next"; onClick: () => void }) {
  const { labels } = useRelevo();
  return (
    <button type="button" className="rv-btn rv-btn--secondary rv-btn--sm rv-btn--icon" aria-label={dir === "next" ? labels.nextMonth : labels.previousMonth} onClick={onClick}>
      {dir === "next" ? <ChevronRightIcon /> : <ChevronLeftIcon />}
    </button>
  );
}

/** Leva o foco ao dia ativo depois que o teclado muda a data. */
function useDayFocus(focus: Date, autoFocus?: boolean) {
  const box = useRef<HTMLDivElement>(null);
  const move = useRef(!!autoFocus);
  useEffect(() => {
    if (!move.current) return;
    move.current = false;
    box.current?.querySelector<HTMLElement>('td [tabindex="0"]')?.focus();
  }, [focus]);
  return { box, move };
}

export interface CalendarProps {
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (value: Date) => void;
  /** Primeira data permitida. */
  min?: Date;
  /** Última data permitida. */
  max?: Date;
  /**
   * Primeiro dia da semana: 0 é domingo, 1 é segunda.
   * @default 0
   */
  weekStartsOn?: 0 | 1;
  /** Foca o dia ativo ao montar. */
  autoFocus?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** Mês em grade. Setas andam por dia, Page Up e Page Down por mês. */
export function Calendar({ value, defaultValue = null, onValueChange, min, max, weekStartsOn = 0, autoFocus, className, style }: CalendarProps) {
  const [v, set] = useControlled<Date | null>(value, defaultValue, onValueChange as (d: Date | null) => void);
  const [focus, setFocus] = useState(() => day(v ?? new Date()));
  const { box, move } = useDayFocus(focus, autoFocus);
  return (
    <div
      ref={box}
      className={cx("rv-cal", className)}
      style={style}
      onKeyDown={(e) => {
        const next = (e.target as HTMLElement).closest("td") && dateFromKey(e, focus, weekStartsOn);
        if (!next) return;
        e.preventDefault();
        move.current = true;
        setFocus(next);
      }}
    >
      <Month
        month={focus}
        focus={focus}
        weekStartsOn={weekStartsOn}
        outside
        off={(d) => outOf(d, min, max)}
        state={(d) => ({ selected: same(d, v), pressed: same(d, v) })}
        onPick={(d) => {
          setFocus(d);
          set(d);
        }}
        prev={<Arrow dir="previous" onClick={() => setFocus(addMonths(focus, -1))} />}
        next={<Arrow dir="next" onClick={() => setFocus(addMonths(focus, 1))} />}
      />
    </div>
  );
}

export interface DatePickerProps extends Omit<CalendarProps, "autoFocus"> {
  placeholder?: string;
  /** @default "md" */
  size?: Size;
  /** Envia a data em formulários, no formato AAAA-MM-DD. */
  name?: string;
  id?: string;
  disabled?: boolean;
  required?: boolean;
  /** Marca como inválido. Dentro de `Field`, vem do `error`. */
  invalid?: boolean;
  /** Nome do campo quando ele está fora de um `Field`. */
  "aria-label"?: string;
}

/** Campo que abre o `Calendar`. */
export function DatePicker({ value, defaultValue = null, onValueChange, placeholder, size = "md", name, className, style, "aria-label": ariaLabel, id, disabled, required, invalid, ...cal }: DatePickerProps) {
  const f = useField({ id, disabled, required, invalid });
  const { locale, labels } = useRelevo();
  const [v, set] = useControlled<Date | null>(value, defaultValue, onValueChange as (d: Date | null) => void);
  const [open, setOpen] = useFieldPopup(f.disabled);
  const anchor = useRef<HTMLSpanElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const valueId = useId();
  const floating = useFloating(anchor, open, { onDismiss: () => setOpen(false) });
  const text = v ? new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(v) : (placeholder ?? labels.selectDate);
  const close = () => {
    setOpen(false);
    btn.current?.focus();
  };
  return (
    <span ref={anchor} className={cx("rv-select", className)} style={style}>
      <button
        ref={btn}
        type="button"
        id={f.id}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={ariaLabel ? `${ariaLabel}: ${text}` : undefined}
        aria-labelledby={!ariaLabel && f.labelId ? `${f.labelId} ${valueId}` : undefined}
        aria-describedby={f.describedBy}
        disabled={f.disabled}
        className={cx("rv-select__btn", `rv-input--${size}`, f.invalid && "is-invalid")}
        onClick={() => setOpen(!open)}
      >
        <CalendarIcon />
        <span id={valueId} className={cx("rv-select__value", !v && "is-empty")}>{text}</span>
      </button>
      {name && <input type="hidden" name={name} value={v ? iso(v) : ""} disabled={f.disabled} />}
      <div
        ref={floating}
       
        role="dialog"
        aria-label={labels.selectDate}
        className="rv-pop rv-pop--cal"
        hidden={!open}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            close();
          }
        }}
      >
        {open && (
          <Calendar
            {...cal}
            autoFocus
            value={v}
            onValueChange={(d) => {
              set(d);
              close();
            }}
          />
        )}
      </div>
    </span>
  );
}

export interface DateRange {
  /** Primeiro dia do período. */
  start: Date;
  /** Último dia do período, incluído na conta. */
  end: Date;
}

export interface DateRangePreset {
  label: string;
  range: DateRange;
}

const NARROW = "(max-width: 760px)";
const useNarrow = () =>
  useSyncExternalStore(
    (cb) => {
      const m = typeof matchMedia === "function" ? matchMedia(NARROW) : null;
      m?.addEventListener("change", cb);
      return () => m?.removeEventListener("change", cb);
    },
    () => typeof matchMedia === "function" && matchMedia(NARROW).matches,
    () => false,
  );
const countDays = (r: DateRange) => Math.round((+day(r.end) - +day(r.start)) / 864e5) + 1;
const monthIndex = (d: Date) => d.getFullYear() * 12 + d.getMonth();

export interface RangeCalendarProps {
  value?: DateRange | null;
  defaultValue?: DateRange | null;
  /** Chamado só quando o período está completo, ou com `null` ao limpar. */
  onValueChange?: (value: DateRange | null) => void;
  /** Primeira data permitida. */
  min?: Date;
  /** Última data permitida. */
  max?: Date;
  /**
   * Meses lado a lado. Em telas estreitas, mostra sempre um.
   * @default 2
   */
  months?: 1 | 2;
  /** Atalhos prontos, como “Últimos 7 dias”. */
  presets?: DateRangePreset[];
  /**
   * Primeiro dia da semana: 0 é domingo, 1 é segunda.
   * @default 0
   */
  weekStartsOn?: 0 | 1;
  /** Foca o dia ativo ao montar. */
  autoFocus?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** Calendário de período: o primeiro clique marca o início, o segundo marca o fim, em qualquer ordem. */
export function RangeCalendar({ value, defaultValue = null, onValueChange, min, max, months = 2, presets, weekStartsOn = 0, autoFocus, className, style }: RangeCalendarProps) {
  const { labels } = useRelevo();
  const [v, set] = useControlled<DateRange | null>(value, defaultValue, onValueChange);
  const [anchor, setAnchor] = useState<Date | null>(null);
  const [hover, setHover] = useState<Date | null>(null);
  const [focus, setFocus] = useState(() => day(v?.start ?? new Date()));
  const { box, move } = useDayFocus(focus, autoFocus);
  const count = useNarrow() ? 1 : months;
  // Primeiro mês à vista. Perto do limite final, recua para não mostrar um mês inteiro indisponível.
  const frame = (d: Date) => {
    const over = max ? monthIndex(d) + count - 1 - monthIndex(max) : 0;
    return new Date(d.getFullYear(), d.getMonth() - clamp(over, 0, count - 1), 1);
  };
  const [view, setView] = useState(() => frame(focus));
  const off = (d: Date) => outOf(d, min, max);

  const go = (d: Date) => {
    setFocus(d);
    const i = monthIndex(d) - monthIndex(view);
    if (i < 0) setView(frame(d));
    else if (i >= count) setView(new Date(d.getFullYear(), d.getMonth() - count + 1, 1));
  };
  const shift = (n: number) => {
    setView(new Date(view.getFullYear(), view.getMonth() + n, 1));
    setFocus(addMonths(focus, n));
  };
  const pick = (d: Date) => {
    setFocus(d);
    if (!anchor) return setAnchor(d);
    setAnchor(null);
    set(d < anchor ? { start: d, end: anchor } : { start: anchor, end: d });
  };

  // Durante a escolha, a prévia acompanha o cursor ou o foco do teclado.
  const tip = hover && !off(hover) ? hover : anchor;
  const shown = anchor && tip ? (tip < anchor ? { start: tip, end: anchor } : { start: anchor, end: tip }) : v && { start: day(v.start), end: day(v.end) };
  const days = shown ? countDays(shown) : 0;
  const total = `${days} ${days === 1 ? labels.day : labels.days}`;

  const state = (d: Date) => {
    if (!shown || d < shown.start || d > shown.end) return { selected: false, pressed: false };
    const start = same(d, shown.start);
    const end = same(d, shown.end);
    const fixed = anchor ? same(d, anchor) : start || end;
    return {
      selected: true,
      pressed: fixed,
      part: start && end ? "single" : start ? "start" : end ? "end" : "mid",
      note: anchor ? undefined : start ? labels.rangeStart : end ? labels.rangeEnd : undefined,
    };
  };

  return (
    <div
      ref={box}
      className={cx("rv-range", className)}
      style={style}
      data-picking={anchor ? "" : undefined}
      onKeyDown={(e) => {
        if (e.key === "Escape" && anchor) {
          e.preventDefault();
          e.stopPropagation();
          return setAnchor(null);
        }
        const next = (e.target as HTMLElement).closest("td") && dateFromKey(e, focus, weekStartsOn);
        if (!next) return;
        e.preventDefault();
        move.current = true;
        go(next);
      }}
    >
      {presets && presets.length > 0 && (
        <div className="rv-range__presets" role="group" aria-label={labels.shortcuts}>
          {presets.map((p) => {
            const on = !anchor && !!v && same(v.start, p.range.start) && same(v.end, p.range.end);
            return (
              <button
                key={p.label}
                type="button"
                className={cx("rv-chip", on && "is-on")}
                aria-pressed={on}
                disabled={off(day(p.range.start)) || off(day(p.range.end))}
                onClick={() => {
                  setAnchor(null);
                  go(day(p.range.start));
                  set({ start: day(p.range.start), end: day(p.range.end) });
                }}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      )}
      <div className="rv-range__main">
        <div className="rv-range__months">
          {Array.from({ length: count }, (_, i) => (
            <div key={i} className="rv-cal">
              <Month
                month={new Date(view.getFullYear(), view.getMonth() + i, 1)}
                focus={focus}
                weekStartsOn={weekStartsOn}
                outside={false}
                off={off}
                state={state}
                onPick={pick}
                onHover={setHover}
                prev={i === 0 && <Arrow dir="previous" onClick={() => shift(-1)} />}
                next={i === count - 1 && <Arrow dir="next" onClick={() => shift(1)} />}
              />
            </div>
          ))}
        </div>
        <div className="rv-range__foot">
          <span role="status">{anchor ? labels.pickEnd : v ? total : labels.pickStart}</span>
          <button
            type="button"
            className="rv-btn rv-btn--ghost rv-btn--sm"
            disabled={!v && !anchor}
            onClick={() => {
              setAnchor(null);
              if (v) set(null);
            }}
          >
            {labels.clear}
          </button>
        </div>
      </div>
    </div>
  );
}

export interface DateRangePickerProps extends Omit<RangeCalendarProps, "autoFocus"> {
  placeholder?: string;
  /** @default "md" */
  size?: Size;
  /** Envia a data inicial em formulários, no formato AAAA-MM-DD. */
  startName?: string;
  /** Envia a data final em formulários, no formato AAAA-MM-DD. */
  endName?: string;
  id?: string;
  disabled?: boolean;
  required?: boolean;
  /** Marca como inválido. Dentro de `Field`, vem do `error`. */
  invalid?: boolean;
  /** Nome do campo quando ele está fora de um `Field`. */
  "aria-label"?: string;
}

/** Campo que abre o `RangeCalendar` para escolher um período. */
export const DateRangePicker = /* @__PURE__ */ forwardRef<HTMLButtonElement, DateRangePickerProps>(function DateRangePicker(
  { value, defaultValue = null, onValueChange, placeholder, size = "md", startName, endName, className, style, "aria-label": ariaLabel, id, disabled, required, invalid, ...cal },
  ref: Ref<HTMLButtonElement>,
) {
  const f = useField({ id, disabled, required, invalid });
  const { locale, labels } = useRelevo();
  const [v, set] = useControlled<DateRange | null>(value, defaultValue, onValueChange);
  const [open, setOpen] = useFieldPopup(f.disabled);
  const anchor = useRef<HTMLSpanElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const valueId = useId();
  const floating = useFloating(anchor, open, { onDismiss: () => setOpen(false) });
  const text = v ? new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).formatRange(day(v.start), day(v.end)) : (placeholder ?? labels.selectRange);
  const close = () => {
    setOpen(false);
    btn.current?.focus();
  };
  return (
    <span ref={anchor} className={cx("rv-select", className)} style={style}>
      <button
        ref={mergeRefs(ref, btn)}
        type="button"
        id={f.id}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={ariaLabel ? `${ariaLabel}: ${text}` : undefined}
        aria-labelledby={!ariaLabel && f.labelId ? `${f.labelId} ${valueId}` : undefined}
        aria-describedby={f.describedBy}
        disabled={f.disabled}
        className={cx("rv-select__btn", `rv-input--${size}`, f.invalid && "is-invalid")}
        onClick={() => setOpen(!open)}
      >
        <CalendarIcon />
        <span id={valueId} className={cx("rv-select__value", !v && "is-empty")}>{text}</span>
      </button>
      {startName && <input type="hidden" name={startName} value={v ? iso(v.start) : ""} disabled={f.disabled} />}
      {endName && <input type="hidden" name={endName} value={v ? iso(v.end) : ""} disabled={f.disabled} />}
      <div
        ref={floating}
        role="dialog"
        aria-label={labels.selectRange}
        className="rv-pop rv-pop--cal"
        hidden={!open}
        onKeyDown={(e) => {
          if (e.key === "Escape" && !e.defaultPrevented) {
            e.preventDefault();
            e.stopPropagation();
            close();
          }
        }}
      >
        {open && (
          <RangeCalendar
            {...cal}
            autoFocus
            value={v}
            onValueChange={(r) => {
              set(r);
              if (r) close();
            }}
          />
        )}
      </div>
    </span>
  );
});
