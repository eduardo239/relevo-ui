"use client";
import { forwardRef, type ReactNode } from "react";
import { cx } from "../utils.js";
import { Button, type ButtonProps } from "./Button.js";
import { useRelevo } from "./Provider.js";

const names = { google: "Google", apple: "Apple", github: "GitHub", gitlab: "GitLab", microsoft: "Microsoft", facebook: "Facebook", linkedin: "LinkedIn", discord: "Discord", slack: "Slack", x: "X" };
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

/** GitHub → GH, Google → Go, Minha empresa → ME: o bastante para não confundir dois serviços. */
function initials(name: string) {
  const heads = name.match(/\p{Lu}|(?<=\s)\p{L}/gu) ?? [];
  return heads.length > 1 ? heads.slice(0, 2).join("").toUpperCase() : name.slice(0, 2);
}

/** Botão de entrar com outra conta. Cuida do texto e do visual; o login em si é do seu serviço de autenticação. */
export const SocialButton = /* @__PURE__ */ forwardRef<HTMLButtonElement, SocialButtonProps>(function SocialButton({ provider, icon, action = "continue", iconOnly, label, fullWidth = !iconOnly, className, ...rest }, ref) {
  const { labels } = useRelevo();
  const name = names[provider as SocialProvider] ?? provider;
  const text = label ?? `${{ continue: labels.continueWith, signin: labels.signInWith, signup: labels.signUpWith }[action]} ${name}`;
  const mark = <span className="rv-social__mark" aria-hidden="true" data-initials={icon ? undefined : initials(name)}>{icon}</span>;
  return (
    <Button ref={ref} fullWidth={fullWidth} aria-label={iconOnly ? text : undefined} {...rest} startIcon={iconOnly ? undefined : mark} endIcon={iconOnly || !fullWidth ? undefined : <span />} className={cx("rv-social", iconOnly && "rv-btn--icon", className)}>
      {iconOnly ? mark : text}
    </Button>
  );
});
