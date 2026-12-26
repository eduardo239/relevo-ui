"use client";
import { cloneElement, createContext, useContext, useEffect, useId, useRef, useState, type ButtonHTMLAttributes, type KeyboardEvent, type ReactElement, type ReactNode } from "react";
import { cx, useFloating, type Placement } from "../utils.js";

const MenuContext = /* @__PURE__ */ createContext<() => void>(() => {});

export interface MenuProps {
  /** Elemento que abre o menu, em geral um `Button` ou `IconButton`. */
  trigger: ReactElement<Record<string, unknown>>;
  children: ReactNode;
  /** @default "bottom" */
  placement?: Placement;
  /**
   * Borda do gatilho com que o menu alinha.
   * @default "start"
   */
  align?: "start" | "center" | "end";
}

/** Menu de ações que abre a partir de um botão. */
export function Menu({ trigger, children, placement = "bottom", align = "start" }: MenuProps) {
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLSpanElement>(null);
  const id = useId();
  const floating = useFloating(anchor, open, { placement, align, onDismiss: () => setOpen(false) });
  const items = () => Array.from(floating.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not(:disabled)') ?? []);
  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) anchor.current?.querySelector<HTMLElement>("button,a,[tabindex]")?.focus();
  };

  useEffect(() => {
    if (open) items()[0]?.focus();
  }, [open]);

  const onKeyDown = (e: KeyboardEvent) => {
    const all = items();
    const i = all.indexOf(document.activeElement as HTMLElement);
    const go = (n: number) => {
      e.preventDefault();
      all[(n + all.length) % all.length]?.focus();
    };
    if (e.key === "ArrowDown") go(i + 1);
    else if (e.key === "ArrowUp") go(i - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(all.length - 1);
    else if (e.key === "Tab") close();
    else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close();
    } else if (e.key.length === 1) {
      const next = [...all.slice(i + 1), ...all.slice(0, i + 1)].find((el) => el.textContent?.trim().toLowerCase().startsWith(e.key.toLowerCase()));
      next?.focus();
    }
  };

  return (
    <span ref={anchor} className="rv-anchor">
      {cloneElement(trigger, {
        "aria-haspopup": "menu",
        "aria-expanded": open,
        "aria-controls": id,
        onClick: (e: unknown) => {
          (trigger.props.onClick as ((e: unknown) => void) | undefined)?.(e);
          setOpen((o) => !o);
        },
      })}
      <div ref={floating} className="rv-pop" hidden={!open}>
        <div id={id} role="menu" className="rv-list" onKeyDown={onKeyDown}>
          <MenuContext.Provider value={close}>{children}</MenuContext.Provider>
        </div>
      </div>
    </span>
  );
}

export interface MenuItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onSelect"> {
  /** Chamado ao escolher. O menu fecha em seguida. */
  onSelect?: () => void;
  icon?: ReactNode;
  /** Atalho mostrado à direita. */
  shortcut?: string;
  /** Pinta como ação destrutiva. */
  danger?: boolean;
}

/** Uma ação do `Menu`. */
export function MenuItem({ onSelect, icon, shortcut, danger, className, children, ...rest }: MenuItemProps) {
  const close = useContext(MenuContext);
  return (
    <button
      type="button"
      role="menuitem"
      tabIndex={-1}
      {...rest}
      className={cx("rv-item", danger && "rv-item--danger", className)}
      onClick={(e) => {
        rest.onClick?.(e);
        close();
        onSelect?.();
      }}
    >
      {icon}
      <span className="rv-item__text">{children}</span>
      {shortcut && <kbd>{shortcut}</kbd>}
    </button>
  );
}

/** Sulco entre grupos do `Menu`. */
export const MenuSeparator = () => <div role="separator" className="rv-divider rv-divider--horizontal rv-divider--menu" />;

export interface TooltipProps {
  /** Texto curto da dica. */
  content: ReactNode;
  /** Primeira linha, em destaque. */
  title?: ReactNode;
  /** Atalho de teclado mostrado ao lado do texto. */
  shortcut?: string;
  /** Um único elemento focável. */
  children: ReactElement<Record<string, unknown>>;
  /** @default "top" */
  placement?: Placement;
  /**
   * Espera em milissegundos antes de abrir com o cursor.
   * @default 250
   */
  delay?: number;
}

/** Dica curta ao passar o cursor ou focar. Não coloque informação essencial só aqui. */
export function Tooltip({ content, title, shortcut, children, placement = "top", delay = 250 }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLSpanElement>(null);
  const id = useId();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const floating = useFloating(anchor, open, { placement, align: "center" });
  const show = (wait: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), wait);
  };
  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <span
      ref={anchor}
      className="rv-anchor"
      onPointerEnter={(e) => e.pointerType !== "touch" && show(delay)}
      onPointerLeave={hide}
      onFocus={() => show(0)}
      onBlur={hide}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          hide();
        }
      }}
    >
      {cloneElement(children, { "aria-describedby": open ? id : undefined })}
      <div ref={floating} id={id} role="tooltip" className="rv-tip" hidden={!open}>
        {title && <strong>{title}</strong>}
        <span>{content}</span>
        {shortcut && <kbd>{shortcut}</kbd>}
      </div>
    </span>
  );
}
