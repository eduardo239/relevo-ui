// Com minigráfico
import { StatCard } from "relevo-ui";
import { Clock, ShoppingBag, Wallet } from "lucide-react";

const months = ["jul", "ago", "set", "out", "nov", "dez"];
const series = (values: number[]) => values.map((value, i) => ({ label: months[i]!, value }));
const money = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const size = { flex: "1 1 220px", maxWidth: 320 };

export default function Demo() {
  return (
    <>
      <StatCard style={size} label="Receita" icon={<Wallet />} value="R$ 48.200" change="+12,4%" trend="up" hint="contra novembro" data={series([31400, 35100, 33800, 39600, 42900, 48200])} format={money} />
      <StatCard style={size} label="Pedidos" icon={<ShoppingBag />} value="1.284" change="−3,1%" trend="down" hint="contra novembro" data={series([1102, 1190, 1248, 1301, 1325, 1284])} format={(v) => v.toLocaleString("pt-BR")} />
      <StatCard style={size} label="Tempo de entrega" icon={<Clock />} value="2,1 dias" change="−19,2%" trend="down" invert hint="contra novembro" data={series([3.4, 3.2, 3.3, 2.9, 2.6, 2.1])} format={(v) => `${v.toLocaleString("pt-BR")} dias`} />
    </>
  );
}
