"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { forwardRef, useId, useState } from "react";
import { clamp, cx, useControlled } from "../utils.js";
import { useField } from "./Field.js";
import { useRelevo } from "./Provider.js";
const shapes = {
  star: "M12 2.9l2.72 5.72 6.18.84-4.51 4.34 1.11 6.2L12 17.05 6.5 20l1.11-6.2L3.1 9.46l6.18-.84z",
  heart: "M12 20.4C5.6 15.9 3 12.7 3 9.1 3 6.3 5.1 4.3 7.7 4.3c1.7 0 3.3.9 4.3 2.4 1-1.5 2.6-2.4 4.3-2.4 2.6 0 4.7 2 4.7 4.8 0 3.6-2.6 6.8-9 11.3z"
};
const Rating = /* @__PURE__ */ forwardRef(function Rating2({ variant = "star", value, defaultValue = null, onValueChange, max = 5, min = 1, precision = 1, readOnly, clearable, size = "md", tone = variant === "heart" ? "primary" : "gold", showValue, caption, describe, lowLabel, highLabel, name, required, disabled, className, style, "aria-label": ariaLabel, ...rest }, ref) {
  const f = useField({ ...rest, required, disabled });
  const { locale, labels } = useRelevo();
  const auto = useId();
  const [score, set] = useControlled(value, defaultValue, onValueChange);
  const [hover, setHover] = useState(null);
  const [picks, setPicks] = useState(0);
  const number = variant === "number";
  const fmt = (n) => n.toLocaleString(locale, { maximumFractionDigits: 1 });
  const none = score === null || !number && score <= 0;
  const v = score ?? 0;
  const shown = readOnly ? v : hover ?? v;
  const words = !none || hover !== null ? describe?.(shown) : void 0;
  const say = (n) => {
    const text = number ? `${fmt(n)} ${labels.of} ${max}` : `${fmt(n)} ${n === 1 ? labels.star : labels.stars}`;
    const more = describe?.(n);
    return more ? `${text}, ${more}` : text;
  };
  const cls = cx("rv-rate", `rv-rate--${size}`, `rv-rate--${tone}`, number && "rv-rate--number", f.disabled && "is-disabled", f.invalid && "is-invalid", className);
  const side = (showValue || words || caption) && /* @__PURE__ */ jsxs("span", { className: "rv-rate__side", children: [
    showValue && /* @__PURE__ */ jsx("strong", { children: fmt(shown) }),
    words && /* @__PURE__ */ jsx("span", { children: words }),
    caption && /* @__PURE__ */ jsx("span", { className: "rv-rate__cap", children: caption })
  ] });
  const draw = (i, inputs) => /* @__PURE__ */ jsxs("span", { className: cx("rv-rate__item", shown > i && "is-lit", shown >= i + 1 && "is-full"), style: { "--f": clamp(shown - i, 0, 1), "--i": i }, children: [
    /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { className: "rv-rate__off", d: shapes[number ? "star" : variant] }) }),
    /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", className: "rv-rate__on", children: [
      /* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("linearGradient", { id: `${auto}-${i}`, x1: "0.2", y1: "0", x2: "0.75", y2: "1", children: [
        /* @__PURE__ */ jsx("stop", { className: "rv-rate__c1" }),
        /* @__PURE__ */ jsx("stop", { className: "rv-rate__c2", offset: "0.62" })
      ] }) }),
      /* @__PURE__ */ jsx("path", { d: shapes[number ? "star" : variant], fill: `url(#${auto}-${i})` })
    ] }),
    inputs
  ] }, i);
  if (readOnly) {
    return /* @__PURE__ */ jsxs("div", { role: "img", "aria-label": [ariaLabel, `${fmt(v)} ${labels.of} ${max}`, describe?.(v)].filter(Boolean).join(", "), className: cls, style, children: [
      /* @__PURE__ */ jsx("span", { className: "rv-rate__row", "aria-hidden": "true", children: number ? /* @__PURE__ */ jsx("span", { className: "rv-rate__key is-on", children: fmt(v) }) : Array.from({ length: max }, (_, i) => draw(i)) }),
      number && /* @__PURE__ */ jsxs("span", { className: "rv-rate__cap", "aria-hidden": "true", children: [
        labels.of,
        " ",
        max
      ] }),
      (words || caption || showValue && !number) && /* @__PURE__ */ jsxs("span", { className: "rv-rate__side", "aria-hidden": typeof caption !== "string" || void 0, children: [
        showValue && !number && /* @__PURE__ */ jsx("strong", { children: fmt(v) }),
        words && /* @__PURE__ */ jsx("span", { children: words }),
        caption && /* @__PURE__ */ jsx("span", { className: "rv-rate__cap", children: caption })
      ] })
    ] });
  }
  const choose = (n) => {
    set(n);
    setPicks((p) => p + 1);
  };
  const clear = () => {
    set(null);
    setPicks(0);
    setHover(null);
  };
  const values = number ? Array.from({ length: max - min + 1 }, (_, i) => min + i) : Array.from({ length: max / precision }, (_, i) => (i + 1) * precision);
  const entry = values.includes(v) && !none ? v : values[0];
  const radio = (n, half) => /* @__PURE__ */ jsx(
    "input",
    {
      id: n === entry ? f.id : void 0,
      type: "radio",
      name: name ?? auto,
      value: n,
      checked: !none && v === n,
      required: f.required,
      "aria-label": say(n),
      "data-half": half,
      onChange: () => choose(n),
      onClick: () => clearable && !none && v === n && clear(),
      onPointerEnter: (e) => e.pointerType !== "touch" && setHover(n)
    },
    n
  );
  return /* @__PURE__ */ jsxs(
    "fieldset",
    {
      ref,
      role: "radiogroup",
      ...rest,
      id: void 0,
      disabled: f.disabled,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabel ? void 0 : f.labelId,
      "aria-describedby": f.describedBy,
      "aria-invalid": f.invalid || void 0,
      "aria-required": f.required || void 0,
      className: cls,
      style: number ? { "--n": values.length, ...style } : style,
      onKeyDown: (e) => {
        rest.onKeyDown?.(e);
        if (clearable && (e.key === "Delete" || e.key === "Backspace")) {
          e.preventDefault();
          clear();
        }
      },
      children: [
        /* @__PURE__ */ jsx("div", { className: "rv-rate__row", "data-pick": picks ? picks % 2 ? "a" : "b" : void 0, onPointerLeave: () => setHover(null), children: number ? values.map((n) => /* @__PURE__ */ jsxs("label", { className: cx("rv-rate__key", !none && v === n && "is-on"), children: [
          radio(n),
          /* @__PURE__ */ jsx("span", { children: n })
        ] }, n)) : Array.from({ length: max }, (_, i) => draw(i, precision === 0.5 ? [radio(i + 0.5, "left"), radio(i + 1, "right")] : radio(i + 1))) }),
        number && (lowLabel || highLabel) && /* @__PURE__ */ jsxs("div", { className: "rv-rate__ends", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsx("span", { children: lowLabel }),
          /* @__PURE__ */ jsx("span", { children: highLabel })
        ] }),
        side
      ]
    }
  );
});
export {
  Rating
};
