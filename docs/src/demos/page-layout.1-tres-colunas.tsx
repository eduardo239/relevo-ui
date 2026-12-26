// Topo, três colunas e rodapé
import { Avatar, Badge, Card, CardHeader, Flex, Grid, Heading, PageLayout, Stack, StatCard, Text } from "relevo-ui";

export default function Demo() {
  return (
    <PageLayout
      fill={false} // só neste exemplo, para não ocupar a tela toda
      mainAs="div" // a documentação já tem um <main>
      padding={0}
      gap={5}
      sidebarWidth={170}
      asideWidth={200}
      header={<Flex justify="between" align="center"><Heading level={3} size="md">Ateliê Mandacaru</Heading><Avatar name="Iara Lopes" size={36} /></Flex>}
      sidebar={<Stack gap={3}>{["Painel", "Pedidos", "Clientes", "Estoque"].map((t, i) => <Text key={t} as="span" tone={i ? "soft" : "accent"}>{t}</Text>)}</Stack>}
      aside={<Stack gap={3}><Heading level={4} size="sm">Hoje</Heading><Badge tone="warning">3 entregas</Badge><Badge tone="info">1 visita às 15h</Badge></Stack>}
      footer={<Text size="sm" tone="soft">Aberto de terça a sábado</Text>}
    >
      <Grid minColumn={150} gap={4}>
        <StatCard label="Vendas do dia" value="R$ 1.940" />
        <StatCard label="Em produção" value="12 peças" />
      </Grid>
      <Card style={{ marginTop: 18 }}><CardHeader title="Fornada de sábado" description="24 peças, saída às 7h" /></Card>
    </PageLayout>
  );
}
