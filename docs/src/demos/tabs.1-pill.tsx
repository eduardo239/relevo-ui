// Em trilho
import { Tab, TabList, TabPanel, Tabs, Text } from "relevo-ui";

export default function Demo() {
  return (
    <Tabs defaultValue="geral" style={{ width: "100%" }}>
      <TabList aria-label="Seções da conta">
        <Tab value="geral">Visão geral</Tab>
        <Tab value="cobranca">Cobrança</Tab>
        <Tab value="equipe">Equipe</Tab>
      </TabList>
      <TabPanel value="geral"><Text>Sua conta está ativa desde março de 2024.</Text></TabPanel>
      <TabPanel value="cobranca"><Text>Próxima fatura em 5 de janeiro.</Text></TabPanel>
      <TabPanel value="equipe"><Text>4 de 10 convites usados.</Text></TabPanel>
    </Tabs>
  );
}
