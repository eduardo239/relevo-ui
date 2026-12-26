// Calendário aberto na página
import { useState } from "react";
import { RangeCalendar, Surface, type DateRange } from "relevo-ui";

const today = new Date();
const daysFromNow = (n: number) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + n);

export default function Demo() {
  const [stay, setStay] = useState<DateRange | null>({ start: daysFromNow(3), end: daysFromNow(12) });
  return (
    <Surface padding={5} level={3} style={{ maxWidth: "100%" }}>
      <RangeCalendar value={stay} onValueChange={setStay} min={today} />
    </Surface>
  );
}
