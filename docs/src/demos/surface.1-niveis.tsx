// Cinco alturas
import { Surface } from "relevo-ui";

export default function Demo() {
  return (
    <>
      {([1, 2, 3, 4, 5] as const).map((level) => (
        <Surface key={level} level={level} style={{ width: 96, height: 96, display: "grid", placeItems: "center", fontWeight: 700 }}>
          {level}
        </Surface>
      ))}
    </>
  );
}
