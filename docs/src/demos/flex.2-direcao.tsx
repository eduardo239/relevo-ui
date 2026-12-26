// Coluna no celular, linha no computador
import { Avatar, Button, Flex, FlexItem, Surface, Text } from "relevo-ui";

export default function Demo() {
  return (
    <Surface padding={5}>
      <Flex direction={{ base: "column", sm: "row" }} align={{ base: "start", sm: "center" }} gap={4}>
        <Avatar name="Marina Duarte" size={56} status="online" />
        <FlexItem grow>
          <Text as="strong">Marina Duarte</Text>
          <Text size="sm" tone="soft">Responde em até 2 horas</Text>
        </FlexItem>
        <Flex gap={3}>
          <Button>Ver agenda</Button>
          <Button variant="primary">Enviar mensagem</Button>
        </Flex>
      </Flex>
    </Surface>
  );
}
