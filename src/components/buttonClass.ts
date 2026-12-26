import { cx } from "../cx.js";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type Size = "sm" | "md" | "lg";

/** Classes do botão, para aplicar em links do seu roteador: `<Link className={buttonClass({ variant: "primary" })}>`. */
export const buttonClass = ({ variant = "secondary", size = "md", fullWidth = false }: { variant?: ButtonVariant; size?: Size; fullWidth?: boolean } = {}) =>
  cx("rv-btn", `rv-btn--${variant}`, `rv-btn--${size}`, fullWidth && "rv-btn--full");

