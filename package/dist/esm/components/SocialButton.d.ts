import { type ReactNode } from "react";
import { type ButtonProps } from "./Button.js";
declare const names: {
    google: string;
    apple: string;
    github: string;
    gitlab: string;
    microsoft: string;
    facebook: string;
    linkedin: string;
    discord: string;
    slack: string;
    x: string;
};
export type SocialProvider = keyof typeof names;
export interface SocialButtonProps extends Omit<ButtonProps, "startIcon" | "endIcon" | "variant" | "children"> {
    /** Serviço de login: `google`, `apple`, `github`, `gitlab`, `microsoft`, `facebook`, `linkedin`, `discord`, `slack`, `x`, ou o nome de qualquer outro. */
    provider: SocialProvider | (string & {});
    /** Ícone oficial da marca, vindo de um pacote de ícones ou do seu projeto. Sem ele, aparecem as iniciais do nome. */
    icon?: ReactNode;
    /**
     * Verbo do botão: Continuar com, Entrar com ou Cadastrar com.
     * @default "continue"
     */
    action?: "continue" | "signin" | "signup";
    /** Só o ícone. O texto completo continua disponível para leitores de tela. */
    iconOnly?: boolean;
    /** Troca o texto inteiro. */
    label?: string;
}
/** Botão de entrar com outra conta. Cuida do texto e do visual; o login em si é do seu serviço de autenticação. */
export declare const SocialButton: import("react").ForwardRefExoticComponent<SocialButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
export {};
