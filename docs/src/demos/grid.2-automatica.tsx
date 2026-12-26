// Quantas couberem
import { Card, CardHeader, Grid } from "relevo-ui";

const rooms = ["Sala", "Cozinha", "Quarto", "Escritório", "Varanda"];

export default function Demo() {
  return (
    <Grid minColumn={170} columns={4} gap={4}>
      {rooms.map((r, i) => (
        <Card key={r}><CardHeader title={r} description={`${i + 2} aparelhos`} /></Card>
      ))}
    </Grid>
  );
}
