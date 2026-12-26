// Várias escolhas, criando novas
import { useState } from "react";
import { Field, MultiCombobox } from "relevo-ui";

export default function Demo() {
  const [tags, setTags] = useState(["Design", "React", "Acessibilidade", "Testes", "Documentação"]);
  const [chosen, setChosen] = useState(["Design", "React"]);

  return (
    <Field label="Etiquetas do projeto" hint="Escolha até 4. Se não existir, digite e crie." style={{ width: "min(400px, 100%)" }}>
      <MultiCombobox
        max={4}
        options={tags.map((t) => ({ value: t, label: t }))}
        value={chosen}
        onValueChange={setChosen}
        onCreate={(name) => {
          setTags([...tags, name]);
          if (chosen.length < 4) setChosen([...chosen, name]);
        }}
      />
    </Field>
  );
}
