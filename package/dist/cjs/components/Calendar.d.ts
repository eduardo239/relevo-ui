import { type CSSProperties } from "react";
import type { Size } from "./Button.js";
export interface CalendarProps {
    value?: Date | null;
    defaultValue?: Date | null;
    onValueChange?: (value: Date) => void;
    /** Primeira data permitida. */
    min?: Date;
    /** Última data permitida. */
    max?: Date;
    /**
     * Primeiro dia da semana: 0 é domingo, 1 é segunda.
     * @default 0
     */
    weekStartsOn?: 0 | 1;
    /** Foca o dia ativo ao montar. */
    autoFocus?: boolean;
    className?: string;
    style?: CSSProperties;
}
/** Mês em grade. Setas andam por dia, Page Up e Page Down por mês. */
export declare function Calendar({ value, defaultValue, onValueChange, min, max, weekStartsOn, autoFocus, className, style }: CalendarProps): import("react").JSX.Element;
export interface DatePickerProps extends Omit<CalendarProps, "autoFocus"> {
    placeholder?: string;
    /** @default "md" */
    size?: Size;
    /** Envia a data em formulários, no formato AAAA-MM-DD. */
    name?: string;
    id?: string;
    disabled?: boolean;
    required?: boolean;
    /** Marca como inválido. Dentro de `Field`, vem do `error`. */
    invalid?: boolean;
    /** Nome do campo quando ele está fora de um `Field`. */
    "aria-label"?: string;
}
/** Campo que abre o `Calendar`. */
export declare function DatePicker({ value, defaultValue, onValueChange, placeholder, size, name, className, style, "aria-label": ariaLabel, id, disabled, required, invalid, ...cal }: DatePickerProps): import("react").JSX.Element;
export interface DateRange {
    /** Primeiro dia do período. */
    start: Date;
    /** Último dia do período, incluído na conta. */
    end: Date;
}
export interface DateRangePreset {
    label: string;
    range: DateRange;
}
export interface RangeCalendarProps {
    value?: DateRange | null;
    defaultValue?: DateRange | null;
    /** Chamado só quando o período está completo, ou com `null` ao limpar. */
    onValueChange?: (value: DateRange | null) => void;
    /** Primeira data permitida. */
    min?: Date;
    /** Última data permitida. */
    max?: Date;
    /**
     * Meses lado a lado. Em telas estreitas, mostra sempre um.
     * @default 2
     */
    months?: 1 | 2;
    /** Atalhos prontos, como “Últimos 7 dias”. */
    presets?: DateRangePreset[];
    /**
     * Primeiro dia da semana: 0 é domingo, 1 é segunda.
     * @default 0
     */
    weekStartsOn?: 0 | 1;
    /** Foca o dia ativo ao montar. */
    autoFocus?: boolean;
    className?: string;
    style?: CSSProperties;
}
/** Calendário de período: o primeiro clique marca o início, o segundo marca o fim, em qualquer ordem. */
export declare function RangeCalendar({ value, defaultValue, onValueChange, min, max, months, presets, weekStartsOn, autoFocus, className, style }: RangeCalendarProps): import("react").JSX.Element;
export interface DateRangePickerProps extends Omit<RangeCalendarProps, "autoFocus"> {
    placeholder?: string;
    /** @default "md" */
    size?: Size;
    /** Envia a data inicial em formulários, no formato AAAA-MM-DD. */
    startName?: string;
    /** Envia a data final em formulários, no formato AAAA-MM-DD. */
    endName?: string;
    id?: string;
    disabled?: boolean;
    required?: boolean;
    /** Marca como inválido. Dentro de `Field`, vem do `error`. */
    invalid?: boolean;
    /** Nome do campo quando ele está fora de um `Field`. */
    "aria-label"?: string;
}
/** Campo que abre o `RangeCalendar` para escolher um período. */
export declare const DateRangePicker: import("react").ForwardRefExoticComponent<DateRangePickerProps & import("react").RefAttributes<HTMLButtonElement>>;
