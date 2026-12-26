// Relevo, plano e escavado
import { Surface } from "relevo-ui";

const box = { width: 150, height: 96, display: "grid", placeItems: "center" };

export default function Demo() {
  return (
    <>
      <Surface variant="raised" style={box}>raised</Surface>
      <Surface variant="flat" style={box}>flat</Surface>
      <Surface variant="pressed" style={box}>pressed</Surface>
      <Surface variant="pressed" level={4} style={box}>pressed, 4</Surface>
    </>
  );
}
