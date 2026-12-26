"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { createContext, forwardRef, useContext, useEffect, useId, useRef, useState } from "react";
import { cx, useFloating, useThumb } from "../utils.js";
import { ChevronDownIcon } from "../icons.js";
import { Tooltip } from "./Menu.js";
const NavContext = /* @__PURE__ */ createContext({ horizontal: false, collapsed: false, panel: false });
const Nav = /* @__PURE__ */ forwardRef(function Nav2({ current, orientation = "vertical", collapsed = false, renderLink, className, children, ...rest }, ref) {
  const horizontal = orientation === "horizontal";
  const list = useRef(null);
  useThumb(list, ':scope > li:has([aria-current="page"]) > *', `${orientation}${current}`);
  return /* @__PURE__ */ jsx(NavContext.Provider, { value: { current, horizontal, collapsed: collapsed && !horizontal, panel: false, renderLink }, children: /* @__PURE__ */ jsx("nav", { ref, ...rest, className: cx("rv-nav", `rv-nav--${orientation}`, collapsed && !horizontal && "is-collapsed", className), children: /* @__PURE__ */ jsxs("ul", { ref: list, className: "rv-nav__list", children: [
    horizontal && /* @__PURE__ */ jsx("li", { className: "rv-thumb", "aria-hidden": "true" }),
    children
  ] }) }) });
});
function NavSection({ title, className, children, ...rest }) {
  const id = useId();
  return /* @__PURE__ */ jsxs("li", { ...rest, title: void 0, className: cx("rv-nav__section", className), children: [
    /* @__PURE__ */ jsx("span", { id, className: "rv-nav__title", children: title }),
    /* @__PURE__ */ jsx("ul", { "aria-labelledby": id, className: "rv-nav__list", children })
  ] });
}
function NavLink({ icon, badge, active, className, children, ...rest }) {
  const nav = useContext(NavContext);
  const on = active ?? (nav.current !== void 0 && rest.href === nav.current);
  const slim = nav.collapsed && !nav.panel;
  const props = {
    ...rest,
    "aria-current": on ? "page" : void 0,
    className: cx("rv-nav__link", className),
    children: /* @__PURE__ */ jsxs(Fragment, { children: [
      icon && /* @__PURE__ */ jsx("span", { className: "rv-nav__icon", "aria-hidden": "true", children: icon }),
      /* @__PURE__ */ jsx("span", { className: slim ? "rv-sr" : "rv-nav__text", children }),
      badge !== void 0 && /* @__PURE__ */ jsx("span", { className: "rv-nav__badge", children: badge })
    ] })
  };
  const link = nav.renderLink ? nav.renderLink(props) : /* @__PURE__ */ jsx("a", { ...props });
  return /* @__PURE__ */ jsx("li", { children: slim ? /* @__PURE__ */ jsx(Tooltip, { placement: "right", content: children, children: link }) : link });
}
function NavGroup({ label, icon, defaultOpen = false, children }) {
  const nav = useContext(NavContext);
  const flies = (nav.horizontal || nav.collapsed) && !nav.panel;
  const [open, setOpen] = useState(defaultOpen && !flies);
  const item = useRef(null);
  const id = useId();
  const floating = useFloating(item, flies && open, { placement: nav.collapsed ? "right" : "bottom", onDismiss: () => setOpen(false) });
  useEffect(() => setOpen(!flies && (defaultOpen || !!item.current?.querySelector('[aria-current="page"]'))), [flies, nav.current, defaultOpen]);
  const slim = nav.collapsed && !nav.panel;
  const button = /* @__PURE__ */ jsxs("button", { type: "button", className: "rv-nav__link", "aria-expanded": open, "aria-controls": id, onClick: () => setOpen(!open), children: [
    icon && /* @__PURE__ */ jsx("span", { className: "rv-nav__icon", "aria-hidden": "true", children: icon }),
    /* @__PURE__ */ jsx("span", { className: slim ? "rv-sr" : "rv-nav__text", children: label }),
    !slim && /* @__PURE__ */ jsx(ChevronDownIcon, { className: "rv-nav__chev" })
  ] });
  const body = /* @__PURE__ */ jsx("ul", { className: "rv-nav__list", children });
  return /* @__PURE__ */ jsxs(
    "li",
    {
      ref: item,
      className: "rv-nav__group",
      onKeyDown: (e) => {
        if (e.key !== "Escape" || !flies || !open) return;
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
        item.current?.querySelector("button")?.focus();
      },
      onBlur: (e) => flies && !e.currentTarget.contains(e.relatedTarget) && e.relatedTarget && setOpen(false),
      children: [
        button,
        flies ? /* @__PURE__ */ jsx(NavContext.Provider, { value: { ...nav, panel: true }, children: /* @__PURE__ */ jsx("div", { ref: floating, id, className: "rv-pop rv-nav__panel", hidden: !open, onClick: (e) => e.target.closest("a") && setOpen(false), children: body }) }) : /* @__PURE__ */ jsx("div", { id, className: "rv-nav__fold", "data-open": open || void 0, inert: !open, children: /* @__PURE__ */ jsx("div", { children: body }) })
      ]
    }
  );
}
export {
  Nav,
  NavGroup,
  NavLink,
  NavSection
};
