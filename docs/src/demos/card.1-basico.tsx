// Cartão completo
import { Badge, Button, Card, CardFooter, CardHeader, Text } from "relevo-ui";
import { CloudSun } from "lucide-react";

export default function Demo() {
  return (
    <Card style={{ width: "min(380px, 100%)" }}>
      <CardHeader icon={<CloudSun />} title="Previsão do fim de semana" description="Serra da Mantiqueira" action={<Badge tone="info">Beta</Badge>} />
      <Text>Manhãs claras e pancadas de chuva no fim da tarde de domingo.</Text>
      <CardFooter>
        <Button variant="ghost">Dispensar</Button>
        <Button variant="primary">Ver detalhes</Button>
      </CardFooter>
    </Card>
  );
}
