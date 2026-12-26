// Vertical, com o cartão inteiro clicável
import { useState } from "react";
import { Badge, IconButton, MediaCard, Text } from "relevo-ui";
import { Heart } from "lucide-react";
import chale from "./fotos/chale.svg";
import praia from "./fotos/praia.svg";

const places = [
  { id: 1, photo: chale, name: "Chalé do Mirante", region: "Serra da Mantiqueira", text: "Lareira, deque de frente para o vale e café da manhã na cesta.", price: "R$ 420", tag: "Novo" },
  { id: 2, photo: praia, name: "Casa Pé na Areia", region: "Litoral sul da Bahia", text: "Três quartos, rede na varanda e o mar a 40 passos.", price: "R$ 580" },
];

export default function Demo() {
  const [saved, setSaved] = useState([2]);
  const toggle = (id: number) => setSaved(saved.includes(id) ? saved.filter((s) => s !== id) : [...saved, id]);

  return (
    <>
      {places.map((p) => (
        <MediaCard
          key={p.id}
          href="#media-card"
          style={{ flex: "1 1 260px", maxWidth: 330, alignSelf: "stretch" }}
          media={<img src={p.photo} alt="" />}
          badge={p.tag && <Badge tone="primary">{p.tag}</Badge>}
          meta={p.region}
          title={p.name}
          description={p.text}
          footer={
            <>
              <Text as="span" size="sm" tone="soft"><Text as="strong" size="lg">{p.price}</Text> por noite</Text>
              <IconButton size="sm" aria-label={`Salvar ${p.name}`} pressed={saved.includes(p.id)} onClick={() => toggle(p.id)}><Heart /></IconButton>
            </>
          }
        />
      ))}
    </>
  );
}
