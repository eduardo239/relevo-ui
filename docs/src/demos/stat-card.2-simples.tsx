// Só o número, com conteúdo próprio
import { Progress, StatCard } from "relevo-ui";

const size = { flex: "1 1 200px", maxWidth: 280, alignSelf: "stretch" };

export default function Demo() {
  return (
    <>
      <StatCard style={size} label="Armazenamento" value="68 GB" hint="de 100 GB usados">
        <Progress aria-label="Armazenamento usado" value={68} />
      </StatCard>
      <StatCard style={size} label="Assinantes" value="312" change="0%" hint="estável no mês" />
      <StatCard style={size} label="Chamados em atraso" value="7" change="+2" trend="up" invert hint="desde ontem" />
    </>
  );
}
