export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type Size = "sm" | "md" | "lg";
/** Classes do botão, para aplicar em links do seu roteador: `<Link className={buttonClass({ variant: "primary" })}>`. */
export declare const buttonClass: ({ variant, size, fullWidth }?: {
    variant?: ButtonVariant;
    size?: Size;
    fullWidth?: boolean;
}) => string;
