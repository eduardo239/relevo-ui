// Etapas de um pedido
import { useState } from "react";
import { Button, Stack, Stepper } from "relevo-ui";

const steps = [{ label: "Carrinho" }, { label: "Entrega" }, { label: "Pagamento" }, { label: "Revisão" }];

export default function Demo() {
  const [active, setActive] = useState(1);
  return (
    <Stack gap={6} style={{ width: "100%" }}>
      <Stepper steps={steps} active={active} />
      <Stack direction="row" justify="center">
        <Button disabled={active === 0} onClick={() => setActive(active - 1)}>Voltar</Button>
        <Button variant="primary" disabled={active === steps.length} onClick={() => setActive(active + 1)}>
          {active >= steps.length - 1 ? "Concluir" : "Continuar"}
        </Button>
      </Stack>
    </Stack>
  );
}
