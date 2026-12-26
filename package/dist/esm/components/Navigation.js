"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { createContext, useContext, useId, useRef } from "react";
import { cx, useControlled, useThumb } from "../utils.js";
import { CheckIcon, ChevronLeftIcon, ChevronRightIcon } from "../icons.js";
import { useRelevo } from "./Provider.js";
const TabsContext = /* @__PURE__ */ createContext({ id: "", value: "", set: () => {
}, variant: "pill" });
function Tabs({ value, defaultValue = "", onValueChange, variant = "pill", className, ...rest }) {
  const id = useId();
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  return /* @__PURE__ */ jsx(TabsContext.Provider, { value: { id, value: v, set, variant }, children: /* @__PURE__ */ jsx("div", { ...rest, className: cx("rv-tabs", className) }) });
}
function TabList({ className, children, ...rest }) {
  const { value, variant } = useContext(TabsContext);
  const list = useRef(null);
  useThumb(list, '[aria-selected="true"]', value);
  const onKeyDown = (e) => {
    const tabs = Array.from(list.current?.querySelectorAll('[role="tab"]:not(:disabled)') ?? []);
    const i = tabs.indexOf(document.activeElement);
    const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (n === void 0 || i < 0) return;
    e.preventDefault();
    const t = tabs[(n + tabs.length) % tabs.length];
    t?.focus();
    t?.click();
  };
  return /* @__PURE__ */ jsxs("div", { ref: list, role: "tablist", ...rest, onKeyDown, className: cx(variant === "pill" ? "rv-seg" : "rv-tabline", className), children: [
    /* @__PURE__ */ jsx("span", { className: "rv-thumb", "aria-hidden": "true" }),
    children
  ] });
}
function Tab({ value, icon, className, children, ...rest }) {
  const t = useContext(TabsContext);
  const on = t.value === value;
  return /* @__PURE__ */ jsxs("button", { type: "button", ...rest, role: "tab", id: `${t.id}-t-${value}`, "aria-selected": on, "aria-controls": on ? `${t.id}-p-${value}` : void 0, tabIndex: on ? 0 : -1, className: cx("rv-seg__item", className), onClick: () => t.set(value), children: [
    icon,
    /* @__PURE__ */ jsx("span", { children })
  ] });
}
function TabPanel({ value, className, ...rest }) {
  const t = useContext(TabsContext);
  if (t.value !== value) return null;
  return /* @__PURE__ */ jsx("div", { ...rest, role: "tabpanel", id: `${t.id}-p-${value}`, "aria-labelledby": `${t.id}-t-${value}`, tabIndex: 0, className: cx("rv-tabs__panel", className) });
}
function Breadcrumbs({ items, renderLink = (p) => /* @__PURE__ */ jsx("a", { ...p }), className, ...rest }) {
  const { labels } = useRelevo();
  return /* @__PURE__ */ jsx("nav", { "aria-label": labels.breadcrumbs, ...rest, className: cx("rv-crumbs", className), children: /* @__PURE__ */ jsx("ol", { children: items.map((it, i) => /* @__PURE__ */ jsxs("li", { children: [
    i > 0 && /* @__PURE__ */ jsx(ChevronRightIcon, {}),
    i === items.length - 1 || !it.href ? /* @__PURE__ */ jsx("span", { "aria-current": i === items.length - 1 ? "page" : void 0, children: it.label }) : renderLink({ href: it.href, children: it.label })
  ] }, i)) }) });
}
function Pagination({ count, page, defaultPage = 1, onPageChange, siblings = 1, className, ...rest }) {
  const { labels } = useRelevo();
  const [p, set] = useControlled(page, defaultPage, onPageChange);
  const pages = [];
  for (let i = 1; i <= count; i++) {
    const near = Math.abs(i - p) <= siblings || i === 1 || i === count;
    const single = i === 2 && p - siblings === 3 || i === count - 1 && p + siblings === count - 2;
    if (near || single) pages.push(i);
    else if (pages.at(-1) !== "gap") pages.push("gap");
  }
  const key = "rv-btn rv-btn--icon rv-btn--sm";
  return /* @__PURE__ */ jsxs("nav", { "aria-label": labels.pagination, ...rest, className: cx("rv-pages", className), children: [
    /* @__PURE__ */ jsx("button", { type: "button", className: `${key} rv-btn--secondary`, "aria-label": labels.previous, disabled: p <= 1, onClick: () => set(p - 1), children: /* @__PURE__ */ jsx(ChevronLeftIcon, {}) }),
    pages.map(
      (n, i) => n === "gap" ? /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "\u2026" }, `g${i}`) : /* @__PURE__ */ jsx("button", { type: "button", className: cx(key, n === p ? "rv-btn--primary" : "rv-btn--ghost"), "aria-label": `${labels.page} ${n}`, "aria-current": n === p ? "page" : void 0, onClick: () => set(n), children: n }, n)
    ),
    /* @__PURE__ */ jsx("button", { type: "button", className: `${key} rv-btn--secondary`, "aria-label": labels.next, disabled: p >= count, onClick: () => set(p + 1), children: /* @__PURE__ */ jsx(ChevronRightIcon, {}) })
  ] });
}
function Stepper({ steps, active, className, ...rest }) {
  const was = useRef(active);
  const move = useRef(void 0);
  if (active !== was.current) {
    move.current = active > was.current ? "next" : "prev";
    was.current = active;
  }
  return /* @__PURE__ */ jsx("ol", { ...rest, "data-step": move.current, className: cx("rv-steps", className), children: steps.map((s, i) => /* @__PURE__ */ jsxs("li", { className: i < active ? "is-done" : i === active ? "is-now" : void 0, "aria-current": i === active ? "step" : void 0, children: [
    /* @__PURE__ */ jsx("i", { children: i < active ? /* @__PURE__ */ jsx(CheckIcon, { strokeWidth: 3 }) : i + 1 }),
    /* @__PURE__ */ jsxs("span", { children: [
      s.label,
      s.description && /* @__PURE__ */ jsx("small", { children: s.description })
    ] })
  ] }, i)) });
}
function Dock({ items, value, defaultValue, onValueChange, showLabels, className, ...rest }) {
  const [v, set] = useControlled(value, defaultValue ?? items[0]?.value ?? "", onValueChange);
  const list = useRef(null);
  useThumb(list, '[aria-current="page"]', v);
  return /* @__PURE__ */ jsxs("nav", { ref: list, ...rest, className: cx("rv-dock", className), children: [
    /* @__PURE__ */ jsx("span", { className: "rv-thumb", "aria-hidden": "true" }),
    items.map((it) => /* @__PURE__ */ jsxs("button", { type: "button", "aria-current": it.value === v ? "page" : void 0, onClick: () => set(it.value), children: [
      /* @__PURE__ */ jsxs("span", { className: "rv-dock__icon", children: [
        it.icon,
        it.badge !== void 0 && /* @__PURE__ */ jsx("span", { className: "rv-dock__badge", children: it.badge })
      ] }),
      showLabels ? /* @__PURE__ */ jsx("small", { children: it.label }) : /* @__PURE__ */ jsx("span", { className: "rv-sr", children: it.label })
    ] }, it.value))
  ] });
}
export {
  Breadcrumbs,
  Dock,
  Pagination,
  Stepper,
  Tab,
  TabList,
  TabPanel,
  Tabs
};
