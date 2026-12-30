"use client";
import { createContext, useContext, useId, useRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type HTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
import { clamp, cx, useControlled, useThumb } from "../utils.js";
import { CheckIcon, ChevronLeftIcon, ChevronRightIcon } from "../icons.js";
import { isScriptHref } from "../href.js";
import { useRelevo } from "./Provider.js";

interface TabsCtx {
  id: string;
  value: string;
  set: (v: string) => void;
  variant: "pill" | "line";
}
const TabsContext = /* @__PURE__ */ createContext<TabsCtx>({ id: "", value: "", set: () => {}, variant: "pill" });

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: string;
  /** Aba aberta no início. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /**
   * `pill` corre dentro de um trilho; `line` acende a linha de baixo.
   * @default "pill"
   */
  variant?: "pill" | "line";
}

/** Alterna entre painéis da mesma página. */
export function Tabs({ value, defaultValue = "", onValueChange, variant = "pill", className, ...rest }: TabsProps) {
  const id = useId();
  const [v, set] = useControlled(value, defaultValue, onValueChange);
  return (
    <TabsContext.Provider value={{ id, value: v, set, variant }}>
      <div {...rest} className={cx("rv-tabs", className)} />
    </TabsContext.Provider>
  );
}

/** Trilho com as abas. Dê um `aria-label` que diga o que elas alternam. */
export function TabList({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const { value, variant } = useContext(TabsContext);
  const list = useRef<HTMLDivElement>(null);
  useThumb(list, '[aria-selected="true"]', value);
  const onKeyDown = (e: KeyboardEvent) => {
    const tabs = Array.from(list.current?.querySelectorAll<HTMLElement>('[role="tab"]:not(:disabled)') ?? []);
    const i = tabs.indexOf(document.activeElement as HTMLElement);
    const n = ({ ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 } as Record<string, number>)[e.key];
    if (n === undefined || i < 0) return;
    e.preventDefault();
    const t = tabs[(n + tabs.length) % tabs.length];
    t?.focus();
    t?.click();
  };
  return (
    <div ref={list} role="tablist" {...rest} onKeyDown={onKeyDown} className={cx(variant === "pill" ? "rv-seg" : "rv-tabline", className)}>
      <span className="rv-thumb" aria-hidden="true" />
      {children}
    </div>
  );
}

export interface TabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Identifica o `TabPanel` de mesmo valor. */
  value: string;
  icon?: ReactNode;
}

/** Uma aba. */
export function Tab({ value, icon, className, children, ...rest }: TabProps) {
  const t = useContext(TabsContext);
  const on = t.value === value;
  return (
    <button type="button" {...rest} role="tab" id={`${t.id}-t-${value}`} aria-selected={on} aria-controls={on ? `${t.id}-p-${value}` : undefined} tabIndex={on ? 0 : -1} className={cx("rv-seg__item", className)} onClick={() => t.set(value)}>
      {icon}
      <span>{children}</span>
    </button>
  );
}

export interface TabPanelProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
}

/** Conteúdo de uma aba. Só é montado quando está aberto. */
export function TabPanel({ value, className, ...rest }: TabPanelProps) {
  const t = useContext(TabsContext);
  if (t.value !== value) return null;
  return <div {...rest} role="tabpanel" id={`${t.id}-p-${value}`} aria-labelledby={`${t.id}-t-${value}`} tabIndex={0} className={cx("rv-tabs__panel", className)} />;
}

export interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
  /** Do nível mais alto até a página atual. O último item não vira link. */
  items: { label: ReactNode; href?: string }[];
  /** Troca o `<a>` pelo link do seu roteador. */
  renderLink?: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => ReactNode;
}

/** Caminho até a página atual. */
export function Breadcrumbs({ items, renderLink = (p) => <a {...p} />, className, ...rest }: BreadcrumbsProps) {
  const { labels } = useRelevo();
  return (
    <nav aria-label={labels.breadcrumbs} {...rest} className={cx("rv-crumbs", className)}>
      <ol>
        {items.map((it, i) => (
          <li key={i}>
            {i > 0 && <ChevronRightIcon />}
            {i === items.length - 1 || !it.href || isScriptHref(it.href) ? <span aria-current={i === items.length - 1 ? "page" : undefined}>{it.label}</span> : renderLink({ href: it.href, children: it.label })}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, "onChange"> {
  /** Total de páginas. */
  count: number;
  /** Página atual, a partir de 1. */
  page?: number;
  /** @default 1 */
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  /**
   * Vizinhos mostrados de cada lado da página atual.
   * @default 1
   */
  siblings?: number;
}

/** Navega por listas longas em páginas. */
export function Pagination({ count, page, defaultPage = 1, onPageChange, siblings = 1, className, ...rest }: PaginationProps) {
  const { labels } = useRelevo();
  const [selected, set] = useControlled(page, defaultPage, onPageChange);
  const total = Number.isSafeInteger(count) && count > 0 ? count : 0;
  const p = clamp(Number.isSafeInteger(selected) ? selected : 1, 1, total || 1);
  const radius = Number.isSafeInteger(siblings) && siblings >= 0 ? siblings : 1;
  // Gera só os botões visíveis. Um único número entre dois botões substitui as reticências.
  const first = Math.max(2, p - radius);
  const last = Math.min(total - 1, p + radius);
  const pages: (number | "gap")[] = [];
  if (total) pages.push(1);
  if (first > 2) pages.push(first === 3 ? 2 : "gap");
  for (let i = first; i <= last; i++) pages.push(i);
  if (last < total - 1) pages.push(last === total - 2 ? total - 1 : "gap");
  if (total > 1) pages.push(total);
  const key = "rv-btn rv-btn--icon rv-btn--sm";
  return (
    <nav aria-label={labels.pagination} {...rest} className={cx("rv-pages", className)}>
      <button type="button" className={`${key} rv-btn--secondary`} aria-label={labels.previous} disabled={p <= 1} onClick={() => set(p - 1)}><ChevronLeftIcon /></button>
      {pages.map((n, i) =>
        n === "gap" ? (
          <span key={`g${i}`} aria-hidden="true">…</span>
        ) : (
          <button key={n} type="button" className={cx(key, n === p ? "rv-btn--primary" : "rv-btn--ghost")} aria-label={`${labels.page} ${n}`} aria-current={n === p ? "page" : undefined} onClick={() => set(n)}>{n}</button>
        ),
      )}
      <button type="button" className={`${key} rv-btn--secondary`} aria-label={labels.next} disabled={p >= total} onClick={() => set(p + 1)}><ChevronRightIcon /></button>
    </nav>
  );
}

export interface StepperProps extends HTMLAttributes<HTMLOListElement> {
  steps: { label: ReactNode; description?: ReactNode }[];
  /** Índice da etapa atual, a partir de 0. Igual ao total quando tudo terminou. */
  active: number;
}

/** Mostra em que etapa de um processo a pessoa está. */
export function Stepper({ steps, active, className, ...rest }: StepperProps) {
  // Só anima depois da primeira mudança, para a página não abrir se mexendo.
  const was = useRef(active);
  const move = useRef<"next" | "prev">(undefined);
  if (active !== was.current) {
    move.current = active > was.current ? "next" : "prev";
    was.current = active;
  }
  return (
    <ol {...rest} data-step={move.current} className={cx("rv-steps", className)}>
      {steps.map((s, i) => (
        <li key={i} className={i < active ? "is-done" : i === active ? "is-now" : undefined} aria-current={i === active ? "step" : undefined}>
          <i>{i < active ? <CheckIcon strokeWidth={3} /> : i + 1}</i>
          <span>
            {s.label}
            {s.description && <small>{s.description}</small>}
          </span>
        </li>
      ))}
    </ol>
  );
}

export interface DockProps extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  /** Nome da navegação para leitores de tela. */
  "aria-label": string;
  items: { value: string; label: string; icon: ReactNode; badge?: ReactNode }[];
  value?: string;
  /** Sem valor inicial, começa no primeiro item. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Mostra os nomes abaixo dos ícones. */
  showLabels?: boolean;
}

/** Barra de navegação inferior de aplicativo. */
export function Dock({ items, value, defaultValue, onValueChange, showLabels, className, ...rest }: DockProps) {
  const [v, set] = useControlled(value, defaultValue ?? items[0]?.value ?? "", onValueChange);
  const list = useRef<HTMLElement>(null);
  useThumb(list, '[aria-current="page"]', v);
  return (
    <nav ref={list} {...rest} className={cx("rv-dock", className)}>
      <span className="rv-thumb" aria-hidden="true" />
      {items.map((it) => (
        <button key={it.value} type="button" aria-current={it.value === v ? "page" : undefined} onClick={() => set(it.value)}>
          <span className="rv-dock__icon">
            {it.icon}
            {it.badge !== undefined && <span className="rv-dock__badge">{it.badge}</span>}
          </span>
          {showLabels ? <small>{it.label}</small> : <span className="rv-sr">{it.label}</span>}
        </button>
      ))}
    </nav>
  );
}
