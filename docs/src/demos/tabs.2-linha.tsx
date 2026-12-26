// Em linha
import { Badge, Tab, TabList, TabPanel, Tabs, Text } from "relevo-ui";

export default function Demo() {
  return (
    <Tabs variant="line" defaultValue="abertos" style={{ width: "100%" }}>
      <TabList aria-label="Chamados">
        <Tab value="abertos">Abertos <Badge tone="primary">3</Badge></Tab>
        <Tab value="espera">Em espera</Tab>
        <Tab value="fechados">Fechados</Tab>
      </TabList>
      <TabPanel value="abertos"><Text>3 chamados aguardam a sua resposta.</Text></TabPanel>
      <TabPanel value="espera"><Text>Nenhum chamado em espera.</Text></TabPanel>
      <TabPanel value="fechados"><Text>128 chamados fechados neste ano.</Text></TabPanel>
    </Tabs>
  );
}
