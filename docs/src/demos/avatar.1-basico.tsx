// Presença e grupo
import { Avatar, AvatarGroup } from "relevo-ui";

export default function Demo() {
  return (
    <>
      <Avatar name="Marina Duarte" size={64} status="online" />
      <Avatar name="Téo Nakamura" size={52} status="away" />
      <Avatar name="Iara Lopes" status="busy" />
      <AvatarGroup max={3}>
        <Avatar name="Bento Salles" />
        <Avatar name="Clara Pires" />
        <Avatar name="Davi Rocha" />
        <Avatar name="Elis Moura" />
        <Avatar name="Franco Reis" />
      </AvatarGroup>
    </>
  );
}
