// Colunas por faixa de tela, com destaque
import { Grid, GridItem, StatCard } from "relevo-ui";

export default function Demo() {
  return (
    <Grid columns={{ base: 1, sm: 2, lg: 3 }} gap={5}>
      <GridItem span={{ base: 1, sm: 2 }}>
        <StatCard label="Receita do mês" value="R$ 48.200" change="+12,4%" trend="up" hint="contra novembro" style={{ height: "100%" }} />
      </GridItem>
      <StatCard label="Pedidos" value="1.284" change="−3,1%" trend="down" />
      <StatCard label="Ticket médio" value="R$ 37,54" change="+1,8%" trend="up" />
      <StatCard label="Devoluções" value="21" change="−6" trend="down" invert />
      <StatCard label="Novos clientes" value="196" change="+34" trend="up" />
    </Grid>
  );
}
