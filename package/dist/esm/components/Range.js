"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { forwardRef, useRef } from "react";
import { clamp, cx, useControlled } from "../utils.js";
import { useField } from "./Field.js";
const Slider = /* @__PURE__ */ forwardRef(function Slider2({ value, defaultValue = 0, onValueChange, min = 0, max = 100, step = 1, showValue, format = String, className, style, ...rest }, ref) {
  const f = useField(rest);
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const p = max > min ? (clamp(v, min, max) - min) / (max - min) : 0;
  return /* @__PURE__ */ jsxs("span", { className: cx("rv-slider", f.disabled && "is-disabled", className), style: { "--p": p, ...style }, children: [
    /* @__PURE__ */ jsx("input", { ref, ...rest, id: f.id, type: "range", min, max, step, value: v, disabled: f.disabled, "aria-describedby": f.describedBy, "aria-valuetext": format(v), onChange: (e) => set(Number(e.target.value)) }),
    showValue && /* @__PURE__ */ jsx("output", { htmlFor: f.id, children: format(v) })
  ] });
});
const SWEEP = 270;
const TICKS = 41;
const Knob = /* @__PURE__ */ forwardRef(function Knob2({ value, defaultValue = 0, onValueChange, min = 0, max = 100, step = 1, size = 160, format = String, children, disabled, name, className, style, ...rest }, ref) {
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  const span = max - min || 1;
  const p = clamp((v - min) / span, 0, 1);
  const drag = useRef(null);
  const decimals = (String(step).split(".")[1] ?? "").length;
  const commit = (n) => {
    const s = Number(clamp(min + Math.round((n - min) / step) * step, min, max).toFixed(decimals));
    if (s !== v) set(s);
  };
  const angleOf = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI;
  };
  const onKeyDown = (e) => {
    const big = Math.max(step, span / 10);
    const next = { ArrowUp: v + step, ArrowRight: v + step, ArrowDown: v - step, ArrowLeft: v - step, PageUp: v + big, PageDown: v - big, Home: min, End: max }[e.key];
    if (next === void 0 || disabled) return;
    e.preventDefault();
    commit(next);
  };
  return /* @__PURE__ */ jsxs("div", { className: cx("rv-knob", disabled && "is-disabled", className), style: { "--size": `${size}px`, "--a": `${-SWEEP / 2 + p * SWEEP}deg`, ...style }, children: [
    /* @__PURE__ */ jsx("svg", { viewBox: "0 0 100 100", "aria-hidden": "true", children: Array.from({ length: TICKS }, (_, i) => {
      const t = i / (TICKS - 1);
      const a = (-SWEEP / 2 + t * SWEEP - 90) * Math.PI / 180;
      return /* @__PURE__ */ jsx("circle", { className: t <= p + 1e-6 && p > 0 ? "on" : void 0, cx: (50 + 47.5 * Math.cos(a)).toFixed(2), cy: (50 + 47.5 * Math.sin(a)).toFixed(2), r: i % 10 === 0 ? 1.25 : 0.8 }, i);
    }) }),
    /* @__PURE__ */ jsxs(
      "div",
      {
        ref,
        ...rest,
        role: "slider",
        tabIndex: disabled ? -1 : 0,
        "aria-valuemin": min,
        "aria-valuemax": max,
        "aria-valuenow": v,
        "aria-valuetext": format(v),
        "aria-disabled": disabled || void 0,
        className: "rv-knob__dial",
        onKeyDown,
        onPointerDown: (e) => {
          if (disabled) return;
          e.currentTarget.setPointerCapture?.(e.pointerId);
          drag.current = { last: angleOf(e), raw: v };
        },
        onPointerMove: (e) => {
          const d = drag.current;
          if (!d) return;
          const a = angleOf(e);
          const delta = (a - d.last + 540) % 360 - 180;
          d.last = a;
          d.raw = clamp(d.raw + delta / SWEEP * span, min, max);
          commit(d.raw);
        },
        onPointerUp: () => drag.current = null,
        onPointerCancel: () => drag.current = null,
        children: [
          /* @__PURE__ */ jsx("i", { className: "rv-knob__mark", "aria-hidden": "true" }),
          /* @__PURE__ */ jsx("span", { className: "rv-knob__value", "aria-hidden": "true", children: children ?? format(v) })
        ]
      }
    ),
    name && /* @__PURE__ */ jsx("input", { type: "hidden", name, value: v })
  ] });
});
export {
  Knob,
  Slider
};
