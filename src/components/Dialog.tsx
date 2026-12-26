"use client";
import { useEffect, useId, useRef, type DialogHTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils.js";
import { CloseIcon } from "../icons.js";
import { useRelevo } from "./Provider.js";

export interface DialogProps extends Omit<DialogHTMLAttributes<HTMLDialogElement>, "title" | "open" | "onClose"> {
  open: boolean;
  /** Chamado com Esc, no botão de fechar e ao clicar fora. */
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  /** Botões de decisão. */
  footer?: ReactNode;
  /**
   * Largura máxima.
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /** Impede fechar com Esc ou clicando fora. Use só quando a escolha for obrigatória. */
  persistent?: boolean;
}

function Modal({ open, onClose, persistent, ...props }: DialogProps) {
  // Enquanto a janela sai de cena, continua mostrando o que tinha quando estava aberta.
  const kept = useRef(props);
  if (open) kept.current = props;
  const { title, description, footer, className, children, ...rest } = kept.current;
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  const { labels } = useRelevo();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal ? d.showModal() : d.setAttribute("open", "");
    else if (!open && d.open) d.close ? d.close() : d.removeAttribute("open");
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      aria-describedby={description ? `${id}-d` : undefined}
      {...rest}
      className={cx("rv-dialog", className)}
      onCancel={(e) => {
        if (e.target !== ref.current) return;
        e.preventDefault();
        if (!persistent) onClose();
      }}
      onClose={(e) => e.target === ref.current && open && onClose()}
      onPointerDown={(e) => e.target === ref.current && !persistent && onClose()}
    >
      <div className="rv-dialog__box">
        <header>
          <div>
            <h2 id={id}>{title}</h2>
            {description && <p id={`${id}-d`}>{description}</p>}
          </div>
          {!persistent && <button type="button" className="rv-btn rv-btn--ghost rv-btn--sm rv-btn--icon" aria-label={labels.close} onClick={onClose}><CloseIcon /></button>}
        </header>
        {children && <div className="rv-dialog__body">{children}</div>}
        {footer && <footer>{footer}</footer>}
      </div>
    </dialog>
  );
}

/** Janela modal sobre o `<dialog>` nativo: prende o foco e devolve ao fechar. */
export function Dialog({ size = "md", className, ...rest }: DialogProps) {
  return <Modal {...rest} className={cx(`rv-dialog--${size}`, className)} />;
}

export interface DrawerProps extends Omit<DialogProps, "size"> {
  /**
   * Borda de onde a gaveta sai.
   * @default "right"
   */
  side?: "left" | "right" | "bottom";
}

/** Gaveta lateral, para navegação no celular, filtros e detalhes. */
export function Drawer({ side = "right", className, ...rest }: DrawerProps) {
  return <Modal {...rest} className={cx("rv-drawer", `rv-drawer--${side}`, className)} />;
}
