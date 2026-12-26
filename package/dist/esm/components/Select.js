"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { forwardRef, useEffect, useId, useRef, useState } from "react";
import { cx, useControlled, useFloating } from "../utils.js";
import { CheckIcon, ChevronDownIcon } from "../icons.js";
import { useField } from "./Field.js";
import { useRelevo } from "./Provider.js";
const Select = /* @__PURE__ */ forwardRef(function Select2({ options, value, defaultValue = "", onValueChange, placeholder, size = "md", name, className, style, "aria-label": ariaLabel, ...p }, ref) {
  const f = useField({ ...p, "aria-label": ariaLabel });
  const { labels } = useRelevo();
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const anchor = useRef(null);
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
  const choose = (i) => {
    const o = options[i];
    if (!o || o.disabled) return;
    set(o.value);
    setOpen(false);
  };
  const move = (from, dir) => {
    for (let i = from; i >= 0 && i < options.length; i += dir) if (!options[i].disabled) return setActive(i);
  };
  const onKeyDown = (e) => {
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
    else if (key === "Enter" || key === " " && Date.now() - typed.current.at > 600) return e.preventDefault(), choose(active);
    if (key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      const t = typed.current;
      t.text = Date.now() - t.at > 600 ? key : t.text + key;
      t.at = Date.now();
      const i = options.findIndex((o) => !o.disabled && o.label.toLocaleLowerCase().startsWith(t.text.toLocaleLowerCase()));
      if (i >= 0) open ? setActive(i) : set(options[i].value);
    }
  };
  return /* @__PURE__ */ jsxs("span", { ref: anchor, className: cx("rv-select", className), style, children: [
    /* @__PURE__ */ jsxs(
      "button",
      {
        ref,
        type: "button",
        id: f.id,
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": open,
        "aria-controls": list,
        "aria-activedescendant": open && active >= 0 ? `${list}-${active}` : void 0,
        "aria-label": ariaLabel ? `${ariaLabel}: ${current?.label ?? placeholder ?? labels.select}` : void 0,
        "aria-labelledby": !ariaLabel && f.labelId ? `${f.labelId} ${valueId}` : void 0,
        "aria-describedby": f.describedBy,
        "aria-invalid": f.invalid || void 0,
        "aria-required": f.required || void 0,
        disabled: f.disabled,
        className: cx("rv-select__btn", `rv-input--${size}`, f.invalid && "is-invalid"),
        onClick: () => open ? setOpen(false) : show(),
        onKeyDown,
        children: [
          current?.icon,
          /* @__PURE__ */ jsx("span", { id: valueId, className: cx("rv-select__value", !current && "is-empty"), children: current?.label ?? placeholder ?? labels.select }),
          /* @__PURE__ */ jsx(ChevronDownIcon, { className: "rv-select__chev" })
        ]
      }
    ),
    name && /* @__PURE__ */ jsx("input", { type: "hidden", name, value: v }),
    /* @__PURE__ */ jsx("div", { ref: floating, className: "rv-pop", hidden: !open, children: /* @__PURE__ */ jsx("ul", { id: list, role: "listbox", className: "rv-list", "aria-label": ariaLabel, "aria-labelledby": ariaLabel ? void 0 : f.labelId, children: options.map((o, i) => /* @__PURE__ */ jsxs(
      "li",
      {
        id: `${list}-${i}`,
        role: "option",
        "aria-selected": o.value === v,
        "aria-disabled": o.disabled || void 0,
        className: cx("rv-item", i === active && "is-active"),
        onPointerMove: () => !o.disabled && i !== active && setActive(i),
        onPointerDown: (e) => e.preventDefault(),
        onClick: () => choose(i),
        children: [
          o.icon,
          /* @__PURE__ */ jsxs("span", { className: "rv-item__text", children: [
            o.label,
            o.description && /* @__PURE__ */ jsx("small", { children: o.description })
          ] }),
          o.value === v && /* @__PURE__ */ jsx(CheckIcon, { className: "rv-item__check" })
        ]
      },
      o.value
    )) }) })
  ] });
});
export {
  Select
};
