// Resumo de avaliações
import { Card, Flex, FlexItem, Heading, Progress, Rating, Stack, Text } from "relevo-ui";

const votes = [
  { stars: 5, total: 74 },
  { stars: 4, total: 31 },
  { stars: 3, total: 12 },
  { stars: 2, total: 4 },
  { stars: 1, total: 7 },
];
const count = votes.reduce((sum, v) => sum + v.total, 0);
const average = votes.reduce((sum, v) => sum + v.stars * v.total, 0) / count;

export default function Demo() {
  return (
    <Card style={{ width: "min(520px, 100%)" }}>
      <Flex gap={7} align="center" wrap="wrap">
        <Stack gap={2} align="center">
          <Heading level={3} size="display">{average.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}</Heading>
          <Rating readOnly size="sm" aria-label="Média geral" value={average} />
          <Text size="sm" tone="soft">{count} avaliações</Text>
        </Stack>
        <FlexItem grow basis={240}>
          <Stack gap={2}>
            {votes.map((v) => (
              <Flex key={v.stars} align="center" gap={3}>
                <Text as="span" size="sm" style={{ width: 12, textAlign: "right" }}>{v.stars}</Text>
                <Progress aria-label={`${v.stars} estrelas`} value={(v.total / count) * 100} showValue />
              </Flex>
            ))}
          </Stack>
        </FlexItem>
      </Flex>
    </Card>
  );
}
