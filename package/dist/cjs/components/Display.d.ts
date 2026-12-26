import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type DetailsHTMLAttributes, type HTMLAttributes, type ReactNode, type TableHTMLAttributes } from "react";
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
export declare const Card: import("react").ForwardRefExoticComponent<CardProps & import("react").RefAttributes<HTMLDivElement>>;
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
export declare function CardHeader({ title, description, icon, action, level, className, ...rest }: CardHeaderProps): import("react").JSX.Element;
/** Rodapé de um `Card`, com ações alinhadas à direita. */
export declare function CardFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>): import("react").JSX.Element;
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
export declare const MediaCard: import("react").ForwardRefExoticComponent<MediaCardProps & import("react").RefAttributes<HTMLElement>>;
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
export declare const StatCard: import("react").ForwardRefExoticComponent<StatCardProps & import("react").RefAttributes<HTMLDivElement>>;
export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    /** @default "neutral" */
    tone?: Tone;
    /** Mostra um ponto aceso antes do texto. */
    dot?: boolean;
}
/** Selo curto de estado ou contagem. */
export declare function Badge({ tone, dot, className, children, ...rest }: BadgeProps): import("react").JSX.Element;
export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onSelect"> {
    /** Ligado: afunda e mostra a marca. Torna o chip um filtro de liga e desliga. */
    selected?: boolean;
    icon?: ReactNode;
    /** Mostra o botão de remover e avisa quando ele é usado. */
    onRemove?: () => void;
}
/** Filtro ou etiqueta compacta. */
export declare function Chip({ selected, icon, onRemove, className, style, children, disabled, ...rest }: ChipProps): import("react").JSX.Element;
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
export declare function Avatar({ name, src, size, status, className, style, ...rest }: AvatarProps): import("react").JSX.Element;
export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
    /** Quantos mostrar antes de resumir em “+N”. */
    max?: number;
}
/** Avatares sobrepostos. */
export declare function AvatarGroup({ max, className, children, ...rest }: AvatarGroupProps): import("react").JSX.Element;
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
export declare function Table({ caption, header, dense, className, style, children, ...rest }: TableProps): import("react").JSX.Element;
/** Bandeja de seções: o item aberto sobe como uma placa e a tecla dele acende. */
export declare function Accordion({ className, ...rest }: HTMLAttributes<HTMLDivElement>): import("react").JSX.Element;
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
export declare function AccordionItem({ title, icon, defaultOpen, className, children, ...rest }: AccordionItemProps): import("react").JSX.Element;
export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
    icon?: ReactNode;
    title: ReactNode;
    description?: ReactNode;
    /** Próximo passo, em geral um `Button`. */
    action?: ReactNode;
}
/** Diz por que não há nada aqui e qual é o próximo passo. */
export declare function EmptyState({ icon, title, description, action, className, ...rest }: EmptyStateProps): import("react").JSX.Element;
