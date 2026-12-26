"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "../utils.js";
import { useRelevo } from "./Provider.js";
import { buttonClass } from "./buttonClass.js";
const Button = /* @__PURE__ */ forwardRef(function Button2({ variant, size, startIcon, endIcon, loading, fullWidth, disabled, className, children, type = "button", onClick, ...rest }, ref) {
  const { labels } = useRelevo();
  return /* @__PURE__ */ jsxs(
    "button",
    {
      ref,
      ...rest,
      type,
      disabled,
      "aria-busy": loading || void 0,
      "aria-disabled": loading || void 0,
      onClick: loading ? (e) => e.preventDefault() : onClick,
      className: cx(buttonClass({ variant, size, fullWidth }), loading && "is-loading", className),
      children: [
        startIcon && /* @__PURE__ */ jsx("span", { className: "rv-btn__icon", children: startIcon }),
        /* @__PURE__ */ jsx("span", { className: "rv-btn__label", children }),
        endIcon && /* @__PURE__ */ jsx("span", { className: "rv-btn__icon", children: endIcon }),
        loading && /* @__PURE__ */ jsx("span", { className: "rv-btn__spin rv-spinner", role: "status", "aria-label": labels.loading })
      ]
    }
  );
});
const IconButton = /* @__PURE__ */ forwardRef(function IconButton2({ variant, size, round, pressed, className, type = "button", ...rest }, ref) {
  return /* @__PURE__ */ jsx("button", { ref, type, "aria-pressed": pressed, ...rest, className: cx(buttonClass({ variant, size }), "rv-btn--icon", round && "rv-btn--round", className) });
});
function ButtonGroup({ className, ...rest }) {
  return /* @__PURE__ */ jsx("div", { role: "group", ...rest, className: cx("rv-btn-group", className) });
}
export {
  Button,
  ButtonGroup,
  IconButton
};
