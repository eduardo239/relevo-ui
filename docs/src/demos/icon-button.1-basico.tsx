// Quadrado, redondo e com estado
import { useState } from "react";
import { IconButton } from "relevo-ui";
import { Heart, Pause, Play, Settings2, SkipBack, SkipForward } from "lucide-react";

export default function Demo() {
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState(true);

  return (
    <>
      <IconButton aria-label="Ajustes"><Settings2 /></IconButton>
      <IconButton aria-label="Favorita" pressed={liked} onClick={() => setLiked(!liked)}><Heart /></IconButton>
      <IconButton aria-label="Faixa anterior" round><SkipBack /></IconButton>
      <IconButton aria-label={playing ? "Pausar" : "Tocar"} round size="lg" variant="primary" onClick={() => setPlaying(!playing)}>
        {playing ? <Pause /> : <Play />}
      </IconButton>
      <IconButton aria-label="Próxima faixa" round><SkipForward /></IconButton>
    </>
  );
}
