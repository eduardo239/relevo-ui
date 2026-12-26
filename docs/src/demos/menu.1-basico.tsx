// Menu de ações
import { Button, IconButton, Menu, MenuItem, MenuSeparator, useToast } from "relevo-ui";
import { ChevronDown, Copy, MoreHorizontal, Pencil, Trash2 } from "lucide-react";

export default function Demo() {
  const { toast } = useToast();
  return (
    <>
      <Menu trigger={<Button endIcon={<ChevronDown />}>Ações</Button>}>
        <MenuItem icon={<Pencil />} shortcut="E" onSelect={() => toast({ title: "Edição aberta", tone: "info" })}>Editar</MenuItem>
        <MenuItem icon={<Copy />} shortcut="D" onSelect={() => toast({ title: "Projeto duplicado" })}>Duplicar</MenuItem>
        <MenuSeparator />
        <MenuItem danger icon={<Trash2 />} onSelect={() => toast({ title: "Projeto excluído" })}>Excluir</MenuItem>
      </Menu>
      <Menu align="end" trigger={<IconButton aria-label="Mais opções"><MoreHorizontal /></IconButton>}>
        <MenuItem>Mover para…</MenuItem>
        <MenuItem disabled>Compartilhar</MenuItem>
      </Menu>
    </>
  );
}
