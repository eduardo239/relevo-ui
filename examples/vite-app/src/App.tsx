import { useState } from "react";
import { Button, Card, CardHeader, Field, Input, Knob, Stack, useToast } from "relevo-ui";
import { Sparkles } from "lucide-react";

export default function App() {
  const [name, setName] = useState("");
  const { toast } = useToast();

  return (
    <Card level={3} style={{ maxWidth: 380, margin: "64px auto" }}>
      <CardHeader icon={<Sparkles />} title="Boas-vindas" description="Como podemos chamar você?" />
      <Stack align="center">
        <Knob aria-label="Volume" defaultValue={42} />
      </Stack>
      <Stack>
        <Field label="Nome">
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Button variant="primary" disabled={!name} onClick={() => toast({ title: `Olá, ${name}` })}>
          Continuar
        </Button>
      </Stack>
    </Card>
  );
}
