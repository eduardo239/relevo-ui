// Quatro tons
import { useState } from "react";
import { Alert, Stack } from "relevo-ui";

export default function Demo() {
  const [open, setOpen] = useState(true);
  return (
    <Stack style={{ width: "min(520px, 100%)" }}>
      <Alert tone="success" title="Pagamento confirmado">O recibo foi enviado para o seu e-mail.</Alert>
      <Alert tone="warning" title="Seu cartão vence este mês" />
      <Alert tone="danger" title="Não foi possível salvar">Verifique a conexão e tente de novo.</Alert>
      {open && <Alert tone="info" onClose={() => setOpen(false)}>Manutenção programada para domingo, às 3h.</Alert>}
    </Stack>
  );
}
