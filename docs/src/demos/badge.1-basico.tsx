// Tons e ponto aceso
import { Badge } from "relevo-ui";

export default function Demo() {
  return (
    <>
      <Badge>Rascunho</Badge>
      <Badge tone="primary">Novo</Badge>
      <Badge tone="success" dot>No ar</Badge>
      <Badge tone="warning" dot>Instável</Badge>
      <Badge tone="danger" dot>Fora do ar</Badge>
      <Badge tone="info">12 comentários</Badge>
    </>
  );
}
