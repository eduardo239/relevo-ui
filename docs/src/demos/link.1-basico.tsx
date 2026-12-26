// No texto, sozinho e discreto
import { Link, Stack, Text } from "relevo-ui";
import { ArrowRight, Download } from "lucide-react";

export default function Demo() {
  return (
    <Stack gap={5} align="start" style={{ maxWidth: 440 }}>
      <Text>
        Ao continuar, você aceita os <Link href="#link">termos de uso</Link>. O guia completo fica no <Link href="https://developer.mozilla.org/pt-BR/" external>MDN</Link>.
      </Text>
      <Link href="#link" variant="standalone" endIcon={<ArrowRight />}>Ver todos os planos</Link>
      <Link href="#link" variant="standalone" startIcon={<Download />}>Baixar contrato</Link>
      <Link href="#link" variant="subtle">Esqueci minha senha</Link>
    </Stack>
  );
}
