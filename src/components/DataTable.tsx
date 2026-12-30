"use client";
import { useMemo, useState, type HTMLAttributes, type Key, type ReactNode } from "react";
import { clamp, cx, fold, useControlled } from "../utils.js";
import { SearchIcon, SortIcon, TrendDownIcon, TrendUpIcon } from "../icons.js";
import { Button } from "./Button.js";
import { Table } from "./Display.js";
import { Field } from "./Field.js";
import { Input } from "./Input.js";
import { Pagination } from "./Navigation.js";
import { useRelevo } from "./Provider.js";
import { Select } from "./Select.js";

export interface DataTableColumn<T> {
  /** Identificador único e estável da coluna. */
  id: string;
  /** Nome visível no cabeçalho e no filtro. */
  header: string;
  /** Valor usado para ordenar, buscar e filtrar. */
  value: (row: T) => string | number | Date | null | undefined;
  /** Personaliza a célula, por exemplo com um `Badge` ou uma moeda formatada. */
  render?: (row: T) => ReactNode;
  /** @default "start" */
  align?: "start" | "center" | "end";
  /** @default true */
  sortable?: boolean;
  /** Inclui a coluna na busca geral. @default true */
  searchable?: boolean;
  /** `text` busca um trecho. `select` lista os valores distintos para uma escolha exata. */
  filter?: "text" | "select";
}

export interface DataTableSort {
  /** Mesmo `id` usado na definição da coluna. */
  column: string;
  direction: "asc" | "desc";
}

export interface DataTableProps<T> extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Título visível e nome acessível da tabela. */
  caption: string;
  /** Todas as linhas, na ordem original. */
  rows: readonly T[];
  columns: readonly DataTableColumn<T>[];
  /** Identificador único da linha, mesmo depois de ordenar ou filtrar. */
  rowKey: (row: T) => Key;
  /** Mostra a busca geral. @default true */
  searchable?: boolean;
  /** Linhas por página. @default 10 */
  pageSize?: number;
  /** Página controlada, a partir de 1. */
  page?: number;
  /** @default 1 */
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  /** Ordenação controlada. Use `null` para a ordem original. */
  sort?: DataTableSort | null;
  defaultSort?: DataTableSort | null;
  onSortChange?: (sort: DataTableSort | null) => void;
  /** Mensagem quando a tabela está vazia ou a busca não encontra linhas. */
  emptyText?: ReactNode;
  /** @default "neutral" */
  header?: "neutral" | "primary";
  /** Linhas mais baixas. */
  dense?: boolean;
}

/** Tabela com busca, filtros por coluna, ordenação e paginação no navegador. */
export function DataTable<T>({
  caption, rows, columns, rowKey, searchable = true, pageSize = 10, page, defaultPage = 1, onPageChange,
  sort, defaultSort = null, onSortChange, emptyText, header, dense, className, ...rest
}: DataTableProps<T>) {
  const { labels, locale } = useRelevo();
  const [selected, setPage] = useControlled(page, defaultPage, onPageChange);
  const [order, setOrder] = useControlled(sort, defaultSort, onSortChange);
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState(() => new Map<string, string>());
  const collator = useMemo(() => new Intl.Collator(locale, { numeric: true, sensitivity: "base" }), [locale]);
  const date = useMemo(() => new Intl.DateTimeFormat(locale), [locale]);
  const sortIndex = columns.findIndex((c) => c.sortable !== false && c.id === order?.column);

  // Guarda o valor original para comparar números e datas sem depender da formatação da célula.
  const data = useMemo(() => rows.map((row) => ({
    row,
    cells: columns.map((column) => {
      const value = column.value(row);
      const raw = value instanceof Date ? value.getTime() : value;
      const missing = raw == null || (typeof raw === "number" && !Number.isFinite(raw));
      const text = missing ? "" : value instanceof Date ? date.format(value) : String(value);
      return { raw: missing ? null : raw, text, folded: fold(text) };
    }),
  })), [rows, columns, date]);

  const controls = useMemo(() => columns.flatMap((column, i) => {
    if (!column.filter) return [];
    const choices = column.filter === "select"
      ? [...new Set(data.map((r) => r.cells[i]!.text).filter(Boolean))].sort(collator.compare)
      : [];
    return [{ column, i, choices }];
  }), [columns, data, collator]);

  const result = useMemo(() => {
    const needle = searchable ? fold(query.trim()) : "";
    const active = controls.flatMap(({ column, i }) => {
      const text = filters.get(column.id);
      if (!text) return [];
      const exact = column.filter === "select";
      return [{ i, exact, term: exact ? text : fold(text.trim()) }];
    });
    const matches = data.filter(({ cells }) =>
      (!needle || cells.some((cell, i) => columns[i]!.searchable !== false && cell.folded.includes(needle))) &&
      active.every(({ i, exact, term }) => exact ? cells[i]!.text === term : cells[i]!.folded.includes(term)),
    );
    if (sortIndex >= 0 && order) {
      const direction = order.direction === "asc" ? 1 : -1;
      matches.sort((a, b) => {
        const x = a.cells[sortIndex]!.raw;
        const y = b.cells[sortIndex]!.raw;
        if (x == null || y == null) return Number(x == null) - Number(y == null);
        return direction * (typeof x === "number" && typeof y === "number" ? x - y : collator.compare(String(x), String(y)));
      });
    }
    return matches;
  }, [data, columns, controls, filters, query, searchable, sortIndex, order, collator]);

  const size = Number.isSafeInteger(pageSize) && pageSize > 0 ? pageSize : 10;
  const count = Math.ceil(result.length / size);
  const current = clamp(Number.isSafeInteger(selected) ? selected : 1, 1, count || 1);
  const start = (current - 1) * size;
  const visible = result.slice(start, start + size);
  const firstPage = () => { if (selected !== 1) setPage(1); };
  const filter = (id: string, value: string) => {
    const next = new Map(filters);
    if (value) next.set(id, value);
    else next.delete(id);
    setFilters(next);
    firstPage();
  };
  const hasFilters = (searchable && !!query) || controls.some(({ column }) => filters.has(column.id));

  return (
    <div {...rest} className={cx("rv-data-table rv-surface rv-surface--raised rv-r-card", className)}>
      <div className="rv-data-table__title">{caption}</div>
      {(searchable || controls.length > 0) && (
        <div className="rv-data-table__tools">
          {searchable && (
            <Field label={labels.search} className="rv-data-table__search">
              <Input size="sm" type="search" startIcon={<SearchIcon />} value={query} onChange={(e) => { setQuery(e.target.value); firstPage(); }} />
            </Field>
          )}
          {controls.map(({ column, choices }) => {
            const value = filters.get(column.id) ?? "";
            // Mesmo se a lista mudar, mantenha visível o filtro que ainda está aplicado.
            const values = value && !choices.includes(value) ? [value, ...choices] : choices;
            return (
              <Field key={column.id} label={column.header}>
                {column.filter === "select" ? (
                  <Select size="sm" value={value} onValueChange={(v) => filter(column.id, v)}
                    options={[{ value: "", label: labels.allValues }, ...values.map((v) => ({ value: v, label: v }))]} />
                ) : (
                  <Input size="sm" type="search" value={value} onChange={(e) => filter(column.id, e.target.value)} />
                )}
              </Field>
            );
          })}
          <Button size="sm" variant="ghost" disabled={!hasFilters} onClick={() => { setQuery(""); setFilters(new Map()); firstPage(); }}>
            {labels.clearFilters}
          </Button>
        </div>
      )}
      <Table aria-label={caption} header={header} dense={dense}>
        <thead>
          <tr>
            {columns.map((column, i) => {
              const direction = i === sortIndex ? order?.direction : undefined;
              const Icon = direction === "asc" ? TrendUpIcon : direction === "desc" ? TrendDownIcon : SortIcon;
              const action = direction === "asc" ? labels.sortDescending : direction === "desc" ? labels.clearSort : labels.sortAscending;
              return (
                <th key={column.id} scope="col" style={{ textAlign: column.align }} aria-sort={direction === "asc" ? "ascending" : direction === "desc" ? "descending" : undefined}>
                  {column.sortable === false ? column.header : (
                    <button type="button" className="rv-data-table__sort" title={action} onClick={() => {
                      setOrder(direction === "desc" ? null : { column: column.id, direction: direction ? "desc" : "asc" });
                      firstPage();
                    }}>
                      {column.header}<Icon />
                    </button>
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {visible.map(({ row, cells }) => (
            <tr key={rowKey(row)}>
              {columns.map((column, i) => (
                <td key={column.id} style={{ textAlign: column.align }}>
                  {column.render ? column.render(row) : cells[i]!.text}
                </td>
              ))}
            </tr>
          ))}
          {!visible.length && <tr><td className="rv-data-table__empty" colSpan={columns.length}>{emptyText ?? labels.noResults}</td></tr>}
        </tbody>
      </Table>
      <div className={result.length ? "rv-data-table__footer" : "rv-sr"}>
        <span role="status" aria-label={caption} aria-atomic="true">
          {result.length ? `${start + 1}–${start + visible.length} ${labels.of} ${result.length}` : labels.noResults}
        </span>
        {count > 1 && <Pagination count={count} page={current} onPageChange={setPage} aria-label={`${labels.pagination} · ${caption}`} />}
      </div>
    </div>
  );
}
