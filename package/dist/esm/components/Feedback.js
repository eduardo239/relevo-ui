"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { clamp, cx } from "../utils.js";
import { CloseIcon, DangerIcon, InfoIcon, SuccessIcon, WarningIcon } from "../icons.js";
import { useRelevo } from "./Provider.js";
const toneIcon = { success: /* @__PURE__ */ jsx(SuccessIcon, {}), warning: /* @__PURE__ */ jsx(WarningIcon, {}), danger: /* @__PURE__ */ jsx(DangerIcon, {}), info: /* @__PURE__ */ jsx(InfoIcon, {}) };
function Alert({ tone = "info", title, icon, action, onClose, className, children, ...rest }) {
  const { labels } = useRelevo();
  return /* @__PURE__ */ jsxs("div", { role: tone === "danger" || tone === "warning" ? "alert" : "status", ...rest, className: cx("rv-alert", `rv-tone--${tone}`, className), children: [
    /* @__PURE__ */ jsx("span", { className: "rv-alert__icon", children: icon ?? toneIcon[tone] }),
    /* @__PURE__ */ jsxs("div", { className: "rv-alert__body", children: [
      title && /* @__PURE__ */ jsx("strong", { children: title }),
      children && /* @__PURE__ */ jsx("div", { children })
    ] }),
    action,
    onClose && /* @__PURE__ */ jsx("button", { type: "button", className: "rv-alert__x", "aria-label": labels.close, onClick: onClose, children: /* @__PURE__ */ jsx(CloseIcon, {}) })
  ] });
}
function Progress({ value, max = 100, showValue, className, style, ...rest }) {
  const p = value === void 0 ? void 0 : clamp(value / max, 0, 1);
  return /* @__PURE__ */ jsxs("div", { className: cx("rv-progress", p === void 0 && "is-loop", className), style: { "--p": p ?? 0.35, ...style }, children: [
    /* @__PURE__ */ jsx("div", { role: "progressbar", "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": value, ...rest, className: "rv-progress__track", children: /* @__PURE__ */ jsx("i", {}) }),
    showValue && p !== void 0 && /* @__PURE__ */ jsxs("span", { "aria-hidden": "true", children: [
      Math.round(p * 100),
      "%"
    ] })
  ] });
}
function ProgressRing({ value, max = 100, size = 120, className, style, children, ...rest }) {
  const p = clamp(value / max, 0, 1);
  const c = 2 * Math.PI * 42;
  return /* @__PURE__ */ jsxs("div", { role: "progressbar", "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": value, ...rest, className: cx("rv-ring", className), style: { "--size": `${size}px`, ...style }, children: [
    /* @__PURE__ */ jsx("svg", { viewBox: "0 0 100 100", "aria-hidden": "true", children: p > 0 && /* @__PURE__ */ jsx("circle", { cx: "50", cy: "50", r: "42", strokeDasharray: `${c * p} ${c}` }) }),
    /* @__PURE__ */ jsx("span", { children: children ?? `${Math.round(p * 100)}%` })
  ] });
}
function Spinner({ size = 24, className, style, ...rest }) {
  const { labels } = useRelevo();
  return /* @__PURE__ */ jsx("span", { role: "status", "aria-label": labels.loading, ...rest, className: cx("rv-spinner", className), style: { fontSize: size, ...style } });
}
function Skeleton({ width = "100%", height = 16, circle, className, style, ...rest }) {
  return /* @__PURE__ */ jsx("span", { "aria-hidden": "true", ...rest, className: cx("rv-skeleton", className), style: { width, height: circle ? width : height, borderRadius: circle ? "50%" : void 0, ...style } });
}
export {
  Alert,
  Progress,
  ProgressRing,
  Skeleton,
  Spinner,
  toneIcon
};
