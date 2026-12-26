// Com limites
import { useState } from "react";
import { Field, NumberInput } from "relevo-ui";

export default function Demo() {
  const [guests, setGuests] = useState(2);
  return (
    <>
      <Field label="Pessoas" hint="De 1 a 8 por mesa">
        <NumberInput min={1} max={8} value={guests} onValueChange={setGuests} />
      </Field>
      <Field label="Temperatura" hint="Passos de 0,5 °C">
        <NumberInput min={16} max={30} step={0.5} defaultValue={22.5} />
      </Field>
    </>
  );
}
