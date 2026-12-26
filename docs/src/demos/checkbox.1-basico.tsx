// Selecionar todos
import { useState } from "react";
import { Checkbox, Stack } from "relevo-ui";

const items = ["Resumo semanal", "Comentários", "Novos seguidores"];

export default function Demo() {
  const [on, setOn] = useState<string[]>(["Comentários"]);
  const toggle = (i: string) => setOn(on.includes(i) ? on.filter((x) => x !== i) : [...on, i]);

  return (
    <Stack gap={3}>
      <Checkbox
        label="Todos os avisos"
        checked={on.length === items.length}
        indeterminate={on.length > 0 && on.length < items.length}
        onChange={() => setOn(on.length === items.length ? [] : items)}
      />
      <Stack gap={3} style={{ paddingLeft: 38 }}>
        {items.map((i) => (
          <Checkbox key={i} label={i} checked={on.includes(i)} onChange={() => toggle(i)} />
        ))}
      </Stack>
    </Stack>
  );
}
