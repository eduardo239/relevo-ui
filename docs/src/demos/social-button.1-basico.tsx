// Continuar com outra conta
import { Divider, Flex, SocialButton, Stack } from "relevo-ui";

// Sem a propriedade icon, aparecem as iniciais. Veja abaixo como usar o ícone oficial.
export default function Demo() {
  return (
    <Stack style={{ width: "min(340px, 100%)" }}>
      <SocialButton provider="google" />
      <SocialButton provider="apple" action="signin" />
      <SocialButton provider="github" action="signup" />
      <Divider label="ou só os ícones" />
      <Flex justify="center" gap={3}>
        <SocialButton provider="microsoft" iconOnly />
        <SocialButton provider="gitlab" iconOnly />
        <SocialButton provider="Minha empresa" iconOnly />
      </Flex>
    </Stack>
  );
}
