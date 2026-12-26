"use client";
import { forwardRef, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils.js";
import { useRelevo } from "./Provider.js";
import { buttonClass, type ButtonVariant, type Size } from "./buttonClass.js";

export type { ButtonVariant, Size };

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Papel do botão. Use um `primary` por região.
   * @default "secondary"
   */
  variant?: ButtonVariant;
  /** @default "md" */
  size?: Size;
  /** Ícone antes do texto. */
  startIcon?: ReactNode;
  /** Ícone depois do texto. */
  endIcon?: ReactNode;
  /** Mostra o indicador e bloqueia cliques, sem mudar a largura. */
  loading?: boolean;
  /** Ocupa toda a largura disponível. */
  fullWidth?: boolean;
}

/** Botão físico: salta em repouso, acende ao passar o cursor e afunda ao clicar. */
export const Button = /* @__PURE__ */ forwardRef<HTMLButtonElement, ButtonProps>(function Button({ variant, size, startIcon, endIcon, loading, fullWidth, disabled, className, children, type = "button", onClick, ...rest }, ref) {
  const { labels } = useRelevo();
  return (
    <button
      ref={ref}
      {...rest}
      type={type}
      disabled={disabled}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      onClick={loading ? (e) => e.preventDefault() : onClick}
      className={cx(buttonClass({ variant, size, fullWidth }), loading && "is-loading", className)}
    >
      {startIcon && <span className="rv-btn__icon">{startIcon}</span>}
      <span className="rv-btn__label">{children}</span>
      {endIcon && <span className="rv-btn__icon">{endIcon}</span>}
      {loading && <span className="rv-btn__spin rv-spinner" role="status" aria-label={labels.loading} />}
    </button>
  );
});

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Nome lido por leitores de tela. Obrigatório, já que não há texto visível. */
  "aria-label": string;
  /** @default "secondary" */
  variant?: ButtonVariant;
  /** @default "md" */
  size?: Size;
  /** Formato redondo, como um botão de aparelho de som. */
  round?: boolean;
  /** Mantém a tecla afundada e acesa, para ações que ligam e desligam. */
  pressed?: boolean;
}

/** Botão só com ícone. Com `pressed`, funciona como tecla de liga e desliga. */
export const IconButton = /* @__PURE__ */ forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton({ variant, size, round, pressed, className, type = "button", ...rest }, ref) {
  return <button ref={ref} type={type} aria-pressed={pressed} {...rest} className={cx(buttonClass({ variant, size }), "rv-btn--icon", round && "rv-btn--round", className)} />;
});

/** Une botões vizinhos em uma peça só. */
export function ButtonGroup({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div role="group" {...rest} className={cx("rv-btn-group", className)} />;
}
