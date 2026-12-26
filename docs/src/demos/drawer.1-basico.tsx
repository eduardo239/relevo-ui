// Filtros na lateral
import { useState } from "react";
import { Button, Drawer, Field, Select, Slider, Stack, Switch } from "relevo-ui";

export default function Demo() {
  const [side, setSide] = useState<"left" | "right" | "bottom" | null>(null);
  return (
    <>
      <Button onClick={() => setSide("right")}>Pela direita</Button>
      <Button onClick={() => setSide("left")}>Pela esquerda</Button>
      <Button onClick={() => setSide("bottom")}>Por baixo</Button>
      <Drawer
        open={side !== null}
        side={side ?? "right"}
        onClose={() => setSide(null)}
        title="Filtros"
        footer={<Button variant="primary" onClick={() => setSide(null)}>Aplicar filtros</Button>}
      >
        <Stack gap={5}>
          <Field label="Categoria">
            <Select defaultValue="todas" options={[{ value: "todas", label: "Todas" }, { value: "casa", label: "Casa" }, { value: "jardim", label: "Jardim" }]} />
          </Field>
          <Field label="Preço máximo"><Slider defaultValue={60} showValue format={(v) => `R$ ${v * 10}`} /></Field>
          <Switch side="end" label="Só com frete grátis" />
        </Stack>
      </Drawer>
    </>
  );
}
