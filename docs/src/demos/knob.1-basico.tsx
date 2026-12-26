// Volume e temperatura
import { Knob } from "relevo-ui";

export default function Demo() {
  return (
    <>
      <Knob aria-label="Volume" defaultValue={42} size={150} />
      <Knob aria-label="Temperatura" min={16} max={30} step={0.5} defaultValue={22.5} size={210} format={(v) => `${v.toLocaleString("pt-BR")}°`} />
    </>
  );
}
