import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { cx } from "./cx.js";
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
function useControlled(value, defaultValue, onChange) {
  const [inner, setInner] = useState(defaultValue);
  const controlled = value !== void 0;
  const current = controlled ? value : inner;
  const set = useCallback(
    (v) => {
      if (!controlled) setInner(v);
      onChange?.(v);
    },
    [controlled, onChange]
  );
  return [current, set];
}
function mergeRefs(...refs) {
  return (node) => {
    for (const r of refs) {
      if (typeof r === "function") r(node);
      else if (r) r.current = node;
    }
  };
}
const fold = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function useFloating(anchor, open, opts = {}) {
  const floating = useRef(null);
  const { placement = "bottom", align = "start", matchWidth = false, gap = 10 } = opts;
  const dismiss = useRef(opts.onDismiss);
  dismiss.current = opts.onDismiss;
  useIsoLayoutEffect(() => {
    const el = floating.current;
    const a = anchor.current;
    if (!open || !el || !a) return;
    try {
      if (typeof el.showPopover === "function") {
        el.setAttribute("popover", "manual");
        el.showPopover();
      }
    } catch {
    }
    const place = () => {
      const r = a.getBoundingClientRect();
      if (matchWidth) el.style.minWidth = `${r.width}px`;
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      let side = placement;
      if (side === "bottom" && r.bottom + gap + h > vh && r.top - gap - h > 0) side = "top";
      else if (side === "top" && r.top - gap - h < 0) side = "bottom";
      else if (side === "right" && r.right + gap + w > vw) side = "left";
      else if (side === "left" && r.left - gap - w < 0) side = "right";
      const along = (start, size, own) => align === "start" ? start : align === "end" ? start + size - own : start + (size - own) / 2;
      const vertical = side === "top" || side === "bottom";
      const x = vertical ? along(r.left, r.width, w) : side === "right" ? r.right + gap : r.left - gap - w;
      const y = vertical ? side === "bottom" ? r.bottom + gap : r.top - gap - h : along(r.top, r.height, h);
      const left = clamp(x, 8, Math.max(8, vw - w - 8));
      const top = clamp(y, 8, Math.max(8, vh - h - 8));
      el.style.left = `${left}px`;
      el.style.top = `${top}px`;
      el.style.setProperty("--rv-arrow", `${clamp(vertical ? r.left + r.width / 2 - left : r.top + r.height / 2 - top, 12, (vertical ? w : h) - 12)}px`);
      el.dataset.side = side;
    };
    place();
    const outside = (e) => {
      const t = e.target;
      if (!el.contains(t) && !a.contains(t)) dismiss.current?.();
    };
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    document.addEventListener("pointerdown", outside, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
      document.removeEventListener("pointerdown", outside, true);
      try {
        el.hidePopover?.();
      } catch {
      }
    };
  }, [open, placement, align, matchWidth, gap]);
  return floating;
}
function useThumb(list, selector, key) {
  const at = useRef(null);
  useIsoLayoutEffect(() => {
    const el = list.current;
    if (!el) return;
    const place = (animate) => {
      const on = el.querySelector(selector);
      const l = on?.offsetLeft ?? 0;
      const r = el.clientWidth - l - (on?.offsetWidth ?? 0);
      const was = at.current;
      if (was && was.l === l && was.r === r) return;
      if (animate && was) el.dataset.move = l >= was.l ? "next" : "prev";
      else delete el.dataset.move;
      el.style.setProperty("--rv-thumb-l", `${l}px`);
      el.style.setProperty("--rv-thumb-r", `${r}px`);
      at.current = { l, r };
    };
    place(true);
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => place(false));
    ro.observe(el);
    for (const c of Array.from(el.children)) if (!c.classList.contains("rv-thumb")) ro.observe(c);
    return () => ro.disconnect();
  }, [key, selector]);
}
export {
  clamp,
  cx,
  fold,
  mergeRefs,
  useControlled,
  useFloating,
  useIsoLayoutEffect,
  useThumb
};
