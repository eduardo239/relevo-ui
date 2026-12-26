"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Children, forwardRef, useId, useState } from "react";
import { cx } from "../utils.js";
import { CheckIcon, CloseIcon, MinusIcon, TrendDownIcon, TrendUpIcon } from "../icons.js";
import { useRelevo } from "./Provider.js";
const Card = /* @__PURE__ */ forwardRef(function Card2({ level = 2, stacked, interactive, className, ...rest }, ref) {
  return /* @__PURE__ */ jsx("div", { ref, ...rest, "data-level": level, className: cx("rv-surface rv-surface--raised rv-r-card rv-card", stacked && "rv-card--stacked", interactive && "rv-card--hover", className) });
});
function CardHeader({ title, description, icon, action, level = 3, className, ...rest }) {
  const H = `h${level}`;
  return /* @__PURE__ */ jsxs("div", { ...rest, className: cx("rv-card__head", className), children: [
    icon && /* @__PURE__ */ jsx("span", { className: "rv-card__icon", children: icon }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx(H, { children: title }),
      description && /* @__PURE__ */ jsx("p", { children: description })
    ] }),
    action && /* @__PURE__ */ jsx("div", { className: "rv-card__action", children: action })
  ] });
}
function CardFooter({ className, ...rest }) {
  return /* @__PURE__ */ jsx("div", { ...rest, className: cx("rv-card__foot", className) });
}
const MediaCard = /* @__PURE__ */ forwardRef(function MediaCard2({ media, title, meta, description, badge, footer, orientation = "vertical", href, renderLink = (p) => /* @__PURE__ */ jsx("a", { ...p }), level = 2, headingLevel = 3, className, children, ...rest }, ref) {
  const H = `h${headingLevel}`;
  return /* @__PURE__ */ jsxs("article", { ref, ...rest, "data-level": level, className: cx("rv-surface rv-surface--raised rv-r-card rv-card rv-mcard", `rv-mcard--${orientation}`, href && "rv-card--hover", className), children: [
    /* @__PURE__ */ jsx("div", { className: "rv-mcard__media", children: media }),
    badge && /* @__PURE__ */ jsx("div", { className: "rv-mcard__badge", children: badge }),
    /* @__PURE__ */ jsxs("div", { className: "rv-mcard__body", children: [
      meta && /* @__PURE__ */ jsx("p", { className: "rv-mcard__meta", children: meta }),
      /* @__PURE__ */ jsx(H, { children: href ? renderLink({ href, children: title }) : title }),
      description && /* @__PURE__ */ jsx("p", { children: description }),
      children,
      footer && /* @__PURE__ */ jsx("div", { className: "rv-mcard__foot", children: footer })
    ] })
  ] });
});
const StatCard = /* @__PURE__ */ forwardRef(function StatCard2({ label, value, icon, change, trend = "flat", invert, hint, data, format = String, level = 2, className, children, ...rest }, ref) {
  const id = useId();
  const tone = trend === "flat" ? "neutral" : trend === "up" !== !!invert ? "success" : "danger";
  return /* @__PURE__ */ jsxs("div", { ref, role: "group", "aria-labelledby": id, ...rest, "data-level": level, className: cx("rv-surface rv-surface--raised rv-r-card rv-card rv-stat", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "rv-stat__top", children: [
      /* @__PURE__ */ jsx("span", { id, children: label }),
      icon && /* @__PURE__ */ jsx("span", { className: "rv-card__icon", children: icon })
    ] }),
    /* @__PURE__ */ jsx("strong", { className: "rv-stat__value", children: value }),
    (change || hint) && /* @__PURE__ */ jsxs("div", { className: "rv-stat__delta", children: [
      change && /* @__PURE__ */ jsxs(Badge, { tone, children: [
        trend === "up" ? /* @__PURE__ */ jsx(TrendUpIcon, {}) : trend === "down" ? /* @__PURE__ */ jsx(TrendDownIcon, {}) : /* @__PURE__ */ jsx(MinusIcon, {}),
        change
      ] }),
      hint && /* @__PURE__ */ jsx("span", { children: hint })
    ] }),
    data && data.length > 1 && /* @__PURE__ */ jsx(Spark, { data, format }),
    children
  ] });
});
function Spark({ data, format }) {
  const [at, setAt] = useState(null);
  const grad = useId();
  const values = data.map((d) => d.value);
  const min = Math.min(...values);
  const span = Math.max(...values) - min || 1;
  const last = data.length - 1;
  const x = (i) => i / last * 100;
  const y = (v) => 88 - (v - min) / span * 76;
  const line = data.map((d, i) => `${x(i).toFixed(2)},${y(d.value).toFixed(2)}`).join(" L");
  const on = at ?? last;
  const point = data[on];
  return /* @__PURE__ */ jsxs("div", { className: "rv-spark", children: [
    /* @__PURE__ */ jsx("div", { className: "rv-spark__well", "aria-hidden": "true", children: /* @__PURE__ */ jsxs(
      "div",
      {
        className: "rv-spark__plot",
        onPointerMove: (e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setAt(Math.min(last, Math.max(0, Math.round((e.clientX - r.left) / r.width * last))));
        },
        onPointerLeave: () => setAt(null),
        children: [
          /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 100 100", preserveAspectRatio: "none", children: [
            /* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("linearGradient", { id: grad, x2: "0", y2: "1", children: [
              /* @__PURE__ */ jsx("stop", { className: "rv-spark__fill" }),
              /* @__PURE__ */ jsx("stop", { className: "rv-spark__fade", offset: "1" })
            ] }) }),
            /* @__PURE__ */ jsx("path", { d: `M${line} L100,100 L0,100Z`, fill: `url(#${grad})` }),
            /* @__PURE__ */ jsx("path", { className: "rv-spark__line", d: `M${line}` })
          ] }),
          at !== null && /* @__PURE__ */ jsx("i", { className: "rv-spark__cross", style: { left: `${x(on)}%` } }),
          /* @__PURE__ */ jsx("i", { className: "rv-spark__dot", style: { left: `${x(on)}%`, top: `${y(point.value)}%` } })
        ]
      }
    ) }),
    /* @__PURE__ */ jsx("div", { className: "rv-spark__cap", "aria-hidden": "true", children: at === null ? /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("span", { children: data[0].label }),
      /* @__PURE__ */ jsx("span", { children: data[last].label })
    ] }) : /* @__PURE__ */ jsxs("span", { children: [
      point.label,
      ": ",
      /* @__PURE__ */ jsx("b", { children: format(point.value) })
    ] }) }),
    /* @__PURE__ */ jsx("span", { className: "rv-sr", children: data.map((d) => `${d.label}: ${format(d.value)}`).join("; ") })
  ] });
}
function Badge({ tone = "neutral", dot, className, children, ...rest }) {
  return /* @__PURE__ */ jsxs("span", { ...rest, className: cx("rv-badge", `rv-tone--${tone}`, className), children: [
    dot && /* @__PURE__ */ jsx("i", { "aria-hidden": "true" }),
    children
  ] });
}
function Chip({ selected, icon, onRemove, className, style, children, disabled, ...rest }) {
  const { labels } = useRelevo();
  const cls = cx("rv-chip", selected && "is-on", className);
  if (onRemove) {
    return /* @__PURE__ */ jsxs("span", { className: cx(cls, disabled && "is-disabled"), style, children: [
      icon,
      /* @__PURE__ */ jsx("span", { children }),
      /* @__PURE__ */ jsx("button", { type: "button", disabled, className: "rv-chip__x", "aria-label": `${labels.remove} ${typeof children === "string" ? children : ""}`.trim(), onClick: onRemove, children: /* @__PURE__ */ jsx(CloseIcon, {}) })
    ] });
  }
  return /* @__PURE__ */ jsxs("button", { type: "button", ...rest, style, disabled, "aria-pressed": selected, className: cls, children: [
    selected ? /* @__PURE__ */ jsx(CheckIcon, {}) : icon,
    /* @__PURE__ */ jsx("span", { children })
  ] });
}
function Avatar({ name, src, size = 44, status, className, style, ...rest }) {
  const [broken, setBroken] = useState(false);
  const words = name.trim().split(/\s+/);
  const initials = ((words[0]?.[0] ?? "") + (words.length > 1 ? words.at(-1)[0] : "")).toUpperCase();
  return /* @__PURE__ */ jsxs("span", { role: "img", "aria-label": name, ...rest, className: cx("rv-avatar", className), style: { "--size": `${size}px`, ...style }, children: [
    src && !broken ? /* @__PURE__ */ jsx("img", { src, alt: "", onError: () => setBroken(true) }) : /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: initials }),
    status && /* @__PURE__ */ jsx("i", { className: `rv-avatar__dot rv-avatar__dot--${status}`, "aria-hidden": "true" })
  ] });
}
function AvatarGroup({ max, className, children, ...rest }) {
  const all = Children.toArray(children);
  const shown = max ? all.slice(0, max) : all;
  const more = all.length - shown.length;
  return /* @__PURE__ */ jsxs("div", { ...rest, className: cx("rv-avatars", className), children: [
    shown,
    more > 0 && /* @__PURE__ */ jsx("span", { className: "rv-avatar", style: { "--size": "44px" }, children: /* @__PURE__ */ jsxs("span", { children: [
      "+",
      more
    ] }) })
  ] });
}
function Table({ caption, header = "neutral", dense, className, style, children, ...rest }) {
  return /* @__PURE__ */ jsx("div", { className: cx("rv-table", `rv-table--${header}`, dense && "rv-table--dense", className), style, children: /* @__PURE__ */ jsx("div", { className: "rv-table__scroll", tabIndex: 0, role: "region", "aria-label": typeof caption === "string" ? caption : rest["aria-label"], children: /* @__PURE__ */ jsxs("table", { ...rest, children: [
    caption && /* @__PURE__ */ jsx("caption", { children: caption }),
    children
  ] }) }) });
}
function Accordion({ className, ...rest }) {
  return /* @__PURE__ */ jsx("div", { ...rest, className: cx("rv-accordion", className) });
}
function AccordionItem({ title, icon, defaultOpen, className, children, ...rest }) {
  return /* @__PURE__ */ jsxs("details", { open: defaultOpen, ...rest, className: cx("rv-acc", className), children: [
    /* @__PURE__ */ jsxs("summary", { children: [
      icon && /* @__PURE__ */ jsx("span", { className: "rv-acc__icon", children: icon }),
      /* @__PURE__ */ jsx("span", { className: "rv-acc__title", children: title }),
      /* @__PURE__ */ jsx("span", { className: "rv-acc__key", "aria-hidden": "true", children: /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2.6, strokeLinecap: "round", children: [
        /* @__PURE__ */ jsx("path", { d: "M6 12h12" }),
        /* @__PURE__ */ jsx("path", { d: "M12 6v12" })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "rv-acc__body", children })
  ] });
}
function EmptyState({ icon, title, description, action, className, ...rest }) {
  return /* @__PURE__ */ jsxs("div", { ...rest, className: cx("rv-empty", className), children: [
    icon && /* @__PURE__ */ jsx("span", { className: "rv-empty__icon", children: icon }),
    /* @__PURE__ */ jsx("strong", { children: title }),
    description && /* @__PURE__ */ jsx("p", { children: description }),
    action
  ] });
}
export {
  Accordion,
  AccordionItem,
  Avatar,
  AvatarGroup,
  Badge,
  Card,
  CardFooter,
  CardHeader,
  Chip,
  EmptyState,
  MediaCard,
  StatCard,
  Table
};
