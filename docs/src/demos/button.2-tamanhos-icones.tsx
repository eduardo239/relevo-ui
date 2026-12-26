// Tamanhos e ícones
import { Button } from "relevo-ui";
import { Download, Plus, Send } from "lucide-react";

export default function Demo() {
  return (
    <>
      <Button size="sm" startIcon={<Plus />}>Adicionar</Button>
      <Button startIcon={<Download />}>Baixar relatório</Button>
      <Button size="lg" variant="primary" endIcon={<Send />}>Enviar</Button>
    </>
  );
}
