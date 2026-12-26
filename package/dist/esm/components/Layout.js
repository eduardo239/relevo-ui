import { jsx } from "react/jsx-runtime";
import { createElement, forwardRef } from "react";
import { cx } from "../cx.js";
import { responsive, rule } from "../responsive.js";
const gapVar = (g) => typeof g === "number" ? `${g * 4}px` : g;
const Surface = /* @__PURE__ */ forwardRef(function Surface2({ as = "div", variant = "raised", level = 2, radius = "card", padding, className, style, ...rest }, ref) {
  return createElement(as, {
    ref,
    ...rest,
    className: cx("rv-surface", `rv-surface--${variant}`, `rv-r-${radius}`, className),
    "data-level": level,
    style: { padding: gapVar(padding), ...style }
  });
});
const spread = { between: "space-between", around: "space-around", evenly: "space-evenly" };
const flexEdge = { start: "flex-start", end: "flex-end", ...spread };
const len = (v) => typeof v === "number" ? `${v * 4}px` : v;
const px = (v) => typeof v === "number" ? `${v}px` : v;
const Stack = /* @__PURE__ */ forwardRef(function Stack2({ direction = "column", gap = 4, align, justify, wrap, className, style, ...rest }, ref) {
  const r = responsive([rule("flexDirection", "dir", direction), rule("gap", "gap", gap, len, "0")]);
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref,
      ...rest,
      "data-rv-r": r["data-rv-r"],
      className: cx("rv-stack", className),
      style: { ...r.style, alignItems: align ?? (direction === "row" ? "center" : void 0), justifyContent: justify, flexWrap: wrap ? "wrap" : void 0, ...style }
    }
  );
});
const Flex = /* @__PURE__ */ forwardRef(function Flex2({ as = "div", direction = "row", wrap, justify, align, gap = 4, equal, inline, className, style, ...rest }, ref) {
  const edge = (v) => flexEdge[v] ?? v;
  const r = responsive([
    rule("flexDirection", "dir", direction),
    rule("flexWrap", "wrap", wrap),
    rule("justifyContent", "justify", justify, edge),
    rule("alignItems", "align", align, edge),
    rule("gap", "gap", gap, len, "0")
  ]);
  return createElement(as, { ref, ...rest, "data-rv-r": r["data-rv-r"], className: cx("rv-flex", inline && "rv-flex--inline", equal && "rv-flex--equal", className), style: { ...r.style, ...style } });
});
const FlexItem = /* @__PURE__ */ forwardRef(function FlexItem2({ as = "div", grow, shrink = true, basis, order, align, className, style, ...rest }, ref) {
  const r = responsive([rule("order", "order", order, Number, "0")]);
  return createElement(as, {
    ref,
    ...rest,
    "data-rv-r": r["data-rv-r"],
    className,
    style: { flexGrow: grow === void 0 ? void 0 : Number(grow), flexShrink: Number(shrink), flexBasis: basis === void 0 ? void 0 : px(basis), alignSelf: align && (flexEdge[align] ?? align), ...r.style, ...style }
  });
});
const Grid = /* @__PURE__ */ forwardRef(function Grid2({ as = "div", columns, minColumn, gap = 4, rowGap, columnGap, rows, flow, align, justify, className, style, ...rest }, ref) {
  const gutter = len(columnGap ?? (typeof gap === "object" ? gap.lg ?? gap.md ?? gap.sm ?? gap.base ?? 0 : gap));
  const cols = (v) => {
    if (typeof v === "string") return v;
    if (minColumn === void 0) return `repeat(${v}, minmax(0, 1fr))`;
    return `repeat(auto-fit, minmax(min(100%, max(${px(minColumn)}, (100% - ${v - 1} * ${gutter}) / ${v})), 1fr))`;
  };
  const free = flow === "column" && columns === void 0 && minColumn === void 0;
  const auto = free ? "none" : minColumn === void 0 ? 1 : `repeat(auto-fit, minmax(min(100%, ${px(minColumn)}), 1fr))`;
  const r = responsive([
    rule("gridTemplateColumns", "cols", columns ?? auto, cols, cols(1)),
    rule("gap", "gap", gap, len, "0"),
    rule("alignItems", "align", align),
    rule("justifyItems", "jitems", justify)
  ]);
  return createElement(as, {
    ref,
    ...rest,
    "data-rv-r": r["data-rv-r"],
    className: cx("rv-grid", className),
    style: {
      ...r.style,
      gridTemplateRows: typeof rows === "number" ? `repeat(${rows}, minmax(0, auto))` : rows,
      gridAutoFlow: flow,
      gridAutoColumns: free ? "minmax(0, 1fr)" : void 0,
      ...rowGap !== void 0 ? { rowGap: len(rowGap) } : null,
      ...columnGap !== void 0 ? { columnGap: len(columnGap) } : null,
      ...style
    }
  });
});
const GridItem = /* @__PURE__ */ forwardRef(function GridItem2({ as = "div", span, rowSpan, start, order, align, justify, className, style, ...rest }, ref) {
  const r = responsive([
    rule("gridColumn", "span", span, (v) => v === "full" ? "1 / -1" : `span ${v}`, "auto"),
    rule("gridColumnStart", "start", start, Number, "auto"),
    rule("order", "order", order, Number, "0")
  ]);
  return createElement(as, { ref, ...rest, "data-rv-r": r["data-rv-r"], className, style: { ...r.style, gridRow: rowSpan ? `span ${rowSpan}` : void 0, alignSelf: align, justifySelf: justify, ...style } });
});
const widths = { sm: "640px", md: "860px", lg: "1120px", xl: "1360px", full: "none" };
const Container = /* @__PURE__ */ forwardRef(function Container2({ as = "div", size = "lg", gutter = 4, className, style, ...rest }, ref) {
  return createElement(as, { ref, ...rest, className: cx("rv-container", className), style: { "--gutter": len(gutter), maxWidth: typeof size === "number" ? size : widths[size], ...style } });
});
const Show = ({ above, below, children }) => /* @__PURE__ */ jsx("div", { className: "rv-show", "data-above": above, "data-below": below, children });
function Divider({ label, labelAlign = "center", orientation = "horizontal", variant = "groove", spacing, className, style, ...rest }) {
  const space = spacing === void 0 ? void 0 : spacing * 4;
  return /* @__PURE__ */ jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": orientation,
      ...rest,
      "data-align": label ? labelAlign : void 0,
      className: cx("rv-divider", `rv-divider--${orientation}`, `rv-divider--${variant}`, className),
      style: { ...orientation === "horizontal" ? { marginBlock: space } : { marginInline: space }, ...style },
      children: label && /* @__PURE__ */ jsx("span", { children: label })
    }
  );
}
function Heading({ level = 2, size, className, ...rest }) {
  const auto = ["display", "xl", "lg", "md", "sm", "sm"][level - 1];
  return createElement(`h${level}`, { ...rest, className: cx("rv-heading", `rv-heading--${size ?? auto}`, className) });
}
function Text({ as = "p", size = "md", tone = "default", className, ...rest }) {
  return createElement(as, { ...rest, className: cx("rv-text", `rv-text--${size}`, tone !== "default" && `rv-tone-text--${tone}`, className) });
}
export {
  Container,
  Divider,
  Flex,
  FlexItem,
  Grid,
  GridItem,
  Heading,
  Show,
  Stack,
  Surface,
  Text
};
