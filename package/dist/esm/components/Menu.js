"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { cloneElement, createContext, useContext, useEffect, useId, useRef, useState } from "react";
import { cx, useFloating } from "../utils.js";
const MenuContext = /* @__PURE__ */ createContext(() => {
});
function Menu({ trigger, children, placement = "bottom", align = "start" }) {
  const [open, setOpen] = useState(false);
  const anchor = useRef(null);
  const id = useId();
  const floating = useFloating(anchor, open, { placement, align, onDismiss: () => setOpen(false) });
  const items = () => Array.from(floating.current?.querySelectorAll('[role="menuitem"]:not(:disabled)') ?? []);
  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) anchor.current?.querySelector("button,a,[tabindex]")?.focus();
  };
  useEffect(() => {
    if (open) items()[0]?.focus();
  }, [open]);
  const onKeyDown = (e) => {
    const all = items();
    const i = all.indexOf(document.activeElement);
    const go = (n) => {
      e.preventDefault();
      all[(n + all.length) % all.length]?.focus();
    };
    if (e.key === "ArrowDown") go(i + 1);
    else if (e.key === "ArrowUp") go(i - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(all.length - 1);
    else if (e.key === "Tab") close();
    else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close();
    } else if (e.key.length === 1) {
      const next = [...all.slice(i + 1), ...all.slice(0, i + 1)].find((el) => el.textContent?.trim().toLowerCase().startsWith(e.key.toLowerCase()));
      next?.focus();
    }
  };
  return /* @__PURE__ */ jsxs("span", { ref: anchor, className: "rv-anchor", children: [
    cloneElement(trigger, {
      "aria-haspopup": "menu",
      "aria-expanded": open,
      "aria-controls": id,
      onClick: (e) => {
        trigger.props.onClick?.(e);
        setOpen((o) => !o);
      }
    }),
    /* @__PURE__ */ jsx("div", { ref: floating, className: "rv-pop", hidden: !open, children: /* @__PURE__ */ jsx("div", { id, role: "menu", className: "rv-list", onKeyDown, children: /* @__PURE__ */ jsx(MenuContext.Provider, { value: close, children }) }) })
  ] });
}
function MenuItem({ onSelect, icon, shortcut, danger, className, children, ...rest }) {
  const close = useContext(MenuContext);
  return /* @__PURE__ */ jsxs(
    "button",
    {
      type: "button",
      role: "menuitem",
      tabIndex: -1,
      ...rest,
      className: cx("rv-item", danger && "rv-item--danger", className),
      onClick: (e) => {
        rest.onClick?.(e);
        close();
        onSelect?.();
      },
      children: [
        icon,
        /* @__PURE__ */ jsx("span", { className: "rv-item__text", children }),
        shortcut && /* @__PURE__ */ jsx("kbd", { children: shortcut })
      ]
    }
  );
}
const MenuSeparator = () => /* @__PURE__ */ jsx("div", { role: "separator", className: "rv-divider rv-divider--horizontal rv-divider--menu" });
function Tooltip({ content, title, shortcut, children, placement = "top", delay = 250 }) {
  const [open, setOpen] = useState(false);
  const anchor = useRef(null);
  const id = useId();
  const timer = useRef(void 0);
  const floating = useFloating(anchor, open, { placement, align: "center" });
  const show = (wait) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), wait);
  };
  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  return /* @__PURE__ */ jsxs(
    "span",
    {
      ref: anchor,
      className: "rv-anchor",
      onPointerEnter: (e) => e.pointerType !== "touch" && show(delay),
      onPointerLeave: hide,
      onFocus: () => show(0),
      onBlur: hide,
      onKeyDown: (e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          hide();
        }
      },
      children: [
        cloneElement(children, { "aria-describedby": open ? id : void 0 }),
        /* @__PURE__ */ jsxs("div", { ref: floating, id, role: "tooltip", className: "rv-tip", hidden: !open, children: [
          title && /* @__PURE__ */ jsx("strong", { children: title }),
          /* @__PURE__ */ jsx("span", { children: content }),
          shortcut && /* @__PURE__ */ jsx("kbd", { children: shortcut })
        ] })
      ]
    }
  );
}
export {
  Menu,
  MenuItem,
  MenuSeparator,
  Tooltip
};
