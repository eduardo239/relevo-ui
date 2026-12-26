"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef, Fragment as Fragment2, useEffect, useId, useRef, useState } from "react";
import { cx, fold, mergeRefs, useControlled, useFloating } from "../utils.js";
import { CheckIcon, ChevronDownIcon, CloseIcon, PlusIcon } from "../icons.js";
import { useField } from "./Field.js";
import { useRelevo } from "./Provider.js";
const Core = /* @__PURE__ */ forwardRef(function Core2({ multi, chosen, setChosen, clearable, max, options, placeholder, onSearch, filter = true, loading, onCreate, emptyText, size = "md", startIcon, name, className, style, "aria-label": ariaLabel, ...p }, ref) {
  const f = useField({ ...p, "aria-label": ariaLabel });
  const { labels } = useRelevo();
  const [text, setText] = useState(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const anchor = useRef(null);
  const input = useRef(null);
  const list = useId();
  const floating = useFloating(anchor, open, { matchWidth: true, onDismiss: () => setOpen(false) });
  const byValue = (v) => options.find((o) => o.value === v);
  const current = multi ? "" : byValue(chosen[0] ?? "")?.label ?? "";
  const typed = text ?? "";
  const needle = fold(typed.trim());
  const found = filter && needle ? options.filter((o) => fold(`${o.label} ${o.keywords ?? ""}`).includes(needle)) : options;
  const fresh = !!onCreate && !!needle && !loading && !options.some((o) => fold(o.label) === needle);
  const full = multi && max !== void 0 && chosen.length >= max;
  const blocked = (o) => !!o.disabled || full && !chosen.includes(o.value);
  const total = found.length + (fresh ? 1 : 0);
  useEffect(() => {
    if (open) document.getElementById(`${list}-${active}`)?.scrollIntoView?.({ block: "nearest" });
  }, [open, active, list]);
  const show = () => {
    if (f.disabled || open) return;
    const at = multi ? -1 : options.findIndex((o) => o.value === chosen[0]);
    setActive(Math.max(at, 0));
    setOpen(true);
  };
  const search = (t) => {
    setText(t);
    setActive(0);
    setOpen(true);
    onSearch?.(t);
  };
  const reset = () => {
    if (text) onSearch?.("");
    setText(null);
  };
  const remove = (v) => setChosen(chosen.filter((x) => x !== v));
  const pick = (i) => {
    if (fresh && i === found.length) {
      onCreate(typed.trim());
      reset();
      return setOpen(multi);
    }
    const o = found[i];
    if (!o || blocked(o)) return;
    if (multi) {
      if (chosen.includes(o.value)) remove(o.value);
      else setChosen([...chosen, o.value]);
      if (text) {
        reset();
        setActive(options.indexOf(o));
      }
    } else {
      setChosen([o.value]);
      reset();
      setOpen(false);
    }
  };
  const move = (dir) => {
    for (let n = 1; n <= total; n++) {
      const i = (active + dir * n + total * n) % total;
      if (i === found.length || !blocked(found[i])) return setActive(i);
    }
  };
  const onKeyDown = (e) => {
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
    } else if (e.key === "Backspace" && multi && !typed && chosen.length) remove(chosen.at(-1));
  };
  const mark = (label) => {
    const at = needle ? fold(label).indexOf(needle) : -1;
    if (at < 0 || fold(label).length !== label.length) return label;
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      label.slice(0, at),
      /* @__PURE__ */ jsx("mark", { children: label.slice(at, at + needle.length) }),
      label.slice(at + needle.length)
    ] });
  };
  const row = (o, i) => {
    const on = chosen.includes(o.value);
    return /* @__PURE__ */ jsxs("div", { id: `${list}-${i}`, role: "option", "aria-selected": on, "aria-disabled": blocked(o) || void 0, className: cx("rv-item", i === active && "is-active"), onPointerMove: () => i !== active && !blocked(o) && setActive(i), onPointerDown: (e) => e.preventDefault(), onClick: () => pick(i), children: [
      o.icon,
      /* @__PURE__ */ jsxs("span", { className: "rv-item__text", children: [
        mark(o.label),
        o.description && /* @__PURE__ */ jsx("small", { children: o.description })
      ] }),
      on && /* @__PURE__ */ jsx(CheckIcon, { className: "rv-item__check" })
    ] }, o.value);
  };
  const groups = [];
  found.forEach((o, i) => {
    if (!groups.length || groups.at(-1).name !== o.group) groups.push({ name: o.group, rows: [] });
    groups.at(-1).rows.push(row(o, i));
  });
  const clear = clearable && !f.disabled && (chosen.length > 0 || typed !== "");
  return /* @__PURE__ */ jsxs("div", { ref: anchor, className: cx("rv-combo", className), style, children: [
    /* @__PURE__ */ jsxs(
      "div",
      {
        className: cx("rv-input", `rv-input--${size}`, multi && "rv-combo--multi", f.invalid && "is-invalid", f.disabled && "is-disabled"),
        onPointerDown: (e) => {
          if (e.target === input.current || e.target.closest("button")) return;
          e.preventDefault();
          input.current?.focus();
          show();
        },
        children: [
          startIcon && /* @__PURE__ */ jsx("span", { className: "rv-input__icon", children: startIcon }),
          multi && chosen.map((v) => {
            const label = byValue(v)?.label ?? v;
            return /* @__PURE__ */ jsxs("span", { className: "rv-chip rv-combo__chip", children: [
              /* @__PURE__ */ jsx("span", { children: label }),
              /* @__PURE__ */ jsx("button", { type: "button", tabIndex: -1, disabled: f.disabled, className: "rv-chip__x", "aria-label": `${labels.remove} ${label}`, onClick: () => {
                remove(v);
                input.current?.focus();
              }, children: /* @__PURE__ */ jsx(CloseIcon, {}) })
            ] }, v);
          }),
          /* @__PURE__ */ jsx(
            "input",
            {
              ref: mergeRefs(ref, input),
              id: f.id,
              type: "text",
              role: "combobox",
              autoComplete: "off",
              spellCheck: false,
              "aria-autocomplete": "list",
              "aria-expanded": open,
              "aria-controls": list,
              "aria-activedescendant": open && total ? `${list}-${active}` : void 0,
              "aria-label": ariaLabel,
              "aria-describedby": f.describedBy,
              "aria-invalid": f.invalid || void 0,
              required: f.required && !chosen.length,
              disabled: f.disabled,
              placeholder: multi && chosen.length ? void 0 : placeholder ?? labels.select,
              value: text ?? current,
              onChange: (e) => search(e.target.value),
              onClick: show,
              onFocus: (e) => !multi && e.target.select(),
              onBlur: () => {
                if (!multi && clearable && text === "" && chosen.length) setChosen([]);
                reset();
                setOpen(false);
              },
              onKeyDown
            }
          ),
          clear && /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              tabIndex: -1,
              className: "rv-input__action rv-combo__clear",
              "aria-label": labels.clear,
              onPointerDown: (e) => e.preventDefault(),
              onClick: () => {
                setChosen([]);
                reset();
                input.current?.focus();
              },
              children: /* @__PURE__ */ jsx(CloseIcon, {})
            }
          ),
          /* @__PURE__ */ jsx(ChevronDownIcon, { className: cx("rv-select__chev rv-combo__chev", open && "is-open") })
        ]
      }
    ),
    name && (multi ? chosen.map((v) => /* @__PURE__ */ jsx("input", { type: "hidden", name, value: v }, v)) : /* @__PURE__ */ jsx("input", { type: "hidden", name, value: chosen[0] ?? "" })),
    /* @__PURE__ */ jsxs("div", { ref: floating, className: "rv-pop", hidden: !open, children: [
      /* @__PURE__ */ jsxs("div", { id: list, role: "listbox", "aria-multiselectable": multi || void 0, "aria-label": ariaLabel, "aria-labelledby": ariaLabel ? void 0 : f.labelId, "aria-busy": loading || void 0, className: "rv-list", children: [
        !loading && groups.map((g, i) => g.name ? /* @__PURE__ */ jsxs("div", { role: "group", "aria-labelledby": `${list}-g${i}`, children: [
          /* @__PURE__ */ jsx("div", { id: `${list}-g${i}`, role: "presentation", className: "rv-list__head", children: g.name }),
          g.rows
        ] }, g.name) : /* @__PURE__ */ jsx(Fragment2, { children: g.rows }, i)),
        fresh && /* @__PURE__ */ jsxs("div", { id: `${list}-${found.length}`, role: "option", "aria-selected": false, className: cx("rv-item", active === found.length && "is-active"), onPointerMove: () => setActive(found.length), onPointerDown: (e) => e.preventDefault(), onClick: () => pick(found.length), children: [
          /* @__PURE__ */ jsx(PlusIcon, {}),
          /* @__PURE__ */ jsxs("span", { className: "rv-item__text", children: [
            labels.create,
            " \u201C",
            typed.trim(),
            "\u201D"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { role: "status", className: cx("rv-list__note", !loading && total > 0 && "rv-sr"), children: loading ? /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("span", { className: "rv-spinner", "aria-hidden": "true" }),
        " ",
        labels.loading
      ] }) : open && !total && (emptyText ?? labels.noResults) })
    ] })
  ] });
});
const Combobox = /* @__PURE__ */ forwardRef(function Combobox2({ value, defaultValue = null, onValueChange, clearable = true, ...rest }, ref) {
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  return /* @__PURE__ */ jsx(Core, { ref, ...rest, multi: false, clearable, chosen: v === null ? [] : [v], setChosen: (l) => set(l[0] ?? null) });
});
const empty = [];
const MultiCombobox = /* @__PURE__ */ forwardRef(function MultiCombobox2({ value, defaultValue = empty, onValueChange, clearable = true, ...rest }, ref) {
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  return /* @__PURE__ */ jsx(Core, { ref, ...rest, multi: true, clearable, chosen: v, setChosen: set });
});
export {
  Combobox,
  MultiCombobox
};
