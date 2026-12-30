// Buscar, filtrar e ordenar faturas
import { Badge, DataTable, type DataTableColumn } from "relevo-ui";

const invoices = [
  { id: 2041, client: "Padaria Aurora", total: 1280, status: "Paga" },
  { id: 2042, client: "Oficina Trilho", total: 640, status: "Pendente" },
  { id: 2043, client: "Clínica Horizonte", total: 3915.5, status: "Atrasada" },
  { id: 2044, client: "Estúdio Ipê", total: 820, status: "Paga" },
  { id: 2045, client: "Café da Praça", total: 175, status: "Pendente" },
  { id: 2046, client: "Clínica Horizonte", total: 2160, status: "Paga" },
  { id: 2047, client: "Mercado São Luís", total: 430, status: "Atrasada" },
  { id: 2048, client: "Oficina Trilho", total: 990, status: "Paga" },
  { id: 2049, client: "Estúdio Ipê", total: 460, status: "Pendente" },
];

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const columns: DataTableColumn<typeof invoices[number]>[] = [
  { id: "id", header: "Fatura", value: (r) => r.id, render: (r) => <strong>#{r.id}</strong> },
  { id: "client", header: "Cliente", value: (r) => r.client },
  {
    id: "status", header: "Situação", value: (r) => r.status, filter: "select",
    render: (r) => (
      <Badge dot tone={r.status === "Paga" ? "success" : r.status === "Atrasada" ? "danger" : "warning"}>
        {r.status}
      </Badge>
    ),
  },
  { id: "total", header: "Total", value: (r) => r.total, align: "end", render: (r) => brl.format(r.total) },
];

export default function Demo() {
  return (
    <DataTable
      caption="Faturas recentes"
      rows={invoices}
      columns={columns}
      rowKey={(r) => r.id}
      pageSize={4}
    />
  );
}
