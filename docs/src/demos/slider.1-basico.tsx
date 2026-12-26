// Com valor formatado
import { useState } from "react";
import { Field, Slider, Stack } from "relevo-ui";

export default function Demo() {
  const [brightness, setBrightness] = useState(65);
  return (
    <Stack gap={5} style={{ width: "min(380px, 100%)" }}>
      <Field label="Brilho">
        <Slider value={brightness} onValueChange={setBrightness} showValue format={(v) => `${v}%`} />
      </Field>
      <Field label="Preço máximo">
        <Slider min={0} max={5000} step={100} defaultValue={1800} showValue format={(v) => `R$ ${v.toLocaleString("pt-BR")}`} />
      </Field>
    </Stack>
  );
}
