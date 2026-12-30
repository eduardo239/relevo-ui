"use client";
import { Children, forwardRef, useId, useState, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type CSSProperties, type DetailsHTMLAttributes, type HTMLAttributes, type ReactNode, type TableHTMLAttributes } from "react";
import { cx } from "../utils.js";
import { CheckIcon, CloseIcon, MinusIcon, TrendDownIcon, TrendUpIcon } from "../icons.js";
import { isScriptHref } from "../href.js";
import { useRelevo } from "./Provider.js";

export type Tone = "neutral" | "primary" | "success" | "warning" | "danger" | "info";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Altura do relevo, de 1 a 5.
   * @default 2
   */
  level?: 1 | 2 | 3 | 4 | 5;
  /** Mostra folhas empilhadas atrás, para representar uma coleção. */
  stacked?: boolean;
  /** Sobe ao passar o cursor e afunda ao clicar. Coloque um link ou botão de verdade dentro. */
  interactive?: boolean;
}

/** Placa de conteúdo em relevo. */
export const Card = /* @__PURE__ */ forwardRef<HTMLDivElement, CardProps>(function Card({ level = 2, stacked, interactive, className, ...rest }, ref) {
  return <div ref={ref} {...rest} data-level={level} className={cx("rv-surface rv-surface--raised rv-r-card rv-card", stacked && "rv-card--stacked", interactive && "rv-card--hover", className)} />;
});

export interface CardHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  description?: ReactNode;
  /** Ícone ou imagem à esquerda, dentro de um nicho. */
  icon?: ReactNode;
  /** Botões ou selo à direita. */
  action?: ReactNode;
  /**
   * Nível do título (h2 a h6).
   * @default 3
   */
  level?: 2 | 3 | 4 | 5 | 6;
}

/** Título, descrição, ícone e ação de um `Card`. */
export function CardHeader({ title, description, icon, action, level = 3, className, ...rest }: CardHeaderProps) {
  const H = `h${level}` as "h3";
  return (
    <div {...rest} className={cx("rv-card__head", className)}>
      {icon && <span className="rv-card__icon">{icon}</span>}
      <div>
        <H>{title}</H>
        {description && <p>{description}</p>}
      </div>
      {action && <div className="rv-card__action">{action}</div>}
    </div>
  );
}

/** Rodapé de um `Card`, com ações alinhadas à direita. */
export function CardFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div {...rest} className={cx("rv-card__foot", className)} />;
}

export interface MediaCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** `<img>`, `<video>`, mapa ou qualquer elemento. Preenche a moldura inteira. */
  media: ReactNode;
  title: ReactNode;
  /** Linha curta de apoio, acima do título. */
  meta?: ReactNode;
  description?: ReactNode;
  /** Selo ou botão sobre a imagem, no canto superior esquerdo. */
  badge?: ReactNode;
  /** Linha final, com as pontas alinhadas: preço de um lado, botão do outro. */
  footer?: ReactNode;
  /**
   * `vertical` põe a imagem em cima. `horizontal` põe ao lado e volta para cima quando falta espaço.
   * @default "vertical"
   */
  orientation?: "vertical" | "horizontal";
  /** Torna o cartão inteiro clicável. Botões no rodapé continuam funcionando. */
  href?: string;
  /** Troca o `<a>` pelo link do seu roteador. */
  renderLink?: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => ReactNode;
  /**
   * Altura do relevo, de 1 a 5.
   * @default 2
   */
  level?: 1 | 2 | 3 | 4 | 5;
  /**
   * Nível do título (h2 a h6).
   * @default 3
   */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

/** Cartão com imagem embutida em uma moldura escavada, para produtos, lugares e notícias. */
export const MediaCard = /* @__PURE__ */ forwardRef<HTMLElement, MediaCardProps>(function MediaCard({ media, title, meta, description, badge, footer, orientation = "vertical", href: destination, renderLink = (p) => <a {...p} />, level = 2, headingLevel = 3, className, children, ...rest }, ref) {
  const href = isScriptHref(destination) ? undefined : destination;
  const H = `h${headingLevel}` as "h3";
  return (
    <article ref={ref} {...rest} data-level={level} className={cx("rv-surface rv-surface--raised rv-r-card rv-card rv-mcard", `rv-mcard--${orientation}`, href && "rv-card--hover", className)}>
      <div className="rv-mcard__media">{media}</div>
      {badge && <div className="rv-mcard__badge">{badge}</div>}
      <div className="rv-mcard__body">
        {meta && <p className="rv-mcard__meta">{meta}</p>}
        <H>{href ? renderLink({ href, children: title }) : title}</H>
        {description && <p>{description}</p>}
        {children}
        {footer && <div className="rv-mcard__foot">{footer}</div>}
      </div>
    </article>
  );
});

export interface StatPoint {
  /** Nome do ponto, como o mês. */
  label: string;
  value: number;
}

export interface StatCardProps extends HTMLAttributes<HTMLDivElement> {
  /** O que o número mede. */
  label: string;
  /** Valor já formatado, em destaque. */
  value: ReactNode;
  icon?: ReactNode;
  /** Variação já formatada, como `+12,4%`. */
  change?: string;
  /**
   * Direção da seta da variação.
   * @default "flat"
   */
  trend?: "up" | "down" | "flat";
  /** Subir é ruim, como em custos e atrasos. Inverte verde e vermelho. */
  invert?: boolean;
  /** Com o que a variação se compara. */
  hint?: ReactNode;
  /** Pontos do minigráfico, do mais antigo ao mais novo. Precisa de pelo menos dois. */
  data?: StatPoint[];
  /** Formata os valores do minigráfico ao passar o cursor. */
  format?: (value: number) => string;
  /**
   * Altura do relevo, de 1 a 5.
   * @default 2
   */
  level?: 1 | 2 | 3 | 4 | 5;
}

/** Indicador em destaque, com variação e minigráfico em um visor escavado. */
export const StatCard = /* @__PURE__ */ forwardRef<HTMLDivElement, StatCardProps>(function StatCard({ label, value, icon, change, trend = "flat", invert, hint, data, format = String, level = 2, className, children, ...rest }, ref) {
  const id = useId();
  const tone = trend === "flat" ? "neutral" : (trend === "up") !== !!invert ? "success" : "danger";
  return (
    <div ref={ref} role="group" aria-labelledby={id} {...rest} data-level={level} className={cx("rv-surface rv-surface--raised rv-r-card rv-card rv-stat", className)}>
      <div className="rv-stat__top">
        <span id={id}>{label}</span>
        {icon && <span className="rv-card__icon">{icon}</span>}
      </div>
      <strong className="rv-stat__value">{value}</strong>
      {(change || hint) && (
        <div className="rv-stat__delta">
          {change && (
            <Badge tone={tone}>
              {trend === "up" ? <TrendUpIcon /> : trend === "down" ? <TrendDownIcon /> : <MinusIcon />}
              {change}
            </Badge>
          )}
          {hint && <span>{hint}</span>}
        </div>
      )}
      {data && data.length > 1 && <Spark data={data} format={format} />}
      {children}
    </div>
  );
});

function Spark({ data, format }: { data: StatPoint[]; format: (v: number) => string }) {
  const [at, setAt] = useState<number | null>(null);
  const grad = useId();
  const values = data.map((d) => d.value);
  const min = Math.min(...values);
  const span = Math.max(...values) - min || 1;
  const last = data.length - 1;
  const x = (i: number) => (i / last) * 100;
  const y = (v: number) => 88 - ((v - min) / span) * 76;
  const line = data.map((d, i) => `${x(i).toFixed(2)},${y(d.value).toFixed(2)}`).join(" L");
  const on = at ?? last;
  const point = data[on]!;
  return (
    <div className="rv-spark">
      <div className="rv-spark__well" aria-hidden="true">
        <div
          className="rv-spark__plot"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setAt(Math.min(last, Math.max(0, Math.round(((e.clientX - r.left) / r.width) * last))));
          }}
          onPointerLeave={() => setAt(null)}
        >
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id={grad} x2="0" y2="1">
                <stop className="rv-spark__fill" />
                <stop className="rv-spark__fade" offset="1" />
              </linearGradient>
            </defs>
            <path d={`M${line} L100,100 L0,100Z`} fill={`url(#${grad})`} />
            <path className="rv-spark__line" d={`M${line}`} />
          </svg>
          {at !== null && <i className="rv-spark__cross" style={{ left: `${x(on)}%` }} />}
          <i className="rv-spark__dot" style={{ left: `${x(on)}%`, top: `${y(point.value)}%` }} />
        </div>
      </div>
      <div className="rv-spark__cap" aria-hidden="true">
        {at === null ? <><span>{data[0]!.label}</span><span>{data[last]!.label}</span></> : <span>{point.label}: <b>{format(point.value)}</b></span>}
      </div>
      <span className="rv-sr">{data.map((d) => `${d.label}: ${format(d.value)}`).join("; ")}</span>
    </div>
  );
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** @default "neutral" */
  tone?: Tone;
  /** Mostra um ponto aceso antes do texto. */
  dot?: boolean;
}

/** Selo curto de estado ou contagem. */
export function Badge({ tone = "neutral", dot, className, children, ...rest }: BadgeProps) {
  return (
    <span {...rest} className={cx("rv-badge", `rv-tone--${tone}`, className)}>
      {dot && <i aria-hidden="true" />}
      {children}
    </span>
  );
}

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onSelect"> {
  /** Ligado: afunda e mostra a marca. Torna o chip um filtro de liga e desliga. */
  selected?: boolean;
  icon?: ReactNode;
  /** Mostra o botão de remover e avisa quando ele é usado. */
  onRemove?: () => void;
}

/** Filtro ou etiqueta compacta. */
export function Chip({ selected, icon, onRemove, className, style, children, disabled, ...rest }: ChipProps) {
  const { labels } = useRelevo();
  const cls = cx("rv-chip", selected && "is-on", className);
  if (onRemove) {
    return (
      <span className={cx(cls, disabled && "is-disabled")} style={style}>
        {icon}
        <span>{children}</span>
        <button type="button" disabled={disabled} className="rv-chip__x" aria-label={`${labels.remove} ${typeof children === "string" ? children : ""}`.trim()} onClick={onRemove}><CloseIcon /></button>
      </span>
    );
  }
  return (
    <button type="button" {...rest} style={style} disabled={disabled} aria-pressed={selected} className={cls}>
      {selected ? <CheckIcon /> : icon}
      <span>{children}</span>
    </button>
  );
}

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Nome completo. Gera as iniciais e o texto alternativo. */
  name: string;
  src?: string;
  /**
   * Diâmetro em pixels.
   * @default 44
   */
  size?: number;
  /** Ponto de presença. */
  status?: "online" | "busy" | "away";
}

/** Foto ou iniciais de uma pessoa. */
export function Avatar({ name, src, size = 44, status, className, style, ...rest }: AvatarProps) {
  const [broken, setBroken] = useState(false);
  const words = name.trim().split(/\s+/);
  const initials = ((words[0]?.[0] ?? "") + (words.length > 1 ? words.at(-1)![0] : "")).toUpperCase();
  return (
    <span role="img" aria-label={name} {...rest} className={cx("rv-avatar", className)} style={{ "--size": `${size}px`, ...style } as CSSProperties}>
      {src && !broken ? <img src={src} alt="" onError={() => setBroken(true)} /> : <span aria-hidden="true">{initials}</span>}
      {status && <i className={`rv-avatar__dot rv-avatar__dot--${status}`} aria-hidden="true" />}
    </span>
  );
}

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Quantos mostrar antes de resumir em “+N”. */
  max?: number;
}

/** Avatares sobrepostos. */
export function AvatarGroup({ max, className, children, ...rest }: AvatarGroupProps) {
  const all = Children.toArray(children);
  const shown = max ? all.slice(0, max) : all;
  const more = all.length - shown.length;
  return (
    <div {...rest} className={cx("rv-avatars", className)}>
      {shown}
      {more > 0 && <span className="rv-avatar" style={{ "--size": "44px" } as CSSProperties}><span>+{more}</span></span>}
    </div>
  );
}

export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  /** Título da tabela, visível acima dela. */
  caption?: ReactNode;
  /**
   * Cor do cabeçalho.
   * @default "neutral"
   */
  header?: "neutral" | "primary";
  /** Linhas mais baixas. */
  dense?: boolean;
}

/** Estiliza uma `<table>` comum: escreva `thead`, `tbody`, `tr` e `td` dentro. Rola na horizontal quando não couber. */
export function Table({ caption, header = "neutral", dense, className, style, children, ...rest }: TableProps) {
  return (
    <div className={cx("rv-table", `rv-table--${header}`, dense && "rv-table--dense", className)} style={style}>
      <div className="rv-table__scroll" tabIndex={0} role="region" aria-label={typeof caption === "string" ? caption : rest["aria-label"]}>
        <table {...rest}>
          {caption && <caption>{caption}</caption>}
          {children}
        </table>
      </div>
    </div>
  );
}

/** Bandeja de seções: o item aberto sobe como uma placa e a tecla dele acende. */
export function Accordion({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div {...rest} className={cx("rv-accordion", className)} />;
}

export interface AccordionItemProps extends Omit<DetailsHTMLAttributes<HTMLDetailsElement>, "title"> {
  /** Texto do cabeçalho clicável. */
  title: ReactNode;
  /** Ícone antes do título. */
  icon?: ReactNode;
  /** Começa aberto. */
  defaultOpen?: boolean;
  /** Itens com o mesmo `name` abrem um de cada vez. */
  name?: string;
}

/** Seção que abre e fecha. É um `<details>` nativo: funciona até sem JavaScript. */
export function AccordionItem({ title, icon, defaultOpen, className, children, ...rest }: AccordionItemProps) {
  return (
    <details open={defaultOpen} {...rest} className={cx("rv-acc", className)}>
      <summary>
        {icon && <span className="rv-acc__icon">{icon}</span>}
        <span className="rv-acc__title">{title}</span>
        <span className="rv-acc__key" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round">
            <path d="M6 12h12" />
            <path d="M12 6v12" />
          </svg>
        </span>
      </summary>
      <div className="rv-acc__body">{children}</div>
    </details>
  );
}

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Próximo passo, em geral um `Button`. */
  action?: ReactNode;
}

/** Diz por que não há nada aqui e qual é o próximo passo. */
export function EmptyState({ icon, title, description, action, className, ...rest }: EmptyStateProps) {
  return (
    <div {...rest} className={cx("rv-empty", className)}>
      {icon && <span className="rv-empty__icon">{icon}</span>}
      <strong>{title}</strong>
      {description && <p>{description}</p>}
      {action}
    </div>
  );
}
