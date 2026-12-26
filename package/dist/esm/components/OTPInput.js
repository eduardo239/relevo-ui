"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { forwardRef, Fragment, useRef, useState } from "react";
import { clamp, cx, mergeRefs, useControlled, useIsoLayoutEffect } from "../utils.js";
import { useField } from "./Field.js";
const OTPInput = /* @__PURE__ */ forwardRef(function OTPInput2({ length = 4, value, defaultValue = "", onValueChange, onComplete, type = "numeric", mask, groups, size = "md", invalid, className, style, onFocus, onBlur, onKeyDown, autoComplete, ...rest }, ref) {
  const f = useField({ ...rest, invalid });
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const [at, setAt] = useState(null);
  const input = useRef(null);
  const cells = useRef(null);
  const numeric = type === "numeric";
  const clean = (s) => (numeric ? s.replace(/\D/g, "") : s.replace(/[^a-z0-9]/gi, "").toUpperCase()).slice(0, length);
  const go = (i, len = v.length) => {
    const to = clamp(i, 0, len);
    input.current?.setSelectionRange(to, Math.min(to + 1, len));
    setAt(Math.min(to, length - 1));
  };
  const change = (next, to) => {
    pending.current = to;
    if (next === v) return go(to);
    set(next);
    if (next.length === length) onComplete?.(next);
  };
  const pending = useRef(null);
  useIsoLayoutEffect(() => {
    if (pending.current !== null && document.activeElement === input.current) go(pending.current);
    pending.current = null;
  }, [v]);
  const keys = (e) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    const el = e.currentTarget;
    const s = el.selectionStart ?? 0;
    const one = (el.selectionEnd ?? 0) - s === 1;
    const move = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: length }[e.key];
    if (move !== void 0) {
      e.preventDefault();
      go(move);
    } else if ((e.key === "Backspace" || e.key === "Delete") && one) {
      e.preventDefault();
      change(v.slice(0, s) + v.slice(s + 1), e.key === "Delete" || s === v.length - 1 ? s : s - 1);
    } else if (e.key.length === 1 && !clean(e.key)) e.preventDefault();
  };
  const pick = (e) => {
    const all = Array.from(cells.current?.querySelectorAll(".rv-otp__cell") ?? []);
    const i = all.findIndex((c) => e.clientX <= c.getBoundingClientRect().right + 4);
    go(i < 0 ? length : i);
  };
  const breaks = /* @__PURE__ */ new Set();
  groups?.reduce((sum, n) => (breaks.add(sum + n), sum + n), 0);
  return /* @__PURE__ */ jsxs("div", { className: cx("rv-otp", `rv-otp--${size}`, f.invalid && "is-invalid", f.disabled && "is-disabled", className), style, children: [
    /* @__PURE__ */ jsx("div", { ref: cells, className: "rv-otp__cells", "aria-hidden": "true", children: Array.from({ length }, (_, i) => /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("span", { className: cx("rv-otp__cell", v[i] && "is-full", at === i && "is-now"), children: v[i] ? /* @__PURE__ */ jsx("b", { children: mask ? /* @__PURE__ */ jsx("i", {}) : v[i] }) : at === i && /* @__PURE__ */ jsx("em", {}) }),
      breaks.has(i + 1) && i + 1 < length && /* @__PURE__ */ jsx("span", { className: "rv-otp__gap" })
    ] }, i)) }),
    /* @__PURE__ */ jsx(
      "input",
      {
        ref: mergeRefs(ref, input),
        ...rest,
        id: f.id,
        type: mask ? "password" : "text",
        inputMode: numeric ? "numeric" : "text",
        autoComplete: autoComplete ?? (mask ? "off" : "one-time-code"),
        autoCapitalize: numeric ? void 0 : "characters",
        spellCheck: false,
        pattern: numeric ? `[0-9]{${length}}` : `[A-Za-z0-9]{${length}}`,
        value: v,
        required: f.required,
        disabled: f.disabled,
        "aria-invalid": f.invalid || void 0,
        "aria-describedby": f.describedBy,
        onChange: (e) => {
          const next = clean(e.target.value);
          change(next, Math.min(e.target.selectionStart ?? next.length, next.length));
        },
        onKeyDown: keys,
        onClick: pick,
        onFocus: (e) => {
          onFocus?.(e);
          go(v.length);
        },
        onBlur: (e) => {
          onBlur?.(e);
          setAt(null);
        }
      }
    )
  ] });
});
export {
  OTPInput
};
