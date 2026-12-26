// Campo com atalhos
import { useState } from "react";
import { DateRangePicker, Field, type DateRange } from "relevo-ui";

const today = new Date();
const daysFromNow = (n: number) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + n);

const presets = [
  { label: "Últimos 7 dias", range: { start: daysFromNow(-6), end: today } },
  { label: "Últimos 30 dias", range: { start: daysFromNow(-29), end: today } },
  { label: "Este mês", range: { start: new Date(today.getFullYear(), today.getMonth(), 1), end: today } },
  { label: "Este ano", range: { start: new Date(today.getFullYear(), 0, 1), end: today } },
];

export default function Demo() {
  const [period, setPeriod] = useState<DateRange | null>(presets[0]!.range);
  return (
    <Field label="Período do relatório" hint="Até hoje" style={{ width: "min(320px, 100%)" }}>
      <DateRangePicker value={period} onValueChange={setPeriod} presets={presets} max={today} />
    </Field>
  );
}
