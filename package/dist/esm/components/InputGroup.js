import { jsx } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "../cx.js";
const InputGroup = /* @__PURE__ */ forwardRef(function InputGroup2({ className, ...rest }, ref) {
  return /* @__PURE__ */ jsx("div", { ref, role: "group", ...rest, className: cx("rv-igroup", className) });
});
function InputAddon({ className, ...rest }) {
  return /* @__PURE__ */ jsx("span", { ...rest, className: cx("rv-igroup__addon", className) });
}
export {
  InputAddon,
  InputGroup
};
