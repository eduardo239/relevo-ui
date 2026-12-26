// Meia nota, corações, tamanhos e somente leitura
import { Rating, Stack } from "relevo-ui";

export default function Demo() {
  return (
    <Stack gap={5} align="center">
      <Rating aria-label="Nota do filme" size="lg" precision={0.5} defaultValue={3.5} showValue />
      <Rating aria-label="Quanto você gostou" variant="heart" defaultValue={3} />
      <Rating aria-label="Média do hotel" readOnly size="sm" value={4.3} showValue caption="128 avaliações" />
      <Rating aria-label="Nota do júri" variant="number" readOnly max={10} value={8.7} />
      <Rating aria-label="Avaliação encerrada" tone="primary" defaultValue={4} disabled />
    </Stack>
  );
}
