// Estrelas com descrição
import { useState } from "react";
import { Field, Rating } from "relevo-ui";

const words = ["", "Ruim", "Regular", "Bom", "Muito bom", "Excelente"];

export default function Demo() {
  const [score, setScore] = useState<number | null>(4);
  return (
    <Field label="Como foi o atendimento?" style={{ width: 330 }}>
      <Rating value={score} onValueChange={setScore} describe={(v) => words[v]!} clearable name="atendimento" />
    </Field>
  );
}
