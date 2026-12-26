// Formulário com larguras diferentes
import { Button, Field, Flex, Grid, GridItem, Input, Select } from "relevo-ui";

const states = ["Bahia", "Minas Gerais", "Paraná", "São Paulo"].map((s) => ({ value: s, label: s }));

export default function Demo() {
  return (
    <Grid as="form" columns={{ base: 1, sm: 6 }} gap={5} onSubmit={(e) => e.preventDefault()}>
      <GridItem span={{ sm: 4 }}><Field label="Rua"><Input autoComplete="address-line1" /></Field></GridItem>
      <GridItem span={{ sm: 2 }}><Field label="Número"><Input inputMode="numeric" /></Field></GridItem>
      <GridItem span={{ sm: 3 }}><Field label="Cidade"><Input autoComplete="address-level2" /></Field></GridItem>
      <GridItem span={{ sm: 3 }}><Field label="Estado"><Select options={states} /></Field></GridItem>
      <GridItem span="full">
        <Flex justify="end" gap={3}>
          <Button variant="ghost">Cancelar</Button>
          <Button type="submit" variant="primary">Salvar endereço</Button>
        </Flex>
      </GridItem>
    </Grid>
  );
}
