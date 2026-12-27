// Texto com marcadores
import { Grid, List, ListItem } from "relevo-ui";

export default function Demo() {
  return (
    <Grid columns={{ base: 1, md: 3 }} gap={7} style={{ width: "100%" }}>
      <List variant="plain" marker="number" aria-label="Como receber">
        <ListItem title="Confirme o endereço" description="Confira também o complemento." />
        <ListItem title="Escolha o horário" description="Das 8h às 20h, em dias úteis." />
        <ListItem title="Acompanhe a entrega" description="O mapa abre quando o pedido sair." />
      </List>
      <List variant="plain" marker="check" aria-label="O plano inclui">
        <ListItem>Projetos sem limite</ListItem>
        <ListItem>Até 10 pessoas na equipe</ListItem>
        <ListItem>Histórico de 90 dias, com cópia de segurança</ListItem>
      </List>
      <List variant="plain" marker="dot" aria-label="Leve na visita">
        <ListItem>Documento com foto</ListItem>
        <ListItem>Comprovante de renda dos últimos três meses</ListItem>
        <ListItem>Caneta</ListItem>
      </List>
    </Grid>
  );
}
