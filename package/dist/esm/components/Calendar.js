"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { forwardRef, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { clamp, cx, mergeRefs, useControlled, useFloating } from "../utils.js";
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "../icons.js";
import { useField } from "./Field.js";
import { useRelevo } from "./Provider.js";
const day = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d, n) => {
  const last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last));
};
const same = (a, b) => !!a && !!b && a.toDateString() === b.toDateString();
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function useFormats(locale) {
  return useMemo(
    () => ({
      month: new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }),
      short: new Intl.DateTimeFormat(locale, { weekday: "short" }),
      long: new Intl.DateTimeFormat(locale, { weekday: "long" }),
      full: new Intl.DateTimeFormat(locale, { dateStyle: "full" })
    }),
    [locale]
  );
}
function dateFromKey(e, focus, weekStartsOn) {
  const col = (focus.getDay() - weekStartsOn + 7) % 7;
  return {
    ArrowLeft: () => add(focus, -1),
    ArrowRight: () => add(focus, 1),
    ArrowUp: () => add(focus, -7),
    ArrowDown: () => add(focus, 7),
    Home: () => add(focus, -col),
    End: () => add(focus, 6 - col),
    PageUp: () => addMonths(focus, e.shiftKey ? -12 : -1),
    PageDown: () => addMonths(focus, e.shiftKey ? 12 : 1)
  }[e.key]?.();
}
const outOf = (d, min, max) => min && d < day(min) || max && d > day(max) || false;
function Month({ month, focus, weekStartsOn, outside, off, state, onPick, onHover, prev, next }) {
  const { locale } = useRelevo();
  const fmt = useFormats(locale);
  const title = useId();
  const today = /* @__PURE__ */ new Date();
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const start = add(first, -((first.getDay() - weekStartsOn + 7) % 7));
  const weeks = Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_2, d) => add(start, w * 7 + d)));
  return /* @__PURE__ */ jsxs("div", { className: "rv-cal__month", children: [
    /* @__PURE__ */ jsxs("div", { className: "rv-cal__head", children: [
      prev || /* @__PURE__ */ jsx("span", {}),
      /* @__PURE__ */ jsx("strong", { id: title, "aria-live": "polite", children: fmt.month.format(first) }),
      next || /* @__PURE__ */ jsx("span", {})
    ] }),
    /* @__PURE__ */ jsxs("table", { role: "grid", "aria-labelledby": title, onPointerLeave: onHover && (() => onHover(null)), children: [
      /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", { children: weeks[0].map((d) => /* @__PURE__ */ jsx("th", { scope: "col", abbr: fmt.long.format(d), children: fmt.short.format(d).replace(".", "").slice(0, 3) }, d.getDay())) }) }),
      /* @__PURE__ */ jsx("tbody", { children: weeks.map((w) => /* @__PURE__ */ jsx("tr", { children: w.map((d) => {
        const out = d.getMonth() !== first.getMonth();
        if (out && !outside) return /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx("span", { className: "rv-cal__blank" }) }, iso(d));
        const s = state(d);
        return /* @__PURE__ */ jsx("td", { role: "gridcell", "aria-selected": s.selected, "data-part": s.part, children: /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            tabIndex: same(d, focus) ? 0 : -1,
            disabled: off(d),
            "aria-label": s.note ? `${fmt.full.format(d)}, ${s.note}` : fmt.full.format(d),
            "aria-current": same(d, today) ? "date" : void 0,
            "aria-pressed": s.pressed,
            className: out ? "is-out" : void 0,
            onClick: () => onPick(d),
            onPointerEnter: onHover && (() => onHover(d)),
            onFocus: onHover && (() => onHover(d)),
            children: d.getDate()
          }
        ) }, iso(d));
      }) }, iso(w[0]))) })
    ] })
  ] });
}
function Arrow({ dir, onClick }) {
  const { labels } = useRelevo();
  return /* @__PURE__ */ jsx("button", { type: "button", className: "rv-btn rv-btn--secondary rv-btn--sm rv-btn--icon", "aria-label": dir === "next" ? labels.nextMonth : labels.previousMonth, onClick, children: dir === "next" ? /* @__PURE__ */ jsx(ChevronRightIcon, {}) : /* @__PURE__ */ jsx(ChevronLeftIcon, {}) });
}
function useDayFocus(focus, autoFocus) {
  const box = useRef(null);
  const move = useRef(!!autoFocus);
  useEffect(() => {
    if (!move.current) return;
    move.current = false;
    box.current?.querySelector('td [tabindex="0"]')?.focus();
  }, [focus]);
  return { box, move };
}
function Calendar({ value, defaultValue = null, onValueChange, min, max, weekStartsOn = 0, autoFocus, className, style }) {
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const [focus, setFocus] = useState(() => day(v ?? /* @__PURE__ */ new Date()));
  const { box, move } = useDayFocus(focus, autoFocus);
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref: box,
      className: cx("rv-cal", className),
      style,
      onKeyDown: (e) => {
        const next = e.target.closest("td") && dateFromKey(e, focus, weekStartsOn);
        if (!next) return;
        e.preventDefault();
        move.current = true;
        setFocus(next);
      },
      children: /* @__PURE__ */ jsx(
        Month,
        {
          month: focus,
          focus,
          weekStartsOn,
          outside: true,
          off: (d) => outOf(d, min, max),
          state: (d) => ({ selected: same(d, v), pressed: same(d, v) }),
          onPick: (d) => {
            setFocus(d);
            set(d);
          },
          prev: /* @__PURE__ */ jsx(Arrow, { dir: "previous", onClick: () => setFocus(addMonths(focus, -1)) }),
          next: /* @__PURE__ */ jsx(Arrow, { dir: "next", onClick: () => setFocus(addMonths(focus, 1)) })
        }
      )
    }
  );
}
function DatePicker({ value, defaultValue = null, onValueChange, placeholder, size = "md", name, className, style, "aria-label": ariaLabel, id, disabled, required, invalid, ...cal }) {
  const f = useField({ id, disabled, required, invalid });
  const { locale, labels } = useRelevo();
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const [open, setOpen] = useState(false);
  const anchor = useRef(null);
  const btn = useRef(null);
  const valueId = useId();
  const floating = useFloating(anchor, open, { onDismiss: () => setOpen(false) });
  const text = v ? new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(v) : placeholder ?? labels.selectDate;
  const close = () => {
    setOpen(false);
    btn.current?.focus();
  };
  return /* @__PURE__ */ jsxs("span", { ref: anchor, className: cx("rv-select", className), style, children: [
    /* @__PURE__ */ jsxs(
      "button",
      {
        ref: btn,
        type: "button",
        id: f.id,
        "aria-haspopup": "dialog",
        "aria-expanded": open,
        "aria-label": ariaLabel ? `${ariaLabel}: ${text}` : void 0,
        "aria-labelledby": !ariaLabel && f.labelId ? `${f.labelId} ${valueId}` : void 0,
        "aria-describedby": f.describedBy,
        disabled: f.disabled,
        className: cx("rv-select__btn", `rv-input--${size}`, f.invalid && "is-invalid"),
        onClick: () => setOpen(!open),
        children: [
          /* @__PURE__ */ jsx(CalendarIcon, {}),
          /* @__PURE__ */ jsx("span", { id: valueId, className: cx("rv-select__value", !v && "is-empty"), children: text })
        ]
      }
    ),
    name && /* @__PURE__ */ jsx("input", { type: "hidden", name, value: v ? iso(v) : "" }),
    /* @__PURE__ */ jsx(
      "div",
      {
        ref: floating,
        role: "dialog",
        "aria-label": labels.selectDate,
        className: "rv-pop rv-pop--cal",
        hidden: !open,
        onKeyDown: (e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            close();
          }
        },
        children: open && /* @__PURE__ */ jsx(
          Calendar,
          {
            ...cal,
            autoFocus: true,
            value: v,
            onValueChange: (d) => {
              set(d);
              close();
            }
          }
        )
      }
    )
  ] });
}
const NARROW = "(max-width: 760px)";
const useNarrow = () => useSyncExternalStore(
  (cb) => {
    const m = typeof matchMedia === "function" ? matchMedia(NARROW) : null;
    m?.addEventListener("change", cb);
    return () => m?.removeEventListener("change", cb);
  },
  () => typeof matchMedia === "function" && matchMedia(NARROW).matches,
  () => false
);
const countDays = (r) => Math.round((+day(r.end) - +day(r.start)) / 864e5) + 1;
const monthIndex = (d) => d.getFullYear() * 12 + d.getMonth();
function RangeCalendar({ value, defaultValue = null, onValueChange, min, max, months = 2, presets, weekStartsOn = 0, autoFocus, className, style }) {
  const { labels } = useRelevo();
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const [anchor, setAnchor] = useState(null);
  const [hover, setHover] = useState(null);
  const [focus, setFocus] = useState(() => day(v?.start ?? /* @__PURE__ */ new Date()));
  const { box, move } = useDayFocus(focus, autoFocus);
  const count = useNarrow() ? 1 : months;
  const frame = (d) => {
    const over = max ? monthIndex(d) + count - 1 - monthIndex(max) : 0;
    return new Date(d.getFullYear(), d.getMonth() - clamp(over, 0, count - 1), 1);
  };
  const [view, setView] = useState(() => frame(focus));
  const off = (d) => outOf(d, min, max);
  const go = (d) => {
    setFocus(d);
    const i = monthIndex(d) - monthIndex(view);
    if (i < 0) setView(frame(d));
    else if (i >= count) setView(new Date(d.getFullYear(), d.getMonth() - count + 1, 1));
  };
  const shift = (n) => {
    setView(new Date(view.getFullYear(), view.getMonth() + n, 1));
    setFocus(addMonths(focus, n));
  };
  const pick = (d) => {
    setFocus(d);
    if (!anchor) return setAnchor(d);
    setAnchor(null);
    set(d < anchor ? { start: d, end: anchor } : { start: anchor, end: d });
  };
  const tip = hover && !off(hover) ? hover : anchor;
  const shown = anchor && tip ? tip < anchor ? { start: tip, end: anchor } : { start: anchor, end: tip } : v && { start: day(v.start), end: day(v.end) };
  const days = shown ? countDays(shown) : 0;
  const total = `${days} ${days === 1 ? labels.day : labels.days}`;
  const state = (d) => {
    if (!shown || d < shown.start || d > shown.end) return { selected: false, pressed: false };
    const start = same(d, shown.start);
    const end = same(d, shown.end);
    const fixed = anchor ? same(d, anchor) : start || end;
    return {
      selected: true,
      pressed: fixed,
      part: start && end ? "single" : start ? "start" : end ? "end" : "mid",
      note: anchor ? void 0 : start ? labels.rangeStart : end ? labels.rangeEnd : void 0
    };
  };
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: box,
      className: cx("rv-range", className),
      style,
      "data-picking": anchor ? "" : void 0,
      onKeyDown: (e) => {
        if (e.key === "Escape" && anchor) {
          e.preventDefault();
          e.stopPropagation();
          return setAnchor(null);
        }
        const next = e.target.closest("td") && dateFromKey(e, focus, weekStartsOn);
        if (!next) return;
        e.preventDefault();
        move.current = true;
        go(next);
      },
      children: [
        presets && presets.length > 0 && /* @__PURE__ */ jsx("div", { className: "rv-range__presets", role: "group", "aria-label": labels.shortcuts, children: presets.map((p) => {
          const on = !anchor && !!v && same(v.start, p.range.start) && same(v.end, p.range.end);
          return /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: cx("rv-chip", on && "is-on"),
              "aria-pressed": on,
              disabled: off(day(p.range.start)) || off(day(p.range.end)),
              onClick: () => {
                setAnchor(null);
                go(day(p.range.start));
                set({ start: day(p.range.start), end: day(p.range.end) });
              },
              children: p.label
            },
            p.label
          );
        }) }),
        /* @__PURE__ */ jsxs("div", { className: "rv-range__main", children: [
          /* @__PURE__ */ jsx("div", { className: "rv-range__months", children: Array.from({ length: count }, (_, i) => /* @__PURE__ */ jsx("div", { className: "rv-cal", children: /* @__PURE__ */ jsx(
            Month,
            {
              month: new Date(view.getFullYear(), view.getMonth() + i, 1),
              focus,
              weekStartsOn,
              outside: false,
              off,
              state,
              onPick: pick,
              onHover: setHover,
              prev: i === 0 && /* @__PURE__ */ jsx(Arrow, { dir: "previous", onClick: () => shift(-1) }),
              next: i === count - 1 && /* @__PURE__ */ jsx(Arrow, { dir: "next", onClick: () => shift(1) })
            }
          ) }, i)) }),
          /* @__PURE__ */ jsxs("div", { className: "rv-range__foot", children: [
            /* @__PURE__ */ jsx("span", { role: "status", children: anchor ? labels.pickEnd : v ? total : labels.pickStart }),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                className: "rv-btn rv-btn--ghost rv-btn--sm",
                disabled: !v && !anchor,
                onClick: () => {
                  setAnchor(null);
                  if (v) set(null);
                },
                children: labels.clear
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const DateRangePicker = /* @__PURE__ */ forwardRef(function DateRangePicker2({ value, defaultValue = null, onValueChange, placeholder, size = "md", startName, endName, className, style, "aria-label": ariaLabel, id, disabled, required, invalid, ...cal }, ref) {
  const f = useField({ id, disabled, required, invalid });
  const { locale, labels } = useRelevo();
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const [open, setOpen] = useState(false);
  const anchor = useRef(null);
  const btn = useRef(null);
  const valueId = useId();
  const floating = useFloating(anchor, open, { onDismiss: () => setOpen(false) });
  const text = v ? new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).formatRange(day(v.start), day(v.end)) : placeholder ?? labels.selectRange;
  const close = () => {
    setOpen(false);
    btn.current?.focus();
  };
  return /* @__PURE__ */ jsxs("span", { ref: anchor, className: cx("rv-select", className), style, children: [
    /* @__PURE__ */ jsxs(
      "button",
      {
        ref: mergeRefs(ref, btn),
        type: "button",
        id: f.id,
        "aria-haspopup": "dialog",
        "aria-expanded": open,
        "aria-label": ariaLabel ? `${ariaLabel}: ${text}` : void 0,
        "aria-labelledby": !ariaLabel && f.labelId ? `${f.labelId} ${valueId}` : void 0,
        "aria-describedby": f.describedBy,
        disabled: f.disabled,
        className: cx("rv-select__btn", `rv-input--${size}`, f.invalid && "is-invalid"),
        onClick: () => setOpen(!open),
        children: [
          /* @__PURE__ */ jsx(CalendarIcon, {}),
          /* @__PURE__ */ jsx("span", { id: valueId, className: cx("rv-select__value", !v && "is-empty"), children: text })
        ]
      }
    ),
    startName && /* @__PURE__ */ jsx("input", { type: "hidden", name: startName, value: v ? iso(v.start) : "" }),
    endName && /* @__PURE__ */ jsx("input", { type: "hidden", name: endName, value: v ? iso(v.end) : "" }),
    /* @__PURE__ */ jsx(
      "div",
      {
        ref: floating,
        role: "dialog",
        "aria-label": labels.selectRange,
        className: "rv-pop rv-pop--cal",
        hidden: !open,
        onKeyDown: (e) => {
          if (e.key === "Escape" && !e.defaultPrevented) {
            e.preventDefault();
            e.stopPropagation();
            close();
          }
        },
        children: open && /* @__PURE__ */ jsx(
          RangeCalendar,
          {
            ...cal,
            autoFocus: true,
            value: v,
            onValueChange: (r) => {
              set(r);
              if (r) close();
            }
          }
        )
      }
    )
  ] });
});
export {
  Calendar,
  DatePicker,
  DateRangePicker,
  RangeCalendar
};
