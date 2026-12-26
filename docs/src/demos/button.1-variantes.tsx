// Variantes
import { Button } from "relevo-ui";

export default function Demo() {
  return (
    <>
      <Button variant="primary">Salvar alterações</Button>
      <Button>Visualizar</Button>
      <Button variant="ghost">Cancelar</Button>
      <Button variant="danger">Excluir</Button>
      <Button disabled>Indisponível</Button>
    </>
  );
}
