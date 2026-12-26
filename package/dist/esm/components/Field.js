"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { createContext, useContext, useId } from "react";
import { cx } from "../utils.js";
import { DangerIcon } from "../icons.js";
const FieldContext = /* @__PURE__ */ createContext(null);
function useField(p) {
  const f = useContext(FieldContext);
  const auto = useId();
  const invalid = p.invalid ?? f?.invalid ?? false;
  return {
    // Com nome próprio, o controle é um vizinho dentro do Field (como um Select no InputGroup) e não usa o rótulo dele.
    id: p.id ?? (p["aria-label"] ? void 0 : f?.id) ?? auto,
    labelId: p["aria-label"] ? void 0 : f?.labelId,
    invalid,
    required: p.required ?? f?.required,
    disabled: p.disabled ?? f?.disabled,
    describedBy: cx(p["aria-describedby"], f?.describedBy) || void 0
  };
}
function Field({ label, hint, error, required = false, disabled = false, controlId, className, children, ...rest }) {
  const auto = useId();
  const id = controlId ?? auto;
  const labelId = `${id}-label`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = cx(error ? errorId : null, hint ? hintId : null) || void 0;
  return /* @__PURE__ */ jsx(FieldContext.Provider, { value: { id, labelId, describedBy, invalid: !!error, required, disabled }, children: /* @__PURE__ */ jsxs("div", { ...rest, className: cx("rv-field", disabled && "is-disabled", className), children: [
    /* @__PURE__ */ jsxs("label", { id: labelId, htmlFor: id, className: "rv-field__label", children: [
      label,
      required && /* @__PURE__ */ jsx("span", { "aria-hidden": "true", className: "rv-field__req", children: " *" })
    ] }),
    children,
    error && /* @__PURE__ */ jsxs("p", { id: errorId, role: "alert", className: "rv-field__error", children: [
      /* @__PURE__ */ jsx(DangerIcon, {}),
      " ",
      /* @__PURE__ */ jsx("span", { children: error })
    ] }),
    hint && /* @__PURE__ */ jsx("p", { id: hintId, className: "rv-field__hint", children: hint })
  ] }) });
}
export {
  Field,
  useField
};
