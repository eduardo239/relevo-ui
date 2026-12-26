// Barra, anel e contínuo
import { Progress, ProgressRing, Stack } from "relevo-ui";

export default function Demo() {
  return (
    <>
      <Stack gap={5} style={{ width: "min(320px, 100%)" }}>
        <Progress aria-label="Envio do vídeo" value={72} showValue />
        <Progress aria-label="Preparando a prévia" />
      </Stack>
      <ProgressRing aria-label="Meta de passos" value={68} />
    </>
  );
}
