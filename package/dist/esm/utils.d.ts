import { useLayoutEffect, type Ref, type RefObject } from "react";
export { cx } from "./cx.js";
export declare const clamp: (v: number, min: number, max: number) => number;
export declare const useIsoLayoutEffect: typeof useLayoutEffect;
/** Estado que funciona controlado (com `value`) ou não controlado (com `defaultValue`). */
export declare function useControlled<T>(value: T | undefined, defaultValue: T, onChange?: (v: T) => void): readonly [T, (v: T) => void];
export declare function mergeRefs<T>(...refs: (Ref<T> | undefined)[]): (node: T | null) => void;
/** Texto sem acentos e em minúsculas, para comparar buscas. */
export declare const fold: (s: string) => string;
export type Placement = "top" | "bottom" | "left" | "right";
type Align = "start" | "center" | "end";
/**
 * Camada flutuante no top layer do navegador (Popover API): não é cortada por
 * `overflow` e continua herdando o tema, porque não sai do lugar no DOM.
 */
export declare function useFloating(anchor: RefObject<HTMLElement | null>, open: boolean, opts?: {
    placement?: Placement;
    align?: Align;
    matchWidth?: boolean;
    gap?: number;
    onDismiss?: () => void;
}): RefObject<HTMLDivElement | null>;
/**
 * Mede o item ativo e leva a peça deslizante de Tabs, SegmentedControl e Dock até ele.
 * `data-move` diz o sentido e só existe quando a escolha mudou: ao carregar ou
 * redimensionar, a peça vai direto para o lugar, sem animar.
 */
export declare function useThumb(list: RefObject<HTMLElement | null>, selector: string, key: unknown): void;
