// Campo de data
import { useState } from "react";
import { DatePicker, Field } from "relevo-ui";

export default function Demo() {
  const [date, setDate] = useState<Date | null>(null);
  return (
    <Field label="Data da entrega" hint="A partir de hoje" style={{ width: 260 }}>
      <DatePicker value={date} onValueChange={setDate} min={new Date()} name="entrega" />
    </Field>
  );
}
