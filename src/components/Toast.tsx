"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { cx } from "../utils.js";
import { CloseIcon } from "../icons.js";
import { toneIcon, type AlertTone } from "./Feedback.js";
import { useRelevo } from "./Provider.js";

export interface ToastOptions {
  title: string;
  description?: string;
  /** @default "success" */
  tone?: AlertTone;
  /**
   * Tempo na tela em milissegundos. `0` deixa até a pessoa fechar.
   * @default 5000
   */
  duration?: number;
  /** Uma ação, como desfazer. */
  action?: { label: string; onClick: () => void };
}
interface Item extends ToastOptions {
  id: number;
  leaving?: boolean;
}
/** Tempo da saída, em milissegundos. Acompanha `.rv-toast-slot` no CSS. */
const EXIT = 300;
interface ToastApi {
  /** Mostra uma notificação e devolve o id. */
  toast: (options: ToastOptions) => number;
  dismiss: (id: number) => void;
}

const ToastContext = /* @__PURE__ */ createContext<ToastApi | null>(null);

/** Dispara notificações. Precisa estar dentro de `RelevoProvider`. */
export function useToast(): ToastApi {
  const api = useContext(ToastContext);
  if (!api) throw new Error("relevo-ui: useToast precisa estar dentro de <RelevoProvider>.");
  return api;
}

function ToastCard({ item, newest, dismiss, remove }: { item: Item; newest: boolean; dismiss: (id: number) => void; remove: (id: number) => void }) {
  const { labels } = useRelevo();
  const [hold, setHold] = useState(false);
  const { id, tone = "success", duration = 5000, leaving } = item;
  useEffect(() => {
    if (leaving) {
      const t = setTimeout(() => remove(id), EXIT);
      return () => clearTimeout(t);
    }
    if (!duration || hold) return;
    const t = setTimeout(() => dismiss(id), duration);
    return () => clearTimeout(t);
  }, [id, duration, hold, leaving, dismiss, remove]);
  return (
    <div className="rv-toast-slot" data-state={leaving ? "out" : newest ? "in" : undefined}><div>
    <div className={cx("rv-toast", `rv-tone--${tone}`)} onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <span className="rv-alert__icon">{toneIcon[tone]}</span>
      <div className="rv-alert__body">
        <strong>{item.title}</strong>
        {item.description && <div>{item.description}</div>}
      </div>
      {item.action && (
        <button
          type="button"
          className="rv-toast__act"
          onClick={() => {
            item.action!.onClick();
            dismiss(id);
          }}
        >
          {item.action.label}
        </button>
      )}
      <button type="button" className="rv-alert__x" aria-label={labels.close} onClick={() => dismiss(id)}><CloseIcon /></button>
    </div>
    </div></div>
  );
}

/** Incluído no `RelevoProvider`; você não precisa montar. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const { labels } = useRelevo();
  const [items, setItems] = useState<Item[]>([]);
  const next = useRef(1);
  const box = useRef<HTMLDivElement>(null);
  const [news, setNews] = useState<Item | null>(null);
  const remove = useCallback((id: number) => setItems((l) => l.filter((t) => t.id !== id)), []);
  const dismiss = useCallback((id: number) => setItems((l) => l.map((t) => (t.id === id ? { ...t, leaving: true } : t))), []);
  const toast = useCallback((o: ToastOptions) => {
    const item = { ...o, id: next.current++ };
    setNews(item);
    setItems((l) => {
      const extra = l.filter((t) => !t.leaving).length - 3;
      let n = 0;
      return [...l.map((t) => (!t.leaving && n++ < extra ? { ...t, leaving: true } : t)), item];
    });
    return item.id;
  }, []);
  const empty = !items.length;

  useEffect(() => {
    const el = box.current;
    if (!el?.showPopover) return;
    try {
      el.setAttribute("popover", "manual");
      const shown = el.matches(":popover-open");
      if (empty) return void (shown && el.hidePopover());
      // Com um Dialog aberto, sobe de novo ao topo do top layer para aparecer acima dele.
      if (shown && document.querySelector("dialog:modal")) el.hidePopover();
      if (!el.matches(":popover-open")) el.showPopover();
    } catch {
      /* navegador sem Popover API: o z-index resolve */
    }
  }, [news?.id, empty]);

  const say = news && <span key={news.id}>{[news.title, news.description].filter(Boolean).join(". ")}</span>;
  const urgent = news?.tone === "danger" || news?.tone === "warning";
  return (
    <ToastContext.Provider value={useMemo(() => ({ toast, dismiss }), [toast, dismiss])}>
      {children}
      <span role="status" className="rv-sr">{!urgent && say}</span>
      <span role="alert" className="rv-sr">{urgent && say}</span>
      <div ref={box} role="region" aria-label={labels.notifications} className="rv-toasts" hidden={empty}>
        {items.map((t) => <ToastCard key={t.id} item={t} newest={t.id === news?.id} dismiss={dismiss} remove={remove} />)}
      </div>
    </ToastContext.Provider>
  );
}
