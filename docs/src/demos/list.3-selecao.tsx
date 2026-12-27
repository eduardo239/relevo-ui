// Um item aberto por vez
import { useState } from "react";
import { Avatar, IconButton, List, ListItem, Menu, MenuItem } from "relevo-ui";
import { Ellipsis } from "lucide-react";

const chats = [
  { name: "Marina Duarte", text: "Posso levar as chaves amanhã cedo?", time: "14:32" },
  { name: "Bento Salles", text: "Fechado! Mando o contrato ainda hoje.", time: "11:05" },
  { name: "Iara Lopes", text: "As fotos do apartamento ficaram ótimas.", time: "ontem" },
];

export default function Demo() {
  const [open, setOpen] = useState(chats[0]!.name);
  return (
    <List variant="cards" aria-label="Conversas" style={{ width: "min(480px, 100%)" }}>
      {chats.map((c) => (
        <ListItem
          key={c.name}
          start={<Avatar name={c.name} />}
          title={c.name}
          description={c.text}
          meta={c.time}
          selected={open === c.name}
          onClick={() => setOpen(c.name)}
          action={
            <Menu trigger={<IconButton size="sm" variant="ghost" aria-label={`Opções de ${c.name}`}><Ellipsis /></IconButton>}>
              <MenuItem>Silenciar</MenuItem>
              <MenuItem>Arquivar</MenuItem>
            </Menu>
          }
        />
      ))}
    </List>
  );
}
