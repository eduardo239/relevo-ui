"use client";
import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils.js";
import { ExternalIcon } from "../icons.js";
import { externalRel, isScriptHref } from "../href.js";
import { useRelevo } from "./Provider.js";

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /**
   * `inline` vive no meio do texto e é sempre sublinhado; `standalone` fica sozinho e sublinha com o cursor; `subtle` usa a cor do texto.
   * @default "inline"
   */
  variant?: "inline" | "standalone" | "subtle";
  /** Abre em nova aba, com ícone e aviso para leitores de tela. Mantém `noopener noreferrer` mesmo com `rel` personalizado. */
  external?: boolean;
  /** Ícone antes do texto. */
  startIcon?: ReactNode;
  /** Ícone depois do texto. Desliza com o cursor. */
  endIcon?: ReactNode;
  /** Troca o `<a>` pelo link do seu roteador. */
  renderLink?: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => ReactNode;
}

/** Link de texto. Para ações, use `Button`; para um link com cara de botão, `buttonClass()`. */
export const Link = /* @__PURE__ */ forwardRef<HTMLAnchorElement, LinkProps>(function Link({ variant = "inline", external, startIcon, endIcon, renderLink, className, children, ...rest }, ref) {
  const { labels } = useRelevo();
  const props = {
    ...(external ? { target: "_blank" } : null),
    ...rest,
    ...(external ? { rel: externalRel(rest.rel) } : null),
    className: cx("rv-link", `rv-link--${variant}`, className),
    children: (
      <>
        {startIcon && <span aria-hidden="true" className="rv-link__icon">{startIcon}</span>}
        <span className="rv-link__text">{children}</span>
        {endIcon && <span aria-hidden="true" className="rv-link__icon rv-link__icon--end">{endIcon}</span>}
        {external && <><ExternalIcon className="rv-link__ext" /><span className="rv-sr"> ({labels.newTab})</span></>}
      </>
    ),
  };
  if (isScriptHref(rest.href)) return <a ref={ref} {...props} href={undefined} />;
  return renderLink ? <>{renderLink(props)}</> : <a ref={ref} {...props} />;
});
