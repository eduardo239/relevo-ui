// Navegação de aplicativo
import { Dock } from "relevo-ui";
import { Bell, House, Search, User } from "lucide-react";

export default function Demo() {
  return (
    <>
      <Dock
        aria-label="Navegação principal"
        showLabels
        items={[
          { value: "inicio", label: "Início", icon: <House /> },
          { value: "busca", label: "Busca", icon: <Search /> },
          { value: "avisos", label: "Avisos", icon: <Bell />, badge: 3 },
          { value: "perfil", label: "Perfil", icon: <User /> },
        ]}
      />
    </>
  );
}
