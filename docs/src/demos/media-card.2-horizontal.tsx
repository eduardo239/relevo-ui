// Horizontal
import { AvatarGroup, Avatar, Badge, Button, MediaCard } from "relevo-ui";
import ceramica from "./fotos/ceramica.svg";

export default function Demo() {
  return (
    <MediaCard
      orientation="horizontal"
      level={3}
      style={{ width: "min(640px, 100%)" }}
      media={<img src={ceramica} alt="Vaso de barro no torno, com peças prontas na prateleira" />}
      badge={<Badge tone="warning">Últimas vagas</Badge>}
      meta="Sábado, das 9h às 13h"
      title="Oficina de cerâmica para iniciantes"
      description="Você modela duas peças no torno e volta em duas semanas para buscar tudo queimado e esmaltado."
      footer={
        <>
          <AvatarGroup max={3} aria-label="5 pessoas inscritas">
            {["Marina Duarte", "Téo Nakamura", "Iara Lopes", "Bento Salles", "Clara Pires"].map((n) => <Avatar key={n} name={n} />)}
          </AvatarGroup>
          <Button variant="primary">Reservar vaga</Button>
        </>
      }
    />
  );
}
