"use client";
import { createContext, forwardRef, useContext, useEffect, useId, useRef, useState, type AnchorHTMLAttributes, type HTMLAttributes, type ReactElement, type ReactNode } from "react";
import { cx, useFloating, useThumb } from "../utils.js";
import { ChevronDownIcon } from "../icons.js";
import { isScriptHref } from "../href.js";
import { Tooltip } from "./Menu.js";

interface NavCtx {
  current?: string;
  horizontal: boolean;
  collapsed: boolean;
  /** Dentro de um painel flutuante, os itens voltam a ser uma lista vertical comum. */
  panel: boolean;
  renderLink?: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => ReactNode;
}
const NavContext = /* @__PURE__ */ createContext<NavCtx>({ horizontal: false, collapsed: false, panel: false });

export interface NavProps extends HTMLAttributes<HTMLElement> {
  /** Nome da navegação para leitores de tela, como “Principal”. */
  "aria-label": string;
  /** Endereço da página atual. O `NavLink` com o mesmo `href` fica marcado. */
  current?: string;
  /**
   * `vertical` para laterais; `horizontal` para o topo da página.
   * @default "vertical"
   */
  orientation?: "vertical" | "horizontal";
  /** Só na vertical: mostra apenas os ícones, com o nome em uma dica. */
  collapsed?: boolean;
  /** Troca todos os `<a>` pelo link do seu roteador. */
  renderLink?: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => ReactNode;
}

/** Navegação do site ou aplicativo, na lateral ou no topo, com seções e grupos. */
export const Nav = /* @__PURE__ */ forwardRef<HTMLElement, NavProps>(function Nav({ current, orientation = "vertical", collapsed = false, renderLink, className, children, ...rest }, ref) {
  const horizontal = orientation === "horizontal";
  const list = useRef<HTMLUListElement>(null);
  useThumb(list, ':scope > li:has([aria-current="page"]) > *', `${orientation}${current}`);
  return (
    <NavContext.Provider value={{ current, horizontal, collapsed: collapsed && !horizontal, panel: false, renderLink }}>
      <nav ref={ref} {...rest} className={cx("rv-nav", `rv-nav--${orientation}`, collapsed && !horizontal && "is-collapsed", className)}>
        <ul ref={list} className="rv-nav__list">
          {horizontal && <li className="rv-thumb" aria-hidden="true" />}
          {children}
        </ul>
      </nav>
    </NavContext.Provider>
  );
});

export interface NavSectionProps extends HTMLAttributes<HTMLLIElement> {
  /** Título da seção. */
  title: string;
}

/** Seção com título, para navegações verticais longas. */
export function NavSection({ title, className, children, ...rest }: NavSectionProps) {
  const id = useId();
  return (
    <li {...rest} title={undefined} className={cx("rv-nav__section", className)}>
      <span id={id} className="rv-nav__title">{title}</span>
      <ul aria-labelledby={id} className="rv-nav__list">{children}</ul>
    </li>
  );
}

export interface NavLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  icon?: ReactNode;
  /** Contagem ou selo à direita. */
  badge?: ReactNode;
  /** Marca como página atual. Sem valor, compara o `href` com o `current` do `Nav`. */
  active?: boolean;
}

/** Um destino da navegação. */
export function NavLink({ icon, badge, active, className, children, ...rest }: NavLinkProps) {
  const nav = useContext(NavContext);
  const on = active ?? (nav.current !== undefined && rest.href === nav.current);
  const slim = nav.collapsed && !nav.panel;
  const props = {
    ...rest,
    "aria-current": on ? ("page" as const) : undefined,
    className: cx("rv-nav__link", className),
    children: (
      <>
        {icon && <span className="rv-nav__icon" aria-hidden="true">{icon}</span>}
        <span className={slim ? "rv-sr" : "rv-nav__text"}>{children}</span>
        {badge !== undefined && <span className="rv-nav__badge">{badge}</span>}
      </>
    ),
  };
  const link = isScriptHref(rest.href) ? <a {...props} href={undefined} /> : nav.renderLink ? nav.renderLink(props) : <a {...props} />;
  return <li>{slim ? <Tooltip placement="right" content={children}>{link as ReactElement<Record<string, unknown>>}</Tooltip> : link}</li>;
}

export interface NavGroupProps {
  /** Nome do grupo. */
  label: ReactNode;
  icon?: ReactNode;
  /** Começa aberto. Um grupo que contém a página atual abre sozinho. */
  defaultOpen?: boolean;
  children: ReactNode;
}

/** Grupo de destinos. Na vertical, abre no lugar; na horizontal ou recolhida, abre em um painel. */
export function NavGroup({ label, icon, defaultOpen = false, children }: NavGroupProps) {
  const nav = useContext(NavContext);
  const flies = (nav.horizontal || nav.collapsed) && !nav.panel;
  const [open, setOpen] = useState(defaultOpen && !flies);
  const item = useRef<HTMLLIElement>(null);
  const id = useId();
  const floating = useFloating(item, flies && open, { placement: nav.collapsed ? "right" : "bottom", onDismiss: () => setOpen(false) });

  useEffect(() => setOpen(!flies && (defaultOpen || !!item.current?.querySelector('[aria-current="page"]'))), [flies, nav.current, defaultOpen]);

  const slim = nav.collapsed && !nav.panel;
  const button = (
    <button type="button" className="rv-nav__link" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
      {icon && <span className="rv-nav__icon" aria-hidden="true">{icon}</span>}
      <span className={slim ? "rv-sr" : "rv-nav__text"}>{label}</span>
      {!slim && <ChevronDownIcon className="rv-nav__chev" />}
    </button>
  );
  const body = <ul className="rv-nav__list">{children}</ul>;
  return (
    <li
      ref={item}
      className="rv-nav__group"
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !flies || !open) return;
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
        item.current?.querySelector("button")?.focus();
      }}
      onBlur={(e) => flies && !e.currentTarget.contains(e.relatedTarget as Node | null) && e.relatedTarget && setOpen(false)}
    >
      {button}
      {flies ? (
        <NavContext.Provider value={{ ...nav, panel: true }}>
          <div ref={floating} id={id} className="rv-pop rv-nav__panel" hidden={!open} onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>{body}</div>
        </NavContext.Provider>
      ) : (
        <div id={id} className="rv-nav__fold" data-open={open || undefined} inert={!open}><div>{body}</div></div>
      )}
    </li>
  );
}
