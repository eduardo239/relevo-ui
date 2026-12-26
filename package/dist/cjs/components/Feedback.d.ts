import type { HTMLAttributes, ReactNode } from "react";
export type AlertTone = "success" | "warning" | "danger" | "info";
export declare const toneIcon: Record<AlertTone, ReactNode>;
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
export declare function Alert({ tone, title, icon, action, onClose, className, children, ...rest }: AlertProps): import("react").JSX.Element;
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
export declare function Progress({ value, max, showValue, className, style, ...rest }: ProgressProps): import("react").JSX.Element;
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
export declare function ProgressRing({ value, max, size, className, style, children, ...rest }: ProgressRingProps): import("react").JSX.Element;
export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
    /**
     * Tamanho em pixels.
     * @default 24
     */
    size?: number;
}
/** Indicador de espera sem duração conhecida. */
export declare function Spinner({ size, className, style, ...rest }: SpinnerProps): import("react").JSX.Element;
export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
    /** @default "100%" */
    width?: number | string;
    /** @default 16 */
    height?: number | string;
    /** Formato redondo. */
    circle?: boolean;
}
/** Molde do conteúdo que ainda está carregando. */
export declare function Skeleton({ width, height, circle, className, style, ...rest }: SkeletonProps): import("react").JSX.Element;
