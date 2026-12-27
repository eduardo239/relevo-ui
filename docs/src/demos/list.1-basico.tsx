// Arquivos, com link em cada linha
import { Badge, List, ListItem } from "relevo-ui";
import { FileText, Image, Music } from "lucide-react";

export default function Demo() {
  return (
    <List aria-label="Arquivos recentes" style={{ width: "min(480px, 100%)" }}>
      <ListItem href="#list" icon={<FileText />} title="Contrato de locação" description="Editado por Clara Pires" meta="há 2 min" />
      <ListItem href="#list" icon={<Image />} title="Fachada, versão final" description="Enviado por Davi Rocha" meta={<Badge tone="success">Aprovada</Badge>} />
      <ListItem href="#list" icon={<Music />} title="Trilha do vídeo" description="Enviado por Elis Moura" meta="ontem" />
      <ListItem href="#list" disabled icon={<FileText />} title="Orçamento de 2024" description="Arquivado. Peça acesso ao financeiro." />
    </List>
  );
}
