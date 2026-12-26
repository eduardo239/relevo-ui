// Dentro de um Field
import { useState } from "react";
import { Field, Textarea } from "relevo-ui";

export default function Demo() {
  const [text, setText] = useState("O portão da garagem não fecha desde ontem à noite.");
  return (
    <Field label="Descreva o problema" hint={`${text.length} de 280 caracteres`} style={{ width: "min(420px, 100%)" }}>
      <Textarea maxLength={280} value={text} onChange={(e) => setText(e.target.value)} />
    </Field>
  );
}
