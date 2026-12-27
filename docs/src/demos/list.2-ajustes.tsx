// Ajustes, em grupos e com controles
import { Button, List, ListItem, ListSection, Switch } from "relevo-ui";
import { Bell, Mail, MapPin } from "lucide-react";

export default function Demo() {
  return (
    <List variant="inset" aria-label="Ajustes" style={{ width: "min(480px, 100%)" }}>
      <ListSection title="Avisos">
        <ListItem icon={<Bell />} title="No celular" description="Pedidos novos e cancelamentos" action={<Switch aria-label="Avisos no celular" defaultChecked />} />
        <ListItem icon={<Mail />} title="Por e-mail" description="Resumo toda segunda-feira" action={<Switch aria-label="Avisos por e-mail" />} />
      </ListSection>
      <ListSection title="Conta">
        <ListItem icon={<MapPin />} title="Endereço" description="Rua das Acácias, 120, Recife" action={<Button size="sm">Alterar</Button>} />
      </ListSection>
    </List>
  );
}
