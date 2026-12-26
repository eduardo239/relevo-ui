"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "../utils.js";
import { ExternalIcon } from "../icons.js";
import { useRelevo } from "./Provider.js";
const Link = /* @__PURE__ */ forwardRef(function Link2({ variant = "inline", external, startIcon, endIcon, renderLink, className, children, ...rest }, ref) {
  const { labels } = useRelevo();
  const props = {
    ...external ? { target: "_blank", rel: "noopener noreferrer" } : null,
    ...rest,
    className: cx("rv-link", `rv-link--${variant}`, className),
    children: /* @__PURE__ */ jsxs(Fragment, { children: [
      startIcon && /* @__PURE__ */ jsx("span", { "aria-hidden": "true", className: "rv-link__icon", children: startIcon }),
      /* @__PURE__ */ jsx("span", { className: "rv-link__text", children }),
      endIcon && /* @__PURE__ */ jsx("span", { "aria-hidden": "true", className: "rv-link__icon rv-link__icon--end", children: endIcon }),
      external && /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(ExternalIcon, { className: "rv-link__ext" }),
        /* @__PURE__ */ jsxs("span", { className: "rv-sr", children: [
          " (",
          labels.newTab,
          ")"
        ] })
      ] })
    ] })
  };
  return renderLink ? /* @__PURE__ */ jsx(Fragment, { children: renderLink(props) }) : /* @__PURE__ */ jsx("a", { ref, ...props });
});
export {
  Link
};
