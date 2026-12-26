// Período e visualização
import { SegmentedControl } from "relevo-ui";
import { LayoutGrid, List } from "lucide-react";

export default function Demo() {
  return (
    <>
      <SegmentedControl
        aria-label="Período"
        defaultValue="mes"
        options={[
          { value: "dia", label: "Dia" },
          { value: "semana", label: "Semana" },
          { value: "mes", label: "Mês" },
          { value: "ano", label: "Ano" },
        ]}
      />
      <SegmentedControl
        aria-label="Visualização"
        options={[
          { value: "grade", label: "Grade", icon: <LayoutGrid /> },
          { value: "lista", label: "Lista", icon: <List /> },
        ]}
      />
    </>
  );
}
