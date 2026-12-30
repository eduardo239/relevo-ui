import { createElement, forwardRef, useId, type AnchorHTMLAttributes, type HTMLAttributes, type MouseEventHandler, type ReactNode } from "react";
import { cx } from "../cx.js";
import { ChevronRightIcon } from "../icons.js";
import { isScriptHref } from "../href.js";

export interface ListProps extends HTMLAttributes<HTMLUListElement | HTMLOListElement> {
  /**
   * `raised` é uma placa em relevo; `inset`, um rebaixo; `plain` não tem fundo, para usar dentro de um `Card`; `cards` solta cada item em uma peça.
   * @default "raised"
   */
  variant?: "raised" | "inset" | "plain" | "cards";
  /** Marca antes de cada item, para listas de texto. `number` gera uma lista ordenada (`<ol>`). */
  marker?: "dot" | "check" | "number";
  /** Linha entre os itens. Sem valor, aparece em todas, menos com `marker` ou `cards`. */
  dividers?: boolean;
  /** Itens mais baixos, para listas longas. */
  dense?: boolean;
}

/** Lista de itens: arquivos, pessoas, ajustes, passos ou um texto com marcadores. */
export const List = /* @__PURE__ */ forwardRef<HTMLUListElement | HTMLOListElement, ListProps>(function List({ variant = "raised", marker, dividers, dense, className, ...rest }, ref) {
  return createElement(marker === "number" ? "ol" : "ul", {
    ref,
    // O Safari deixa de anunciar a lista quando `list-style` é `none`; o papel explícito resolve.
    role: "list",
    ...rest,
    "data-marker": marker,
    className: cx("rv-rows", `rv-rows--${variant}`, (dividers ?? (!marker && variant !== "cards")) && "rv-rows--lines", dense && "rv-rows--dense", className),
  });
});

export interface ListSectionProps extends Omit<HTMLAttributes<HTMLLIElement>, "title"> {
  /** Título do grupo. */
  title: ReactNode;
}

/** Grupo de itens com título, dentro de uma `List`. */
export function ListSection({ title, className, children, ...rest }: ListSectionProps) {
  const id = useId();
  return (
    <li {...rest} className={cx("rv-rows__section", className)}>
      <span id={id} className="rv-rows__heading">{title}</span>
      <ul role="list" aria-labelledby={id} className="rv-rows__group">{children}</ul>
    </li>
  );
}

export interface ListItemProps extends Omit<HTMLAttributes<HTMLLIElement>, "title" | "onClick"> {
  /** Texto principal. Sem ele, o conteúdo do item faz esse papel. */
  title?: ReactNode;
  /** Texto de apoio, abaixo do título. */
  description?: ReactNode;
  /** Ícone decorativo, em um rebaixo à esquerda. */
  icon?: ReactNode;
  /** Outro elemento à esquerda, no lugar do ícone: `Avatar`, `Checkbox`, miniatura. */
  start?: ReactNode;
  /** Informação curta à direita: data, valor, `Badge`. */
  meta?: ReactNode;
  /** Controle à direita: `Switch`, `IconButton`, `Menu`. Continua independente do clique no item. */
  action?: ReactNode;
  /** Endereço. A linha inteira vira um link. */
  href?: string;
  /** Ação do item. Sem `href`, a linha inteira vira um botão. */
  onClick?: MouseEventHandler<HTMLElement>;
  /** Item atual, como a conversa aberta ao lado. */
  selected?: boolean;
  /** Bloqueia o clique. Use `description` para dizer o motivo. */
  disabled?: boolean;
  /** Seta à direita. Sem valor, aparece nos itens com `href`. */
  chevron?: boolean;
  /** Troca o `<a>` pelo link do seu roteador. */
  renderLink?: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => ReactNode;
}

/** Um item da lista. Com `href` ou `onClick`, a linha inteira é clicável. */
export const ListItem = /* @__PURE__ */ forwardRef<HTMLLIElement, ListItemProps>(function ListItem({ title, description, icon, start, meta, action, href, onClick, selected, disabled: disabledProp, chevron = href !== undefined, renderLink = (p) => <a {...p} />, className, children, ...rest }, ref) {
  const id = useId();
  const text = title ?? children;
  const disabled = disabledProp || isScriptHref(href);
  const main = {
    className: "rv-rows__main",
    "aria-current": selected ? ("true" as const) : undefined,
    "aria-describedby": description ? id : undefined,
    children: text,
  };
  let head: ReactNode;
  if (href !== undefined) head = disabled ? <a {...main} role="link" aria-disabled="true" /> : renderLink({ ...main, href, onClick });
  else if (onClick) head = <button {...main} type="button" disabled={disabled} onClick={onClick} />;
  else head = <div className="rv-rows__text">{text}</div>;
  const clickable = href !== undefined || !!onClick;

  return (
    <li ref={ref} {...rest} className={cx("rv-rows__item", clickable && !disabled && "is-clickable", selected && "is-selected", disabled && "is-disabled", className)}>
      {start ? <span className="rv-rows__start">{start}</span> : icon && <span className="rv-rows__start rv-rows__icon" aria-hidden="true">{icon}</span>}
      <div className="rv-rows__body">
        {head}
        {description && <p id={id} className="rv-rows__desc">{description}</p>}
        {title !== undefined && children}
      </div>
      {meta !== undefined && <span className="rv-rows__meta">{meta}</span>}
      {action && <span className="rv-rows__action">{action}</span>}
      {chevron && !disabled && <ChevronRightIcon className="rv-rows__chev" />}
    </li>
  );
});
