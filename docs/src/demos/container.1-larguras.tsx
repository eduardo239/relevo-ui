// Larguras e margens
import { Container, Stack, Surface } from "relevo-ui";

export default function Demo() {
  return (
    <Stack style={{ width: "100%" }}>
      {([280, 420, "sm", "full"] as const).map((size) => (
        <Container key={size} size={size} gutter={0}>
          <Surface level={1} padding={3} radius="small" style={{ textAlign: "center" }}>size={typeof size === "number" ? `{${size}}` : `"${size}"`}</Surface>
        </Container>
      ))}
    </Stack>
  );
}
