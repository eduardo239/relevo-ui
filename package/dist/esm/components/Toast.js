"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { cx } from "../utils.js";
import { CloseIcon } from "../icons.js";
import { toneIcon } from "./Feedback.js";
import { useRelevo } from "./Provider.js";
const EXIT = 300;
const ToastContext = /* @__PURE__ */ createContext(null);
function useToast() {
  const api = useContext(ToastContext);
  if (!api) throw new Error("relevo-ui: useToast precisa estar dentro de <RelevoProvider>.");
  return api;
}
function ToastCard({ item, newest, dismiss, remove }) {
  const { labels } = useRelevo();
  const [hold, setHold] = useState(false);
  const { id, tone = "success", duration = 5e3, leaving } = item;
  useEffect(() => {
    if (leaving) {
      const t2 = setTimeout(() => remove(id), EXIT);
      return () => clearTimeout(t2);
    }
    if (!duration || hold) return;
    const t = setTimeout(() => dismiss(id), duration);
    return () => clearTimeout(t);
  }, [id, duration, hold, leaving, dismiss, remove]);
  return /* @__PURE__ */ jsx("div", { className: "rv-toast-slot", "data-state": leaving ? "out" : newest ? "in" : void 0, children: /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs("div", { className: cx("rv-toast", `rv-tone--${tone}`), onPointerEnter: () => setHold(true), onPointerLeave: () => setHold(false), onFocus: () => setHold(true), onBlur: () => setHold(false), children: [
    /* @__PURE__ */ jsx("span", { className: "rv-alert__icon", children: toneIcon[tone] }),
    /* @__PURE__ */ jsxs("div", { className: "rv-alert__body", children: [
      /* @__PURE__ */ jsx("strong", { children: item.title }),
      item.description && /* @__PURE__ */ jsx("div", { children: item.description })
    ] }),
    item.action && /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        className: "rv-toast__act",
        onClick: () => {
          item.action.onClick();
          dismiss(id);
        },
        children: item.action.label
      }
    ),
    /* @__PURE__ */ jsx("button", { type: "button", className: "rv-alert__x", "aria-label": labels.close, onClick: () => dismiss(id), children: /* @__PURE__ */ jsx(CloseIcon, {}) })
  ] }) }) });
}
function ToastProvider({ children }) {
  const { labels } = useRelevo();
  const [items, setItems] = useState([]);
  const next = useRef(1);
  const box = useRef(null);
  const [news, setNews] = useState(null);
  const remove = useCallback((id) => setItems((l) => l.filter((t) => t.id !== id)), []);
  const dismiss = useCallback((id) => setItems((l) => l.map((t) => t.id === id ? { ...t, leaving: true } : t)), []);
  const toast = useCallback((o) => {
    const item = { ...o, id: next.current++ };
    setNews(item);
    setItems((l) => {
      const extra = l.filter((t) => !t.leaving).length - 3;
      let n = 0;
      return [...l.map((t) => !t.leaving && n++ < extra ? { ...t, leaving: true } : t), item];
    });
    return item.id;
  }, []);
  const empty = !items.length;
  useEffect(() => {
    const el = box.current;
    if (!el?.showPopover) return;
    try {
      el.setAttribute("popover", "manual");
      const shown = el.matches(":popover-open");
      if (empty) return void (shown && el.hidePopover());
      if (shown && document.querySelector("dialog:modal")) el.hidePopover();
      if (!el.matches(":popover-open")) el.showPopover();
    } catch {
    }
  }, [news?.id, empty]);
  const say = news && /* @__PURE__ */ jsx("span", { children: [news.title, news.description].filter(Boolean).join(". ") }, news.id);
  const urgent = news?.tone === "danger" || news?.tone === "warning";
  return /* @__PURE__ */ jsxs(ToastContext.Provider, { value: useMemo(() => ({ toast, dismiss }), [toast, dismiss]), children: [
    children,
    /* @__PURE__ */ jsx("span", { role: "status", className: "rv-sr", children: !urgent && say }),
    /* @__PURE__ */ jsx("span", { role: "alert", className: "rv-sr", children: urgent && say }),
    /* @__PURE__ */ jsx("div", { ref: box, role: "region", "aria-label": labels.notifications, className: "rv-toasts", hidden: empty, children: items.map((t) => /* @__PURE__ */ jsx(ToastCard, { item: t, newest: t.id === news?.id, dismiss, remove }, t.id)) })
  ] });
}
export {
  ToastProvider,
  useToast
};
