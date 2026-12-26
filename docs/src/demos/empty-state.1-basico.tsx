// Primeiro acesso
import { Button, EmptyState } from "relevo-ui";
import { Inbox, Plus } from "lucide-react";

export default function Demo() {
  return (
    <EmptyState
      style={{ width: "min(480px, 100%)" }}
      icon={<Inbox />}
      title="Nenhuma fatura ainda"
      description="Crie a primeira para acompanhar vencimentos e pagamentos por aqui."
      action={<Button variant="primary" startIcon={<Plus />}>Criar fatura</Button>}
    />
  );
}
