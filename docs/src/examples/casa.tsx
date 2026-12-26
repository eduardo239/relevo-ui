// Casa conectada
import { useState } from "react";
import { Badge, Card, CardHeader, Dock, Heading, IconButton, Knob, RelevoProvider, Slider, Stack, Switch, Text } from "relevo-ui";
import { Lamp, House, LockKeyhole, Music2, Pause, Play, Settings2, SkipBack, SkipForward, Thermometer } from "lucide-react";

export default function SmartHome() {
  const [temp, setTemp] = useState(22.5);
  const [playing, setPlaying] = useState(true);
  const [position, setPosition] = useState(96);
  const time = `${Math.floor(position / 60)}:${String(position % 60).padStart(2, "0")}`;

  return (
    <RelevoProvider theme="nevoa" page={false} style={{ background: "var(--rv-backdrop)", padding: "28px 20px", display: "grid", gap: 24, justifyItems: "center" }}>
      <Stack direction="row" justify="space-between" style={{ width: "100%" }}>
        <div>
          <Heading level={3} size="lg">Sala de estar</Heading>
          <Text size="sm" tone="soft">3 aparelhos ligados</Text>
        </div>
        <IconButton aria-label="Ajustes da casa" round><Settings2 /></IconButton>
      </Stack>

      <div style={{ display: "grid", gap: 20, width: "100%", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))" }}>
        <Card level={3} style={{ alignItems: "center" }}>
          <CardHeader icon={<Thermometer />} title="Climatização" description="Resfriando" style={{ width: "100%" }} />
          <Knob aria-label="Temperatura" min={16} max={30} step={0.5} value={temp} onValueChange={setTemp} size={200}>
            {temp.toLocaleString("pt-BR", { minimumFractionDigits: 1 })}°
            <small>alvo</small>
          </Knob>
        </Card>

        <Card level={3}>
          <CardHeader icon={<Lamp />} title="Iluminação" action={<Badge tone="success" dot>Ligada</Badge>} />
          <Switch side="end" label="Luminária" defaultChecked />
          <Switch side="end" label="Teto" />
          <Switch side="end" label="Fita da estante" defaultChecked />
          <Slider aria-label="Intensidade" defaultValue={70} showValue format={(v) => `${v}%`} />
        </Card>

        <Card level={3}>
          <CardHeader icon={<Music2 />} title="Tarde de chuva" description="Sons do ambiente" />
          <Slider aria-label="Posição da faixa" max={240} value={position} onValueChange={setPosition} showValue format={() => time} />
          <Stack direction="row" justify="center">
            <IconButton aria-label="Faixa anterior" round onClick={() => setPosition(0)}><SkipBack /></IconButton>
            <IconButton aria-label={playing ? "Pausar" : "Tocar"} round size="lg" variant="primary" onClick={() => setPlaying(!playing)}>
              {playing ? <Pause /> : <Play />}
            </IconButton>
            <IconButton aria-label="Próxima faixa" round onClick={() => setPosition(0)}><SkipForward /></IconButton>
          </Stack>
        </Card>
      </div>

      <Dock
        aria-label="Navegação do aplicativo"
        items={[
          { value: "casa", label: "Casa", icon: <House /> },
          { value: "luzes", label: "Luzes", icon: <Lamp /> },
          { value: "musica", label: "Música", icon: <Music2 /> },
          { value: "portas", label: "Portas", icon: <LockKeyhole />, badge: 1 },
        ]}
      />
    </RelevoProvider>
  );
}
