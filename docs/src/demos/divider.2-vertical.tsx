// Vertical, entre itens de uma linha
import { Divider, Flex, Surface, Text } from "relevo-ui";

export default function Demo() {
  return (
    <Surface padding={5}>
      <Flex gap={5} align="center">
        {[["12", "aulas"], ["3", "pranchas"], ["28°", "na água"]].map(([n, t], i) => (
          <Flex key={t} gap={5} align="stretch">
            {i > 0 && <Divider orientation="vertical" variant={i === 2 ? "dashed" : "groove"} />}
            <div style={{ textAlign: "center" }}><Text as="strong" size="lg">{n}</Text><Text size="sm" tone="soft">{t}</Text></div>
          </Flex>
        ))}
      </Flex>
    </Surface>
  );
}
