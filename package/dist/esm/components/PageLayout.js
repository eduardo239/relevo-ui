"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { forwardRef, useEffect, useRef } from "react";
import { cx, mergeRefs } from "../utils.js";
const px = (v) => typeof v === "number" ? `${v}px` : v;
const PageLayout = /* @__PURE__ */ forwardRef(function PageLayout2({ header, sidebar, aside, footer, sidebarSide = "left", sidebarWidth = 240, asideWidth = 280, maxWidth = 1360, gap = 6, padding = 4, variant = "panels", sticky, stackBelow = "md", stackedSidebar = "show", fill = true, mainAs: Main = "main", className, style, children, ...rest }, ref) {
  const root = useRef(null);
  const top = useRef(null);
  const hasHeader = !!header;
  useEffect(() => {
    const h = top.current;
    if (!sticky || !hasHeader || !h || typeof ResizeObserver === "undefined") return void root.current?.style.removeProperty("--rv-page-header");
    const ro = new ResizeObserver(() => root.current?.style.setProperty("--rv-page-header", `${h.offsetHeight + gap * 4}px`));
    ro.observe(h);
    return () => ro.disconnect();
  }, [sticky, hasHeader, gap]);
  const first = sidebar && { key: "sidebar", node: sidebar, width: px(sidebarWidth) };
  const second = aside && { key: "aside", node: aside, width: px(asideWidth) };
  const [left, right] = sidebarSide === "left" ? [first, second] : [second, first];
  const side = (s) => s && /* @__PURE__ */ jsx("div", { "data-side": s.key, className: "rv-page__side", children: s.node }, s.key);
  const vars = {
    "--cols": [left && left.width, "minmax(0, 1fr)", right && right.width].filter(Boolean).join(" "),
    "--rows": [header && "auto", "1fr", footer && "auto"].filter(Boolean).join(" "),
    "--gap": `${gap * 4}px`,
    "--pad": `${padding * 4}px`,
    "--max": maxWidth === "full" ? "none" : `${maxWidth}px`,
    ...style
  };
  return /* @__PURE__ */ jsxs("div", { ref: mergeRefs(ref, root), ...rest, "data-stack": stackBelow, "data-stacked-sidebar": stackedSidebar, className: cx("rv-page", `rv-page--${variant}`, sticky && "rv-page--sticky", fill && "rv-page--fill", className), style: vars, children: [
    header && /* @__PURE__ */ jsx("header", { ref: top, className: "rv-page__header", children: header }),
    side(left),
    /* @__PURE__ */ jsx(Main, { className: "rv-page__main", children }),
    side(right),
    footer && /* @__PURE__ */ jsx("footer", { className: "rv-page__footer", children: footer })
  ] });
});
export {
  PageLayout
};
