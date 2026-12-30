import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import axe from "axe-core";
import { expect, it, vi } from "vitest";
import { DataTable, labelsEn, RelevoProvider, type DataTableColumn } from "relevo-ui";

const rows = Object.freeze([
  { id: 1, name: "Ágata", city: "São Paulo", total: 120 },
  { id: 2, name: "Bento", city: "Belém", total: 2 },
  { id: 3, name: "Clara", city: "São Paulo", total: 30 },
  { id: 4, name: "Davi", city: "Belém", total: 12 },
  { id: 5, name: "Ágata", city: "Belém", total: 2 },
]);
type Row = typeof rows[number];
const columns: DataTableColumn<Row>[] = [
  { id: "id", header: "Código", value: (r) => r.id, searchable: false, sortable: false },
  { id: "name", header: "Nome", value: (r) => r.name, filter: "text" },
  { id: "city", header: "Cidade", value: (r) => r.city, filter: "select" },
  { id: "total", header: "Total", value: (r) => r.total, render: (r) => <strong>R$ {r.total}</strong> },
];
const props = { rows, columns, caption: "Pedidos", rowKey: (r: Row) => r.id, pageSize: 2 };
const ids = () => Array.from(document.querySelectorAll("tbody tr"), (r) => r.firstChild?.textContent);
const button = (name: string) => screen.getByRole("button", { name });

it("ordena todas as linhas pelo valor numérico, preserva empates e restaura a ordem pelo teclado", async () => {
  const user = userEvent.setup();
  const submit = vi.fn((e) => e.preventDefault());
  render(<form onSubmit={submit}><DataTable {...props} /></form>);
  expect(ids()).toEqual(["1", "2"]);
  expect(screen.queryByRole("button", { name: "Código" })).toBeNull();
  await user.click(button("Página 2"));
  expect(ids()).toEqual(["3", "4"]);
  await user.click(button("Total"));
  expect(ids()).toEqual(["2", "5"]);
  expect(screen.getByRole("status").textContent).toBe("1–2 de 5");
  expect(button("Total").closest("th")?.getAttribute("aria-sort")).toBe("ascending");
  await user.keyboard("{Enter}");
  expect(ids()).toEqual(["1", "3"]);
  expect(button("Total").closest("th")?.getAttribute("aria-sort")).toBe("descending");
  await user.keyboard(" ");
  expect(ids()).toEqual(["1", "2"]);
  expect(document.querySelector("[aria-sort]")).toBeNull();
  await user.click(button("Página 3"));
  expect(screen.getByText("R$ 2")).toBeTruthy();
  expect(screen.getByRole("status").textContent).toBe("5–5 de 5");
  expect(submit).not.toHaveBeenCalled();
});

it("combina busca sem acentos, texto e seleção, aplicando filtros antes da paginação", async () => {
  const user = userEvent.setup();
  render(<DataTable {...props} emptyText="Sem pedidos" />);
  await user.click(button("Próxima"));
  await user.type(screen.getByRole("searchbox", { name: "Buscar" }), "BELEM");
  expect(ids()).toEqual(["2", "4"]);
  expect(screen.getByRole("status").textContent).toBe("1–2 de 3");
  await user.type(screen.getByRole("searchbox", { name: "Nome" }), "aga");
  expect(ids()).toEqual(["5"]);
  await user.click(screen.getByRole("combobox", { name: /Cidade/ }));
  expect(screen.getAllByRole("option")).toHaveLength(3);
  await user.click(screen.getByRole("option", { name: "São Paulo" }));
  expect(screen.getByText("Sem pedidos")).toBeTruthy();
  expect(screen.queryByRole("navigation")).toBeNull();
  await user.clear(screen.getByRole("searchbox", { name: "Buscar" }));
  expect(ids()).toEqual(["1"]);
  await user.click(button("Limpar filtros"));
  expect(ids()).toEqual(["1", "2"]);
  expect(button("Limpar filtros")).toHaveProperty("disabled", true);
  await user.type(screen.getByRole("searchbox", { name: "Buscar" }), "5");
  expect(screen.getByText("Sem pedidos")).toBeTruthy();
});

it("preserva o filtro visível quando a opção sai dos dados e permite limpar", async () => {
  const user = userEvent.setup();
  const { rerender } = render(<DataTable {...props} />);
  await user.click(screen.getByRole("combobox", { name: /Cidade/ }));
  await user.click(screen.getByRole("option", { name: "São Paulo" }));
  rerender(<DataTable {...props} rows={rows.filter((r) => r.city !== "São Paulo")} />);
  expect(screen.getByRole("combobox", { name: /Cidade.*São Paulo/ })).toBeTruthy();
  expect(screen.getByRole("cell").textContent).toBe("Nada encontrado");
  await user.click(button("Limpar filtros"));
  expect(ids()).toEqual(["2", "4"]);
});

it("respeita página e ordenação controladas e ajusta a exibição quando as linhas diminuem", async () => {
  const user = userEvent.setup();
  const onPageChange = vi.fn();
  const onSortChange = vi.fn();
  const controlled = { ...props, sort: null, page: 2, onPageChange, onSortChange };
  const { rerender } = render(<DataTable {...controlled} />);
  await user.click(button("Total"));
  expect(onSortChange).toHaveBeenCalledWith({ column: "total", direction: "asc" });
  expect(onPageChange).toHaveBeenCalledWith(1);
  expect(ids()).toEqual(["3", "4"]);
  rerender(<DataTable {...controlled} sort={{ column: "total", direction: "asc" }} />);
  expect(ids()).toEqual(["4", "3"]);
  await user.click(button("Próxima"));
  expect(onPageChange).toHaveBeenLastCalledWith(3);
  rerender(<DataTable {...controlled} rows={rows.slice(0, 1)} />);
  expect(ids()).toEqual(["1"]);
  expect(screen.getByRole("status").textContent).toBe("1–1 de 1");
});

it("ordena datas cronologicamente e mantém valores ausentes no fim nos dois sentidos", async () => {
  const user = userEvent.setup();
  const dates = [
    { id: 1, date: null }, { id: 2, date: new Date(2026, 11, 31) },
    { id: 3, date: new Date(2027, 0, 1) }, { id: 4, date: new Date(NaN) },
  ];
  render(<DataTable caption="Agenda" rows={dates} rowKey={(r) => r.id} searchable={false} pageSize={0}
    defaultSort={{ column: "date", direction: "desc" }}
    columns={[{ id: "id", header: "ID", value: (r) => r.id }, { id: "date", header: "Data", value: (r) => r.date }]} />);
  expect(ids()).toEqual(["3", "2", "1", "4"]);
  expect(screen.queryByRole("searchbox")).toBeNull();
  await user.click(button("Data"));
  expect(ids()).toEqual(["1", "2", "3", "4"]);
  await user.click(button("Data"));
  expect(ids()).toEqual(["2", "3", "1", "4"]);
});

it("traduz os controles e mantém uma tabela acessível com cabeçalhos nativos", async () => {
  const { container } = render(<RelevoProvider labels={labelsEn} locale="en-US"><DataTable {...props} /></RelevoProvider>);
  const table = screen.getByRole("table", { name: "Pedidos" });
  expect(within(table).getAllByRole("columnheader")).toHaveLength(4);
  expect(screen.getByRole("searchbox", { name: "Search" })).toBeTruthy();
  expect(button("Total").title).toBe("Sort ascending");
  expect(button("Next")).toBeTruthy();
  expect(screen.getByRole("status", { name: "Pedidos" }).textContent).toBe("1–2 of 5");
  const { violations } = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
  expect(violations.map(({ id }) => id)).toEqual([]);
});

it("renderiza dados como texto no servidor e aceita uma lista vazia", () => {
  const html = renderToString(<DataTable {...props} rows={[{ ...rows[0]!, name: "<b>Ana</b>" }]} />);
  expect(html).toContain("&lt;b&gt;Ana&lt;/b&gt;");
  expect(html).not.toContain("<b>Ana</b>");
  render(<DataTable {...props} rows={[]} />);
  expect(screen.getByRole("cell").textContent).toBe("Nada encontrado");
  expect(screen.queryByRole("navigation")).toBeNull();
});
