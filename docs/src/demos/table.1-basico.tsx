// Faturas
import { Badge, Table } from "relevo-ui";

const rows = [
  { id: "2041", client: "Padaria Aurora", due: "05/01", total: "R$ 1.280,00", tone: "success", status: "Paga" },
  { id: "2042", client: "Oficina Trilho", due: "08/01", total: "R$ 640,00", tone: "warning", status: "Pendente" },
  { id: "2043", client: "Clínica Horizonte", due: "22/12", total: "R$ 3.915,50", tone: "danger", status: "Atrasada" },
] as const;

export default function Demo() {
  return (
    <Table caption="Faturas recentes" header="primary" style={{ width: "100%" }}>
      <thead>
        <tr><th>Número</th><th>Cliente</th><th>Vencimento</th><th>Total</th><th>Situação</th></tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id}>
            <th scope="row">{r.id}</th>
            <td>{r.client}</td>
            <td>{r.due}</td>
            <td>{r.total}</td>
            <td><Badge tone={r.tone} dot>{r.status}</Badge></td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
