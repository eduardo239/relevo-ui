import { type CSSProperties, type ElementType, type HTMLAttributes, type ReactNode } from "react";
import { type Breakpoint, type Responsive } from "../responsive.js";
export interface SurfaceProps extends HTMLAttributes<HTMLElement> {
    /**
     * Elemento HTML renderizado.
     * @default "div"
     */
    as?: ElementType;
    /**
     * `raised` salta da página, `flat` fica no plano e `pressed` é escavado.
     * @default "raised"
     */
    variant?: "raised" | "flat" | "pressed";
    /**
     * Altura do relevo, de 1 (rente) a 5 (flutuando).
     * @default 2
     */
    level?: 1 | 2 | 3 | 4 | 5;
    /**
     * Arredondamento.
     * @default "card"
     */
    radius?: "none" | "small" | "control" | "card" | "full";
    /** Espaço interno, em passos de 4px (ou qualquer valor CSS). */
    padding?: number | string;
}
/** O bloco de construção: qualquer pedaço do material, em relevo, plano ou escavado. */
export declare const Surface: import("react").ForwardRefExoticComponent<SurfaceProps & import("react").RefAttributes<HTMLElement>>;
export type LayoutAlign = "start" | "center" | "end" | "stretch" | "baseline";
export type LayoutJustify = "start" | "center" | "end" | "stretch" | "between" | "around" | "evenly";
type Direction = "row" | "column" | "row-reverse" | "column-reverse";
export interface StackProps extends HTMLAttributes<HTMLDivElement> {
    /**
     * Direção dos itens. Aceita um valor por faixa.
     * @default "column"
     */
    direction?: Responsive<"row" | "column">;
    /**
     * Espaço entre itens, em passos de 4px (ou qualquer valor CSS).
     * @default 4
     */
    gap?: Responsive<number | string>;
    align?: CSSProperties["alignItems"];
    justify?: CSSProperties["justifyContent"];
    /** Quebra linha quando não couber. */
    wrap?: boolean;
}
/** Empilha itens em linha ou coluna com espaçamento uniforme. */
export declare const Stack: import("react").ForwardRefExoticComponent<StackProps & import("react").RefAttributes<HTMLDivElement>>;
export interface FlexProps extends HTMLAttributes<HTMLElement> {
    /**
     * Elemento HTML renderizado.
     * @default "div"
     */
    as?: ElementType;
    /**
     * Direção dos itens. Aceita um valor por faixa.
     * @default "row"
     */
    direction?: Responsive<Direction>;
    /**
     * O que fazer quando não couber em uma linha.
     * @default "nowrap"
     */
    wrap?: Responsive<"nowrap" | "wrap" | "wrap-reverse">;
    /** Distribuição no sentido da direção. */
    justify?: Responsive<LayoutJustify>;
    /** Alinhamento no sentido oposto ao da direção. */
    align?: Responsive<LayoutAlign>;
    /**
     * Espaço entre itens, em passos de 4px (ou qualquer valor CSS).
     * @default 4
     */
    gap?: Responsive<number | string>;
    /** Todos os itens dividem o espaço por igual. */
    equal?: boolean;
    /** Ocupa só o espaço do conteúdo. */
    inline?: boolean;
}
/** Linha ou coluna flexível, com controle de direção, quebra, distribuição e alinhamento. */
export declare const Flex: import("react").ForwardRefExoticComponent<FlexProps & import("react").RefAttributes<HTMLElement>>;
export interface FlexItemProps extends HTMLAttributes<HTMLElement> {
    /**
     * Elemento HTML renderizado.
     * @default "div"
     */
    as?: ElementType;
    /** Quanto cresce para ocupar a sobra. `true` equivale a 1. */
    grow?: boolean | number;
    /**
     * Quanto encolhe quando falta espaço. `false` impede.
     * @default true
     */
    shrink?: boolean | number;
    /** Tamanho de partida: pixels, ou qualquer valor CSS, como `"40%"`. */
    basis?: number | string;
    /** Posição na ordem visual. O leitor de tela segue a ordem do código. */
    order?: Responsive<number>;
    /** Alinhamento só deste item. */
    align?: LayoutAlign;
}
/** Item de `Flex` com regras próprias de crescer, encolher e ordem. */
export declare const FlexItem: import("react").ForwardRefExoticComponent<FlexItemProps & import("react").RefAttributes<HTMLElement>>;
export interface GridProps extends HTMLAttributes<HTMLElement> {
    /**
     * Elemento HTML renderizado.
     * @default "div"
     */
    as?: ElementType;
    /**
     * Quantas colunas iguais, ou um modelo CSS como `"2fr 1fr"`. Aceita um valor por faixa. Com `minColumn`, um número vira o máximo.
     * @default 1
     */
    columns?: Responsive<number | string>;
    /** Largura mínima de cada coluna, em pixels. A grade decide sozinha quantas cabem. */
    minColumn?: number | string;
    /**
     * Espaço entre itens, em passos de 4px (ou qualquer valor CSS).
     * @default 4
     */
    gap?: Responsive<number | string>;
    /** Espaço só entre linhas. */
    rowGap?: number | string;
    /** Espaço só entre colunas. */
    columnGap?: number | string;
    /** Linhas fixas: quantidade ou modelo CSS. Necessário com `flow="column"`. */
    rows?: number | string;
    /**
     * Ordem de preenchimento. `dense` tapa buracos deixados por itens largos.
     * @default "row"
     */
    flow?: "row" | "column" | "dense";
    /** Alinhamento vertical dos itens na célula. */
    align?: Responsive<LayoutAlign>;
    /** Alinhamento horizontal dos itens na célula. */
    justify?: Responsive<Exclude<LayoutAlign, "baseline">>;
}
/** Grade de colunas: fixas, por faixa de tela ou calculadas pelo espaço disponível. */
export declare const Grid: import("react").ForwardRefExoticComponent<GridProps & import("react").RefAttributes<HTMLElement>>;
export interface GridItemProps extends HTMLAttributes<HTMLElement> {
    /**
     * Elemento HTML renderizado.
     * @default "div"
     */
    as?: ElementType;
    /** Quantas colunas ocupa; `"full"` ocupa todas. Aceita um valor por faixa. */
    span?: Responsive<number | "full">;
    /** Quantas linhas ocupa. */
    rowSpan?: number;
    /** Coluna em que começa, a partir de 1. */
    start?: Responsive<number>;
    /** Posição na ordem visual. O leitor de tela segue a ordem do código. */
    order?: Responsive<number>;
    /** Alinhamento vertical só deste item. */
    align?: LayoutAlign;
    /** Alinhamento horizontal só deste item. */
    justify?: Exclude<LayoutAlign, "baseline">;
}
/** Item de `Grid` que ocupa mais de uma coluna ou linha. */
export declare const GridItem: import("react").ForwardRefExoticComponent<GridItemProps & import("react").RefAttributes<HTMLElement>>;
declare const widths: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
};
export interface ContainerProps extends HTMLAttributes<HTMLElement> {
    /**
     * Elemento HTML renderizado.
     * @default "div"
     */
    as?: ElementType;
    /**
     * Largura máxima: `sm` 640, `md` 860, `lg` 1120, `xl` 1360, `full` sem limite, ou um número em pixels.
     * @default "lg"
     */
    size?: keyof typeof widths | number;
    /**
     * Margem lateral mínima, em passos de 4px.
     * @default 4
     */
    gutter?: number | string;
}
/** Centraliza o conteúdo e limita a largura. */
export declare const Container: import("react").ForwardRefExoticComponent<ContainerProps & import("react").RefAttributes<HTMLElement>>;
export interface ShowProps {
    /** Mostra desta faixa para cima. */
    above?: Exclude<Breakpoint, "base">;
    /** Mostra só abaixo desta faixa. */
    below?: Exclude<Breakpoint, "base">;
    children: ReactNode;
}
/** Mostra ou esconde um trecho conforme a largura da tela, sem JavaScript. */
export declare const Show: ({ above, below, children }: ShowProps) => import("react").JSX.Element;
export interface DividerProps extends HTMLAttributes<HTMLElement> {
    /** Texto, ícone ou selo no meio da linha. */
    label?: ReactNode;
    /**
     * Onde fica o `label`.
     * @default "center"
     */
    labelAlign?: "start" | "center" | "end";
    /**
     * Orientação da linha. Na vertical, ela acompanha a altura do grupo.
     * @default "horizontal"
     */
    orientation?: "horizontal" | "vertical";
    /**
     * `groove` é um sulco entalhado, `line` é um fio simples e `dashed` é tracejado.
     * @default "groove"
     */
    variant?: "groove" | "line" | "dashed";
    /** Margem antes e depois, em passos de 4px. */
    spacing?: number;
}
/** Linha que separa grupos, com ou sem texto. */
export declare function Divider({ label, labelAlign, orientation, variant, spacing, className, style, ...rest }: DividerProps): import("react").JSX.Element;
export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
    /**
     * Nível semântico (h1 a h6).
     * @default 2
     */
    level?: 1 | 2 | 3 | 4 | 5 | 6;
    /** Tamanho visual. Sem ele, acompanha o nível. */
    size?: "display" | "xl" | "lg" | "md" | "sm";
}
/** Título com a escala tipográfica do tema. */
export declare function Heading({ level, size, className, ...rest }: HeadingProps): import("react").DetailedReactHTMLElement<{
    children?: ReactNode | undefined;
    dangerouslySetInnerHTML?: {
        __html: string | TrustedHTML;
    } | undefined;
    onCopy?: import("react").ClipboardEventHandler<HTMLHeadingElement> | undefined;
    onCopyCapture?: import("react").ClipboardEventHandler<HTMLHeadingElement> | undefined;
    onCut?: import("react").ClipboardEventHandler<HTMLHeadingElement> | undefined;
    onCutCapture?: import("react").ClipboardEventHandler<HTMLHeadingElement> | undefined;
    onPaste?: import("react").ClipboardEventHandler<HTMLHeadingElement> | undefined;
    onPasteCapture?: import("react").ClipboardEventHandler<HTMLHeadingElement> | undefined;
    onCompositionEnd?: import("react").CompositionEventHandler<HTMLHeadingElement> | undefined;
    onCompositionEndCapture?: import("react").CompositionEventHandler<HTMLHeadingElement> | undefined;
    onCompositionStart?: import("react").CompositionEventHandler<HTMLHeadingElement> | undefined;
    onCompositionStartCapture?: import("react").CompositionEventHandler<HTMLHeadingElement> | undefined;
    onCompositionUpdate?: import("react").CompositionEventHandler<HTMLHeadingElement> | undefined;
    onCompositionUpdateCapture?: import("react").CompositionEventHandler<HTMLHeadingElement> | undefined;
    onFocus?: import("react").FocusEventHandler<HTMLHeadingElement> | undefined;
    onFocusCapture?: import("react").FocusEventHandler<HTMLHeadingElement> | undefined;
    onBlur?: import("react").FocusEventHandler<HTMLHeadingElement> | undefined;
    onBlurCapture?: import("react").FocusEventHandler<HTMLHeadingElement> | undefined;
    onChange?: import("react").ChangeEventHandler<HTMLHeadingElement, Element> | undefined;
    onChangeCapture?: import("react").ChangeEventHandler<HTMLHeadingElement, Element> | undefined;
    onBeforeInput?: import("react").InputEventHandler<HTMLHeadingElement> | undefined;
    onBeforeInputCapture?: import("react").InputEventHandler<HTMLHeadingElement> | undefined;
    onInput?: import("react").InputEventHandler<HTMLHeadingElement> | undefined;
    onInputCapture?: import("react").InputEventHandler<HTMLHeadingElement> | undefined;
    onReset?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onResetCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onSubmit?: import("react").SubmitEventHandler<HTMLHeadingElement> | undefined;
    onSubmitCapture?: import("react").SubmitEventHandler<HTMLHeadingElement> | undefined;
    onInvalid?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onInvalidCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onLoad?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onLoadCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onError?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onErrorCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onKeyDown?: import("react").KeyboardEventHandler<HTMLHeadingElement> | undefined;
    onKeyDownCapture?: import("react").KeyboardEventHandler<HTMLHeadingElement> | undefined;
    onKeyPress?: import("react").KeyboardEventHandler<HTMLHeadingElement> | undefined;
    onKeyPressCapture?: import("react").KeyboardEventHandler<HTMLHeadingElement> | undefined;
    onKeyUp?: import("react").KeyboardEventHandler<HTMLHeadingElement> | undefined;
    onKeyUpCapture?: import("react").KeyboardEventHandler<HTMLHeadingElement> | undefined;
    onAbort?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onAbortCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onCanPlay?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onCanPlayCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onCanPlayThrough?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onCanPlayThroughCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onDurationChange?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onDurationChangeCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onEmptied?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onEmptiedCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onEncrypted?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onEncryptedCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onEnded?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onEndedCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onLoadedData?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onLoadedDataCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onLoadedMetadata?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onLoadedMetadataCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onLoadStart?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onLoadStartCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onPause?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onPauseCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onPlay?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onPlayCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onPlaying?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onPlayingCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onProgress?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onProgressCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onRateChange?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onRateChangeCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onSeeked?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onSeekedCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onSeeking?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onSeekingCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onStalled?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onStalledCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onSuspend?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onSuspendCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onTimeUpdate?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onTimeUpdateCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onVolumeChange?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onVolumeChangeCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onWaiting?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onWaitingCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onAuxClick?: import("react").MouseEventHandler<HTMLHeadingElement> | undefined;
    onAuxClickCapture?: import("react").MouseEventHandler<HTMLHeadingElement> | undefined;
    onClick?: import("react").MouseEventHandler<HTMLHeadingElement> | undefined;
    onClickCapture?: import("react").MouseEventHandler<HTMLHeadingElement> | undefined;
    onContextMenu?: import("react").MouseEventHandler<HTMLHeadingElement> | undefined;
    onContextMenuCapture?: import("react").MouseEventHandler<HTMLHeadingElement> | undefined;
    onDoubleClick?: import("react").MouseEventHandler<HTMLHeadingElement> | undefined;
    onDoubleClickCapture?: import("react").MouseEventHandler<HTMLHeadingElement> | undefined;
    onDrag?: import("react").DragEventHandler<HTMLHeadingElement> | undefined;
    onDragCapture?: import("react").DragEventHandler<HTMLHeadingElement> | undefined;
    onDragEnd?: import("react").DragEventHandler<HTMLHeadingElement> | undefined;
    onDragEndCapture?: import("react").DragEventHandler<HTMLHeadingElement> | undefined;
    onDragEnter?: import("react").DragEventHandler<HTMLHeadingElement> | undefined;
    onDragEnterCapture?: import("react").DragEventHandler<HTMLHeadingElement> | undefined;
    onDragExit?: import("react").DragEventHandler<HTMLHeadingElement> | undefined;
    onDragExitCapture?: import("react").DragEventHandler<HTMLHeadingElement> | undefined;
    onDragLeave?: import("react").DragEventHandler<HTMLHeadingElement> | undefined;
    onDragLeaveCapture?: import("react").DragEventHandler<HTMLHeadingElement> | undefined;
    onDragOver?: import("react").DragEventHandler<HTMLHeadingElement> | undefined;
    onDragOverCapture?: import("react").DragEventHandler<HTMLHeadingElement> | undefined;
    onDragStart?: import("react").DragEventHandler<HTMLHeadingElement> | undefined;
    onDragStartCapture?: import("react").DragEventHandler<HTMLHeadingElement> | undefined;
    onDrop?: import("react").DragEventHandler<HTMLHeadingElement> | undefined;
    onDropCapture?: import("react").DragEventHandler<HTMLHeadingElement> | undefined;
    onMouseDown?: import("react").MouseEventHandler<HTMLHeadingElement> | undefined;
    onMouseDownCapture?: import("react").MouseEventHandler<HTMLHeadingElement> | undefined;
    onMouseEnter?: import("react").MouseEventHandler<HTMLHeadingElement> | undefined;
    onMouseLeave?: import("react").MouseEventHandler<HTMLHeadingElement> | undefined;
    onMouseMove?: import("react").MouseEventHandler<HTMLHeadingElement> | undefined;
    onMouseMoveCapture?: import("react").MouseEventHandler<HTMLHeadingElement> | undefined;
    onMouseOut?: import("react").MouseEventHandler<HTMLHeadingElement> | undefined;
    onMouseOutCapture?: import("react").MouseEventHandler<HTMLHeadingElement> | undefined;
    onMouseOver?: import("react").MouseEventHandler<HTMLHeadingElement> | undefined;
    onMouseOverCapture?: import("react").MouseEventHandler<HTMLHeadingElement> | undefined;
    onMouseUp?: import("react").MouseEventHandler<HTMLHeadingElement> | undefined;
    onMouseUpCapture?: import("react").MouseEventHandler<HTMLHeadingElement> | undefined;
    onSelect?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onSelectCapture?: import("react").ReactEventHandler<HTMLHeadingElement> | undefined;
    onTouchCancel?: import("react").TouchEventHandler<HTMLHeadingElement> | undefined;
    onTouchCancelCapture?: import("react").TouchEventHandler<HTMLHeadingElement> | undefined;
    onTouchEnd?: import("react").TouchEventHandler<HTMLHeadingElement> | undefined;
    onTouchEndCapture?: import("react").TouchEventHandler<HTMLHeadingElement> | undefined;
    onTouchMove?: import("react").TouchEventHandler<HTMLHeadingElement> | undefined;
    onTouchMoveCapture?: import("react").TouchEventHandler<HTMLHeadingElement> | undefined;
    onTouchStart?: import("react").TouchEventHandler<HTMLHeadingElement> | undefined;
    onTouchStartCapture?: import("react").TouchEventHandler<HTMLHeadingElement> | undefined;
    onPointerDown?: import("react").PointerEventHandler<HTMLHeadingElement> | undefined;
    onPointerDownCapture?: import("react").PointerEventHandler<HTMLHeadingElement> | undefined;
    onPointerMove?: import("react").PointerEventHandler<HTMLHeadingElement> | undefined;
    onPointerMoveCapture?: import("react").PointerEventHandler<HTMLHeadingElement> | undefined;
    onPointerUp?: import("react").PointerEventHandler<HTMLHeadingElement> | undefined;
    onPointerUpCapture?: import("react").PointerEventHandler<HTMLHeadingElement> | undefined;
    onPointerCancel?: import("react").PointerEventHandler<HTMLHeadingElement> | undefined;
    onPointerCancelCapture?: import("react").PointerEventHandler<HTMLHeadingElement> | undefined;
    onPointerEnter?: import("react").PointerEventHandler<HTMLHeadingElement> | undefined;
    onPointerLeave?: import("react").PointerEventHandler<HTMLHeadingElement> | undefined;
    onPointerOver?: import("react").PointerEventHandler<HTMLHeadingElement> | undefined;
    onPointerOverCapture?: import("react").PointerEventHandler<HTMLHeadingElement> | undefined;
    onPointerOut?: import("react").PointerEventHandler<HTMLHeadingElement> | undefined;
    onPointerOutCapture?: import("react").PointerEventHandler<HTMLHeadingElement> | undefined;
    onGotPointerCapture?: import("react").PointerEventHandler<HTMLHeadingElement> | undefined;
    onGotPointerCaptureCapture?: import("react").PointerEventHandler<HTMLHeadingElement> | undefined;
    onLostPointerCapture?: import("react").PointerEventHandler<HTMLHeadingElement> | undefined;
    onLostPointerCaptureCapture?: import("react").PointerEventHandler<HTMLHeadingElement> | undefined;
    onScroll?: import("react").UIEventHandler<HTMLHeadingElement> | undefined;
    onScrollCapture?: import("react").UIEventHandler<HTMLHeadingElement> | undefined;
    onScrollEnd?: import("react").UIEventHandler<HTMLHeadingElement> | undefined;
    onScrollEndCapture?: import("react").UIEventHandler<HTMLHeadingElement> | undefined;
    onWheel?: import("react").WheelEventHandler<HTMLHeadingElement> | undefined;
    onWheelCapture?: import("react").WheelEventHandler<HTMLHeadingElement> | undefined;
    onAnimationStart?: import("react").AnimationEventHandler<HTMLHeadingElement> | undefined;
    onAnimationStartCapture?: import("react").AnimationEventHandler<HTMLHeadingElement> | undefined;
    onAnimationEnd?: import("react").AnimationEventHandler<HTMLHeadingElement> | undefined;
    onAnimationEndCapture?: import("react").AnimationEventHandler<HTMLHeadingElement> | undefined;
    onAnimationIteration?: import("react").AnimationEventHandler<HTMLHeadingElement> | undefined;
    onAnimationIterationCapture?: import("react").AnimationEventHandler<HTMLHeadingElement> | undefined;
    onToggle?: import("react").ToggleEventHandler<HTMLHeadingElement> | undefined;
    onBeforeToggle?: import("react").ToggleEventHandler<HTMLHeadingElement> | undefined;
    onTransitionCancel?: import("react").TransitionEventHandler<HTMLHeadingElement> | undefined;
    onTransitionCancelCapture?: import("react").TransitionEventHandler<HTMLHeadingElement> | undefined;
    onTransitionEnd?: import("react").TransitionEventHandler<HTMLHeadingElement> | undefined;
    onTransitionEndCapture?: import("react").TransitionEventHandler<HTMLHeadingElement> | undefined;
    onTransitionRun?: import("react").TransitionEventHandler<HTMLHeadingElement> | undefined;
    onTransitionRunCapture?: import("react").TransitionEventHandler<HTMLHeadingElement> | undefined;
    onTransitionStart?: import("react").TransitionEventHandler<HTMLHeadingElement> | undefined;
    onTransitionStartCapture?: import("react").TransitionEventHandler<HTMLHeadingElement> | undefined;
    "aria-activedescendant"?: string | undefined;
    "aria-atomic"?: ("false" | "true" | boolean) | undefined;
    "aria-autocomplete"?: "none" | "inline" | "list" | "both" | undefined;
    "aria-braillelabel"?: string | undefined;
    "aria-brailleroledescription"?: string | undefined;
    "aria-busy"?: ("false" | "true" | boolean) | undefined;
    "aria-checked"?: boolean | "false" | "mixed" | "true" | undefined;
    "aria-colcount"?: number | undefined;
    "aria-colindex"?: number | undefined;
    "aria-colindextext"?: string | undefined;
    "aria-colspan"?: number | undefined;
    "aria-controls"?: string | undefined;
    "aria-current"?: boolean | "false" | "true" | "page" | "step" | "location" | "date" | "time" | undefined;
    "aria-describedby"?: string | undefined;
    "aria-description"?: string | undefined;
    "aria-details"?: string | undefined;
    "aria-disabled"?: ("false" | "true" | boolean) | undefined;
    "aria-dropeffect"?: "none" | "copy" | "execute" | "link" | "move" | "popup" | undefined;
    "aria-errormessage"?: string | undefined;
    "aria-expanded"?: ("false" | "true" | boolean) | undefined;
    "aria-flowto"?: string | undefined;
    "aria-grabbed"?: ("false" | "true" | boolean) | undefined;
    "aria-haspopup"?: boolean | "false" | "true" | "menu" | "listbox" | "tree" | "grid" | "dialog" | undefined;
    "aria-hidden"?: ("false" | "true" | boolean) | undefined;
    "aria-invalid"?: boolean | "false" | "true" | "grammar" | "spelling" | undefined;
    "aria-keyshortcuts"?: string | undefined;
    "aria-label"?: string | undefined;
    "aria-labelledby"?: string | undefined;
    "aria-level"?: number | undefined;
    "aria-live"?: "off" | "assertive" | "polite" | undefined;
    "aria-modal"?: ("false" | "true" | boolean) | undefined;
    "aria-multiline"?: ("false" | "true" | boolean) | undefined;
    "aria-multiselectable"?: ("false" | "true" | boolean) | undefined;
    "aria-orientation"?: "horizontal" | "vertical" | undefined;
    "aria-owns"?: string | undefined;
    "aria-placeholder"?: string | undefined;
    "aria-posinset"?: number | undefined;
    "aria-pressed"?: boolean | "false" | "mixed" | "true" | undefined;
    "aria-readonly"?: ("false" | "true" | boolean) | undefined;
    "aria-relevant"?: "additions" | "additions removals" | "additions text" | "all" | "removals" | "removals additions" | "removals text" | "text" | "text additions" | "text removals" | undefined;
    "aria-required"?: ("false" | "true" | boolean) | undefined;
    "aria-roledescription"?: string | undefined;
    "aria-rowcount"?: number | undefined;
    "aria-rowindex"?: number | undefined;
    "aria-rowindextext"?: string | undefined;
    "aria-rowspan"?: number | undefined;
    "aria-selected"?: ("false" | "true" | boolean) | undefined;
    "aria-setsize"?: number | undefined;
    "aria-sort"?: "none" | "ascending" | "descending" | "other" | undefined;
    "aria-valuemax"?: number | undefined;
    "aria-valuemin"?: number | undefined;
    "aria-valuenow"?: number | undefined;
    "aria-valuetext"?: string | undefined;
    defaultChecked?: boolean | undefined;
    defaultValue?: string | number | readonly string[] | undefined;
    suppressContentEditableWarning?: boolean | undefined;
    suppressHydrationWarning?: boolean | undefined;
    accessKey?: string | undefined;
    autoCapitalize?: "off" | "none" | "on" | "sentences" | "words" | "characters" | undefined | (string & {});
    autoFocus?: boolean | undefined;
    contentEditable?: ("false" | "true" | boolean) | "inherit" | "plaintext-only" | undefined;
    contextMenu?: string | undefined;
    dir?: string | undefined;
    draggable?: ("false" | "true" | boolean) | undefined;
    enterKeyHint?: "enter" | "done" | "go" | "next" | "previous" | "search" | "send" | undefined;
    hidden?: boolean | undefined;
    id?: string | undefined;
    lang?: string | undefined;
    nonce?: string | undefined;
    slot?: string | undefined;
    spellCheck?: ("false" | "true" | boolean) | undefined;
    style?: CSSProperties | undefined;
    tabIndex?: number | undefined;
    title?: string | undefined;
    translate?: "yes" | "no" | undefined;
    radioGroup?: string | undefined;
    role?: import("react").AriaRole | undefined;
    about?: string | undefined;
    content?: string | undefined;
    datatype?: string | undefined;
    inlist?: any;
    prefix?: string | undefined;
    property?: string | undefined;
    rel?: string | undefined;
    resource?: string | undefined;
    rev?: string | undefined;
    typeof?: string | undefined;
    vocab?: string | undefined;
    autoCorrect?: string | undefined;
    autoSave?: string | undefined;
    color?: string | undefined;
    itemProp?: string | undefined;
    itemScope?: boolean | undefined;
    itemType?: string | undefined;
    itemID?: string | undefined;
    itemRef?: string | undefined;
    results?: number | undefined;
    security?: string | undefined;
    unselectable?: "on" | "off" | undefined;
    popover?: "" | "auto" | "manual" | "hint" | undefined;
    popoverTargetAction?: "toggle" | "show" | "hide" | undefined;
    popoverTarget?: string | undefined;
    inert?: boolean | undefined;
    inputMode?: "none" | "text" | "tel" | "url" | "email" | "numeric" | "decimal" | "search" | undefined;
    is?: string | undefined;
    exportparts?: string | undefined;
    part?: string | undefined;
    className: string;
}, HTMLElement>;
export interface TextProps extends HTMLAttributes<HTMLElement> {
    /**
     * Elemento HTML renderizado.
     * @default "p"
     */
    as?: ElementType;
    /** @default "md" */
    size?: "xs" | "sm" | "md" | "lg";
    /**
     * Cor do texto.
     * @default "default"
     */
    tone?: "default" | "soft" | "accent" | "success" | "warning" | "danger" | "info";
}
/** Texto corrido. */
export declare function Text({ as, size, tone, className, ...rest }: TextProps): import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>>;
export {};
