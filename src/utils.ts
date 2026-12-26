import { useCallback, useEffect, useLayoutEffect, useRef, useState, type Ref, type RefObject } from "react";

export { cx } from "./cx.js";
export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
export const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Estado que funciona controlado (com `value`) ou não controlado (com `defaultValue`). */
export function useControlled<T>(value: T | undefined, defaultValue: T, onChange?: (v: T) => void) {
  const [inner, setInner] = useState(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? value : inner;
  const set = useCallback(
    (v: T) => {
      if (!controlled) setInner(v);
      onChange?.(v);
    },
    [controlled, onChange],
  );
  return [current, set] as const;
}

export function mergeRefs<T>(...refs: (Ref<T> | undefined)[]) {
  return (node: T | null) => {
    for (const r of refs) {
      if (typeof r === "function") r(node);
      else if (r) (r as { current: T | null }).current = node;
    }
  };
}

/** Texto sem acentos e em minúsculas, para comparar buscas. */
export const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export type Placement = "top" | "bottom" | "left" | "right";
type Align = "start" | "center" | "end";

/**
 * Camada flutuante no top layer do navegador (Popover API): não é cortada por
 * `overflow` e continua herdando o tema, porque não sai do lugar no DOM.
 */
export function useFloating(
  anchor: RefObject<HTMLElement | null>,
  open: boolean,
  opts: { placement?: Placement; align?: Align; matchWidth?: boolean; gap?: number; onDismiss?: () => void } = {},
) {
  const floating = useRef<HTMLDivElement>(null);
  const { placement = "bottom", align = "start", matchWidth = false, gap = 10 } = opts;
  const dismiss = useRef(opts.onDismiss);
  dismiss.current = opts.onDismiss;

  useIsoLayoutEffect(() => {
    const el = floating.current;
    const a = anchor.current;
    if (!open || !el || !a) return;
    try {
      // O atributo só entra quando há suporte; sem ele, `position: fixed` e z-index bastam.
      if (typeof el.showPopover === "function") {
        el.setAttribute("popover", "manual");
        el.showPopover();
      }
    } catch {
      /* já aberto */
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
      const along = (start: number, size: number, own: number) =>
        align === "start" ? start : align === "end" ? start + size - own : start + (size - own) / 2;
      const vertical = side === "top" || side === "bottom";
      const x = vertical ? along(r.left, r.width, w) : side === "right" ? r.right + gap : r.left - gap - w;
      const y = vertical ? (side === "bottom" ? r.bottom + gap : r.top - gap - h) : along(r.top, r.height, h);
      const left = clamp(x, 8, Math.max(8, vw - w - 8));
      const top = clamp(y, 8, Math.max(8, vh - h - 8));
      el.style.left = `${left}px`;
      el.style.top = `${top}px`;
      el.style.setProperty("--rv-arrow", `${clamp(vertical ? r.left + r.width / 2 - left : r.top + r.height / 2 - top, 12, (vertical ? w : h) - 12)}px`);
      el.dataset.side = side;
    };
    place();
    const outside = (e: PointerEvent) => {
      const t = e.target as Node;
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
        /* já fechado */
      }
    };
  }, [open, placement, align, matchWidth, gap]);

  return floating;
}

/**
 * Mede o item ativo e leva a peça deslizante de Tabs, SegmentedControl e Dock até ele.
 * `data-move` diz o sentido e só existe quando a escolha mudou: ao carregar ou
 * redimensionar, a peça vai direto para o lugar, sem animar.
 */
export function useThumb(list: RefObject<HTMLElement | null>, selector: string, key: unknown) {
  const at = useRef<{ l: number; r: number } | null>(null);
  useIsoLayoutEffect(() => {
    const el = list.current;
    if (!el) return;
    const place = (animate: boolean) => {
      const on = el.querySelector<HTMLElement>(selector);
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
