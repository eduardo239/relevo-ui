// Filtros por coluna e ordenação inicial
import { DataTable } from "relevo-ui";

const team = [
  { name: "Bia Cruz", city: "São Paulo", projects: 4 },
  { name: "André Reis", city: "Curitiba", projects: 12 },
  { name: "Davi Campos", city: "São Paulo", projects: 8 },
  { name: "Lúcia Melo", city: "Curitiba", projects: 3 },
];

export default function Demo() {
  return (
    <DataTable
      caption="Equipe"
      dense
      header="primary"
      searchable={false}
      rows={team}
      rowKey={(r) => r.name}
      defaultSort={{ column: "projects", direction: "desc" }}
      columns={[
        { id: "name", header: "Nome", value: (r) => r.name, filter: "text" },
        { id: "city", header: "Cidade", value: (r) => r.city, filter: "select" },
        { id: "projects", header: "Projetos", value: (r) => r.projects, align: "end" },
      ]}
    />
  );
}
