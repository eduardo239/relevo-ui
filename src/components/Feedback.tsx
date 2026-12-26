"use client";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { clamp, cx } from "../utils.js";
import { CloseIcon, DangerIcon, InfoIcon, SuccessIcon, WarningIcon } from "../icons.js";
import { useRelevo } from "./Provider.js";

export type AlertTone = "success" | "warning" | "danger" | "info";
export const toneIcon: Record<AlertTone, ReactNode> = { success: <SuccessIcon />, warning: <WarningIcon />, danger: <DangerIcon />, info: <InfoIcon /> };

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** @default "info" */
  tone?: AlertTone;
  title?: ReactNode;
  /** Troca o ícone padrão do tom. */
  icon?: ReactNode;
  /** Botão à direita. */
  action?: ReactNode;
  /** Mostra o botão de fechar e avisa quando ele é usado. */
  onClose?: () => void;
}

/** Mensagem que fica na página. `danger` e `warning` são anunciados na hora por leitores de tela. */
export function Alert({ tone = "info", title, icon, action, onClose, className, children, ...rest }: AlertProps) {
  const { labels } = useRelevo();
  return (
    <div role={tone === "danger" || tone === "warning" ? "alert" : "status"} {...rest} className={cx("rv-alert", `rv-tone--${tone}`, className)}>
      <span className="rv-alert__icon">{icon ?? toneIcon[tone]}</span>
      <div className="rv-alert__body">
        {title && <strong>{title}</strong>}
        {children && <div>{children}</div>}
      </div>
      {action}
      {onClose && <button type="button" className="rv-alert__x" aria-label={labels.close} onClick={onClose}><CloseIcon /></button>}
    </div>
  );
}

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  /** Nome lido por leitores de tela. */
  "aria-label": string;
  /** De 0 a `max`. Sem valor, a barra fica em movimento contínuo. */
  value?: number;
  /** @default 100 */
  max?: number;
  /** Mostra a porcentagem ao lado. */
  showValue?: boolean;
}

/** Barra de progresso acesa dentro de um trilho. */
export function Progress({ value, max = 100, showValue, className, style, ...rest }: ProgressProps) {
  const p = value === undefined ? undefined : clamp(value / max, 0, 1);
  return (
    <div className={cx("rv-progress", p === undefined && "is-loop", className)} style={{ "--p": p ?? 0.35, ...style } as CSSProperties}>
      <div role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} {...rest} className="rv-progress__track"><i /></div>
      {showValue && p !== undefined && <span aria-hidden="true">{Math.round(p * 100)}%</span>}
    </div>
  );
}

export interface ProgressRingProps extends HTMLAttributes<HTMLDivElement> {
  /** Nome lido por leitores de tela. */
  "aria-label": string;
  /** De 0 a `max`. */
  value: number;
  /** @default 100 */
  max?: number;
  /**
   * Diâmetro em pixels.
   * @default 120
   */
  size?: number;
}

/** Progresso em anel, com o valor no centro. */
export function ProgressRing({ value, max = 100, size = 120, className, style, children, ...rest }: ProgressRingProps) {
  const p = clamp(value / max, 0, 1);
  const c = 2 * Math.PI * 42;
  return (
    <div role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} {...rest} className={cx("rv-ring", className)} style={{ "--size": `${size}px`, ...style } as CSSProperties}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        {p > 0 && <circle cx="50" cy="50" r="42" strokeDasharray={`${c * p} ${c}`} />}
      </svg>
      <span>{children ?? `${Math.round(p * 100)}%`}</span>
    </div>
  );
}

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * Tamanho em pixels.
   * @default 24
   */
  size?: number;
}

/** Indicador de espera sem duração conhecida. */
export function Spinner({ size = 24, className, style, ...rest }: SpinnerProps) {
  const { labels } = useRelevo();
  return <span role="status" aria-label={labels.loading} {...rest} className={cx("rv-spinner", className)} style={{ fontSize: size, ...style }} />;
}

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  /** @default "100%" */
  width?: number | string;
  /** @default 16 */
  height?: number | string;
  /** Formato redondo. */
  circle?: boolean;
}

/** Molde do conteúdo que ainda está carregando. */
export function Skeleton({ width = "100%", height = 16, circle, className, style, ...rest }: SkeletonProps) {
  return <span aria-hidden="true" {...rest} className={cx("rv-skeleton", className)} style={{ width, height: circle ? width : height, borderRadius: circle ? "50%" : undefined, ...style }} />;
}
