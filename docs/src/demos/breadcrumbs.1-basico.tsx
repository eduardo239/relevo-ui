// Caminho da página
import { Breadcrumbs } from "relevo-ui";

export default function Demo() {
  return (
    <Breadcrumbs
      items={[
        { label: "Projetos", href: "#breadcrumbs" },
        { label: "Loja virtual", href: "#breadcrumbs" },
        { label: "Relatório de dezembro" },
      ]}
    />
  );
}
