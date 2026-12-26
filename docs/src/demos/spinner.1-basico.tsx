// Indicador e molde
import { Card, Skeleton, Spinner, Stack } from "relevo-ui";

export default function Demo() {
  return (
    <>
      <Spinner size={36} />
      <Card style={{ width: "min(320px, 100%)" }} role="region" aria-busy="true" aria-label="Carregando perfil">
        <Stack direction="row">
          <Skeleton circle width={48} />
          <Stack gap={2} style={{ flex: 1 }}>
            <Skeleton width="70%" />
            <Skeleton width="45%" height={12} />
          </Stack>
        </Stack>
        <Skeleton height={64} />
      </Card>
    </>
  );
}
