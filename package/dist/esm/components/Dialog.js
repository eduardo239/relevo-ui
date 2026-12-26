"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef } from "react";
import { cx } from "../utils.js";
import { CloseIcon } from "../icons.js";
import { useRelevo } from "./Provider.js";
function Modal({ open, onClose, persistent, ...props }) {
  const kept = useRef(props);
  if (open) kept.current = props;
  const { title, description, footer, className, children, ...rest } = kept.current;
  const ref = useRef(null);
  const id = useId();
  const { labels } = useRelevo();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal ? d.showModal() : d.setAttribute("open", "");
    else if (!open && d.open) d.close ? d.close() : d.removeAttribute("open");
  }, [open]);
  return /* @__PURE__ */ jsx(
    "dialog",
    {
      ref,
      "aria-labelledby": id,
      "aria-describedby": description ? `${id}-d` : void 0,
      ...rest,
      className: cx("rv-dialog", className),
      onCancel: (e) => {
        if (e.target !== ref.current) return;
        e.preventDefault();
        if (!persistent) onClose();
      },
      onClose: (e) => e.target === ref.current && open && onClose(),
      onPointerDown: (e) => e.target === ref.current && !persistent && onClose(),
      children: /* @__PURE__ */ jsxs("div", { className: "rv-dialog__box", children: [
        /* @__PURE__ */ jsxs("header", { children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h2", { id, children: title }),
            description && /* @__PURE__ */ jsx("p", { id: `${id}-d`, children: description })
          ] }),
          !persistent && /* @__PURE__ */ jsx("button", { type: "button", className: "rv-btn rv-btn--ghost rv-btn--sm rv-btn--icon", "aria-label": labels.close, onClick: onClose, children: /* @__PURE__ */ jsx(CloseIcon, {}) })
        ] }),
        children && /* @__PURE__ */ jsx("div", { className: "rv-dialog__body", children }),
        footer && /* @__PURE__ */ jsx("footer", { children: footer })
      ] })
    }
  );
}
function Dialog({ size = "md", className, ...rest }) {
  return /* @__PURE__ */ jsx(Modal, { ...rest, className: cx(`rv-dialog--${size}`, className) });
}
function Drawer({ side = "right", className, ...rest }) {
  return /* @__PURE__ */ jsx(Modal, { ...rest, className: cx("rv-drawer", `rv-drawer--${side}`, className) });
}
export {
  Dialog,
  Drawer
};
