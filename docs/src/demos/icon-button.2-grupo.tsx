// Grupo unido
import { useState } from "react";
import { ButtonGroup, IconButton } from "relevo-ui";
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";

const options = [
  { id: "left", label: "Alinhar à esquerda", icon: <AlignLeft /> },
  { id: "center", label: "Centralizar", icon: <AlignCenter /> },
  { id: "right", label: "Alinhar à direita", icon: <AlignRight /> },
];

export default function Demo() {
  const [align, setAlign] = useState("left");
  return (
    <ButtonGroup aria-label="Alinhamento">
      {options.map((o) => (
        <IconButton key={o.id} aria-label={o.label} pressed={align === o.id} onClick={() => setAlign(o.id)}>
          {o.icon}
        </IconButton>
      ))}
    </ButtonGroup>
  );
}
