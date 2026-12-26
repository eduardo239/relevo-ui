import { forwardRef, type HTMLAttributes } from "react";
import { cx } from "../cx.js";

export interface InputGroupProps extends HTMLAttributes<HTMLDivElement> {}

/** Une um campo a textos, seletores e botões vizinhos em uma peça só. */
export const InputGroup = /* @__PURE__ */ forwardRef<HTMLDivElement, InputGroupProps>(function InputGroup({ className, ...rest }, ref) {
  return <div ref={ref} role="group" {...rest} className={cx("rv-igroup", className)} />;
});

export interface InputAddonProps extends HTMLAttributes<HTMLSpanElement> {}

/** Texto ou ícone fixo ao lado do campo, dentro de um `InputGroup`. */
export function InputAddon({ className, ...rest }: InputAddonProps) {
  return <span {...rest} className={cx("rv-igroup__addon", className)} />;
}
