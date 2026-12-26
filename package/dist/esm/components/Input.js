"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { forwardRef, useId, useRef, useState } from "react";
import { clamp, cx, mergeRefs, useControlled } from "../utils.js";
import { passwordScore } from "../password.js";
import { CheckIcon, EyeIcon, EyeOffIcon, MinusIcon, PlusIcon } from "../icons.js";
import { useField } from "./Field.js";
import { useRelevo } from "./Provider.js";
function PasswordMeter({ id, password, strength, rules }) {
  const { labels } = useRelevo();
  const score = strength ? clamp(Math.round(typeof strength === "function" ? strength(password) : passwordScore(password)), 0, 4) : 0;
  const tests = [(p) => p.length >= 8, (p) => /[a-z]/.test(p) && /[A-Z]/.test(p), (p) => /\d/.test(p), (p) => /[^A-Za-z0-9\s]/.test(p)];
  const list = rules === true ? labels.passwordRules.map((label, i) => ({ label, test: tests[i] })) : rules || [];
  const word = score ? labels.strength[score - 1] : "";
  return /* @__PURE__ */ jsxs("div", { id, className: "rv-pass__meter", "data-score": score, children: [
    strength && /* @__PURE__ */ jsxs("div", { className: "rv-pass__bar", children: [
      /* @__PURE__ */ jsx("span", { className: "rv-pass__steps", "aria-hidden": "true", children: [1, 2, 3, 4].map((n) => /* @__PURE__ */ jsx("i", { className: n <= score ? "is-on" : void 0 }, n)) }),
      /* @__PURE__ */ jsx("span", { className: "rv-pass__word", "aria-hidden": "true", children: word }),
      /* @__PURE__ */ jsx("span", { role: "status", className: "rv-sr", children: word && `${labels.passwordStrength}: ${word}` })
    ] }),
    list.length > 0 && /* @__PURE__ */ jsx("ul", { className: "rv-pass__rules", children: list.map((r) => {
      const ok = r.test(password);
      return /* @__PURE__ */ jsxs("li", { className: ok ? "is-ok" : void 0, children: [
        /* @__PURE__ */ jsx("i", { "aria-hidden": "true", children: /* @__PURE__ */ jsx(CheckIcon, { strokeWidth: 3.2 }) }),
        r.label,
        /* @__PURE__ */ jsxs("span", { className: "rv-sr", children: [
          ", ",
          ok ? labels.met : labels.unmet
        ] })
      ] }, r.label);
    }) })
  ] });
}
const Input = /* @__PURE__ */ forwardRef(function Input2({ size = "md", startIcon, endIcon, invalid, strength, rules, className, type = "text", style, onChange, ...rest }, ref) {
  const f = useField({ ...rest, invalid });
  const { labels } = useRelevo();
  const [show, setShow] = useState(false);
  const [typed, setTyped] = useState(String(rest.defaultValue ?? ""));
  const meterId = useId();
  const password = type === "password";
  const metered = password && !!(strength || rules);
  const box = /* @__PURE__ */ jsxs("span", { className: cx("rv-input", `rv-input--${size}`, f.invalid && "is-invalid", f.disabled && "is-disabled", !metered && className), style: metered ? void 0 : style, children: [
    startIcon && /* @__PURE__ */ jsx("span", { className: "rv-input__icon", children: startIcon }),
    /* @__PURE__ */ jsx(
      "input",
      {
        ref,
        ...rest,
        id: f.id,
        type: password && show ? "text" : type,
        required: f.required,
        disabled: f.disabled,
        "aria-invalid": f.invalid || void 0,
        "aria-describedby": cx(f.describedBy, metered && rules && meterId) || void 0,
        onChange: (e) => {
          if (metered) setTyped(e.target.value);
          onChange?.(e);
        }
      }
    ),
    password ? /* @__PURE__ */ jsx("button", { type: "button", className: "rv-input__action", disabled: f.disabled, "aria-label": show ? labels.hidePassword : labels.showPassword, onClick: () => setShow(!show), children: show ? /* @__PURE__ */ jsx(EyeOffIcon, {}) : /* @__PURE__ */ jsx(EyeIcon, {}) }) : endIcon && /* @__PURE__ */ jsx("span", { className: "rv-input__icon", children: endIcon })
  ] });
  if (!metered) return box;
  return /* @__PURE__ */ jsxs("div", { className: cx("rv-pass", className), style, children: [
    box,
    /* @__PURE__ */ jsx(PasswordMeter, { id: meterId, password: rest.value === void 0 ? typed : String(rest.value), strength, rules })
  ] });
});
const Textarea = /* @__PURE__ */ forwardRef(function Textarea2({ invalid, className, rows = 4, ...rest }, ref) {
  const f = useField({ ...rest, invalid });
  return /* @__PURE__ */ jsx("textarea", { ref, rows, ...rest, id: f.id, required: f.required, disabled: f.disabled, "aria-invalid": f.invalid || void 0, "aria-describedby": f.describedBy, className: cx("rv-textarea", className) });
});
const NumberInput = /* @__PURE__ */ forwardRef(function NumberInput2({ value, defaultValue = 0, onValueChange, min = -Infinity, max = Infinity, step = 1, invalid, className, style, ...rest }, ref) {
  const f = useField({ ...rest, invalid });
  const { labels } = useRelevo();
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const [draft, setDraft] = useState(null);
  const inner = useRef(null);
  const decimals = (String(step).split(".")[1] ?? "").length;
  const commit = (n) => set(clamp(Number(n.toFixed(decimals)), min, max));
  const bump = (dir) => {
    setDraft(null);
    commit(v + dir * step);
  };
  return /* @__PURE__ */ jsxs("span", { className: cx("rv-number", f.invalid && "is-invalid", f.disabled && "is-disabled", className), style, children: [
    /* @__PURE__ */ jsx("button", { type: "button", tabIndex: -1, "aria-label": labels.decrease, disabled: f.disabled || v <= min, onClick: () => bump(-1), children: /* @__PURE__ */ jsx(MinusIcon, {}) }),
    /* @__PURE__ */ jsx(
      "input",
      {
        ref: mergeRefs(ref, inner),
        ...rest,
        id: f.id,
        inputMode: decimals ? "decimal" : "numeric",
        role: "spinbutton",
        "aria-valuenow": v,
        "aria-valuemin": Number.isFinite(min) ? min : void 0,
        "aria-valuemax": Number.isFinite(max) ? max : void 0,
        "aria-invalid": f.invalid || void 0,
        "aria-describedby": f.describedBy,
        required: f.required,
        disabled: f.disabled,
        value: draft ?? String(v),
        onChange: (e) => setDraft(e.target.value),
        onBlur: (e) => {
          if (draft !== null) {
            const n = Number(draft.replace(",", "."));
            if (draft.trim() && Number.isFinite(n)) commit(n);
            setDraft(null);
          }
          rest.onBlur?.(e);
        },
        onKeyDown: (e) => {
          if (e.key === "ArrowUp" || e.key === "ArrowDown") {
            e.preventDefault();
            bump(e.key === "ArrowUp" ? 1 : -1);
          } else if (e.key === "Enter") inner.current?.blur();
          rest.onKeyDown?.(e);
        }
      }
    ),
    /* @__PURE__ */ jsx("button", { type: "button", tabIndex: -1, "aria-label": labels.increase, disabled: f.disabled || v >= max, onClick: () => bump(1), children: /* @__PURE__ */ jsx(PlusIcon, {}) })
  ] });
});
export {
  Input,
  NumberInput,
  Textarea
};
