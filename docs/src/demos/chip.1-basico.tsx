// Filtros e etiquetas removíveis
import { useState } from "react";
import { Chip } from "relevo-ui";
import { SlidersHorizontal } from "lucide-react";

export default function Demo() {
  const [paid, setPaid] = useState(true);
  const [late, setLate] = useState(false);
  const [tags, setTags] = useState(["design", "react"]);

  return (
    <>
      <Chip icon={<SlidersHorizontal />}>Filtros</Chip>
      <Chip selected={paid} onClick={() => setPaid(!paid)}>Pagas</Chip>
      <Chip selected={late} onClick={() => setLate(!late)}>Atrasadas</Chip>
      <Chip disabled>Arquivadas</Chip>
      {tags.map((t) => (
        <Chip key={t} onRemove={() => setTags(tags.filter((x) => x !== t))}>{t}</Chip>
      ))}
    </>
  );
}
