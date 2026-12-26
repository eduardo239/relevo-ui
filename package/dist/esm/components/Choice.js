"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { createContext, forwardRef, useContext, useEffect, useId, useRef } from "react";
import { cx, mergeRefs, useControlled, useThumb } from "../utils.js";
import { CheckIcon, MinusIcon } from "../icons.js";
const Checkbox = /* @__PURE__ */ forwardRef(function Checkbox2({ label, description, indeterminate = false, className, style, ...rest }, ref) {
  const inner = useRef(null);
  useEffect(() => {
    if (inner.current) inner.current.indeterminate = indeterminate;
  });
  return /* @__PURE__ */ jsxs("label", { className: cx("rv-choice", className), style, children: [
    /* @__PURE__ */ jsx("input", { ref: mergeRefs(ref, inner), type: "checkbox", ...rest }),
    /* @__PURE__ */ jsx("span", { className: "rv-check", "aria-hidden": "true", children: indeterminate ? /* @__PURE__ */ jsx(MinusIcon, { strokeWidth: 3 }) : /* @__PURE__ */ jsx(CheckIcon, { strokeWidth: 3 }) }),
    (label || description) && /* @__PURE__ */ jsxs("span", { className: "rv-choice__text", children: [
      label,
      description && /* @__PURE__ */ jsx("small", { children: description })
    ] })
  ] });
});
const Switch = /* @__PURE__ */ forwardRef(function Switch2({ label, description, side = "start", className, style, ...rest }, ref) {
  return /* @__PURE__ */ jsxs("label", { className: cx("rv-choice", side === "end" && "rv-choice--end", className), style, children: [
    /* @__PURE__ */ jsx("input", { ref, type: "checkbox", role: "switch", ...rest }),
    /* @__PURE__ */ jsx("span", { className: "rv-switch", "aria-hidden": "true", children: /* @__PURE__ */ jsx("i", {}) }),
    (label || description) && /* @__PURE__ */ jsxs("span", { className: "rv-choice__text", children: [
      label,
      description && /* @__PURE__ */ jsx("small", { children: description })
    ] })
  ] });
});
const RadioContext = /* @__PURE__ */ createContext(null);
function RadioGroup({ label, value, defaultValue, onValueChange, name, direction = "column", disabled, className, children, ...rest }) {
  const auto = useId();
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  return /* @__PURE__ */ jsx(RadioContext.Provider, { value: { name: name ?? auto, value: v, set, disabled }, children: /* @__PURE__ */ jsxs("fieldset", { role: "radiogroup", ...rest, disabled, className: cx("rv-radio-group", className), children: [
    label && /* @__PURE__ */ jsx("legend", { className: "rv-field__label", children: label }),
    /* @__PURE__ */ jsx("div", { className: "rv-radio-group__items", style: { flexDirection: direction }, children })
  ] }) });
}
const Radio = /* @__PURE__ */ forwardRef(function Radio2({ value, label, description, className, style, ...rest }, ref) {
  const g = useContext(RadioContext);
  return /* @__PURE__ */ jsxs("label", { className: cx("rv-choice", className), style, children: [
    /* @__PURE__ */ jsx("input", { ref, type: "radio", value, ...rest, ...g ? { name: g.name, checked: g.value === value, onChange: () => g.set(value) } : null }),
    /* @__PURE__ */ jsx("span", { className: "rv-check rv-check--radio", "aria-hidden": "true" }),
    (label || description) && /* @__PURE__ */ jsxs("span", { className: "rv-choice__text", children: [
      label,
      description && /* @__PURE__ */ jsx("small", { children: description })
    ] })
  ] });
});
function SegmentedControl({ options, value, defaultValue, onValueChange, name, fullWidth, className, ...rest }) {
  const auto = useId();
  const [v, set] = useControlled(value, defaultValue ?? options[0]?.value ?? "", onValueChange);
  const list = useRef(null);
  useThumb(list, "label:has(input:checked)", v);
  return /* @__PURE__ */ jsxs("fieldset", { role: "radiogroup", ref: list, ...rest, className: cx("rv-seg", fullWidth && "rv-seg--full", className), children: [
    /* @__PURE__ */ jsx("span", { className: "rv-thumb", "aria-hidden": "true" }),
    options.map((o) => /* @__PURE__ */ jsxs("label", { className: "rv-seg__item", children: [
      /* @__PURE__ */ jsx("input", { type: "radio", name: name ?? auto, value: o.value, checked: v === o.value, disabled: o.disabled, onChange: () => set(o.value) }),
      o.icon,
      /* @__PURE__ */ jsx("span", { children: o.label })
    ] }, o.value))
  ] });
}
export {
  Checkbox,
  Radio,
  RadioGroup,
  SegmentedControl,
  Switch
};
