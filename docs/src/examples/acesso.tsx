// Login e cadastro
import { useState, type FormEvent } from "react";
import { Alert, Button, Card, Checkbox, Divider, Field, Flex, Grid, Heading, Input, Link, OTPInput, RelevoProvider, SegmentedControl, Show, SocialButton, Stack, Surface, Text, useToast } from "relevo-ui";
import { ArrowLeft, CalendarCheck, CloudSun, Lock, Mail, User, Waves } from "lucide-react";

type Screen = "entrar" | "criar" | "esqueci" | "codigo" | "pronto";
const CODE = "482913"; // só para o exemplo; o código de verdade é conferido no servidor
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
const isEmail = (s: string) => /^\S+@\S+\.\S+$/.test(s);

function Access() {
  const { toast } = useToast();
  const [screen, setScreen] = useState<Screen>("entrar");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [code, setCode] = useState("");
  const [wrong, setWrong] = useState(false);
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const signUp = screen === "criar";

  const errors = {
    name: signUp && !name.trim() && "Digite o seu nome.",
    email: !isEmail(email) && "Digite um e-mail completo, como ana@exemplo.com.",
    password: screen !== "esqueci" && (signUp ? password.length < 8 && "Use pelo menos 8 caracteres." : !password && "Digite a sua senha."),
    terms: signUp && !terms && "Aceite os termos para criar a conta.",
  };

  function go(next: Screen) {
    setScreen(next);
    setTried(false);
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (Object.values(errors).some(Boolean)) return setTried(true);
    setBusy(true);
    await wait(900); // aqui entra a chamada ao seu servidor
    setBusy(false);
    if (screen === "esqueci") {
      toast({ title: "Link enviado", description: `Confira a caixa de entrada de ${email}.` });
      return go("entrar");
    }
    setCode("");
    go("codigo");
  }

  const social = (provider: string) => toast({ tone: "info", title: `Login com ${provider}`, description: "Neste exemplo, nada é enviado." });

  if (screen === "pronto") {
    return (
      <Stack gap={5}>
        <Alert tone="success" title="Você entrou">Sua conta {email} está pronta para usar.</Alert>
        <Button onClick={() => { setPassword(""); go("entrar"); }}>Sair</Button>
      </Stack>
    );
  }

  if (screen === "codigo") {
    return (
      <Stack gap={5}>
        <Link href="#exemplos" variant="subtle" startIcon={<ArrowLeft />} onClick={(e) => { e.preventDefault(); go("entrar"); }}>Voltar</Link>
        <div>
          <Heading level={3} size="lg">Confirme que é você</Heading>
          <Text tone="soft">Enviamos um código para {email}.</Text>
        </div>
        <Field label="Código de 6 números" hint="Neste exemplo, é 482 913." error={wrong && "Código incorreto. Tente de novo."}>
          <OTPInput
            length={6}
            groups={[3, 3]}
            value={code}
            onValueChange={(v) => { setCode(v); if (v) setWrong(false); }}
            onComplete={(v) => { if (v === CODE) go("pronto"); else { setWrong(true); setCode(""); } }}
          />
        </Field>
        <Text size="sm">Não chegou? <Link href="#exemplos" onClick={(e) => { e.preventDefault(); toast({ title: "Código reenviado" }); }}>Enviar de novo</Link></Text>
      </Stack>
    );
  }

  const forgot = screen === "esqueci";
  return (
    <Stack gap={5}>
      {forgot ? (
        <div>
          <Heading level={3} size="lg">Recuperar acesso</Heading>
          <Text tone="soft">Enviamos um link para você criar outra senha.</Text>
        </div>
      ) : (
        <>
          <SegmentedControl aria-label="Entrar ou criar conta" fullWidth value={screen} onValueChange={(v) => go(v as Screen)} options={[{ value: "entrar", label: "Entrar" }, { value: "criar", label: "Criar conta" }]} />
          <Grid columns={{ base: 1, sm: 3 }} gap={3}>
            {["Google", "Apple", "GitHub"].map((p) => <SocialButton key={p} provider={p.toLowerCase()} label={p} aria-label={`${signUp ? "Cadastrar" : "Entrar"} com ${p}`} onClick={() => social(p)} />)}
          </Grid>
          <Divider label="ou com e-mail" />
        </>
      )}

      <form onSubmit={submit} noValidate>
        <Stack gap={5}>
          {signUp && (
            <Field label="Nome" required error={tried && errors.name}>
              <Input autoComplete="name" startIcon={<User />} value={name} onChange={(e) => setName(e.target.value)} />
            </Field>
          )}
          <Field label="E-mail" required error={tried && errors.email}>
            <Input type="email" autoComplete="email" startIcon={<Mail />} value={email} onChange={(e) => setEmail(e.target.value)} />
          </Field>
          {!forgot && (
            <Field label="Senha" required error={tried && errors.password}>
              <Input type="password" autoComplete={signUp ? "new-password" : "current-password"} startIcon={<Lock />} strength={signUp} rules={signUp} value={password} onChange={(e) => setPassword(e.target.value)} />
            </Field>
          )}
          {signUp ? (
            <Stack gap={1}>
              <Checkbox label="Li e aceito os termos de uso" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
              {tried && errors.terms && <Text size="sm" tone="danger" role="alert">{errors.terms}</Text>}
            </Stack>
          ) : (
            <Flex justify="between" align="center" gap={3} wrap="wrap">
              {!forgot && <Checkbox label="Continuar conectado" defaultChecked />}
              <Link href="#exemplos" variant="standalone" onClick={(e) => { e.preventDefault(); go(forgot ? "entrar" : "esqueci"); }}>{forgot ? "Voltar para o login" : "Esqueci minha senha"}</Link>
            </Flex>
          )}
          <Button type="submit" variant="primary" size="lg" fullWidth loading={busy}>{forgot ? "Enviar link" : signUp ? "Criar conta" : "Entrar"}</Button>
        </Stack>
      </form>
    </Stack>
  );
}

const benefits = [
  { icon: <CalendarCheck />, text: "Marque e remarque aulas em dois toques" },
  { icon: <CloudSun />, text: "Veja a previsão do mar antes de sair de casa" },
  { icon: <Waves />, text: "Acompanhe a sua evolução a cada semana" },
];

export default function AccessPage() {
  return (
    <RelevoProvider theme="onix" page={false} style={{ background: "var(--rv-backdrop)", padding: "clamp(20px, 5vw, 56px) clamp(16px, 4vw, 40px)" }}>
      <Card level={4} style={{ maxWidth: 900, margin: "0 auto", padding: 14 }}>
        <Grid columns={{ base: 1, lg: "0.8fr 1fr" }} gap={{ base: 0, lg: 6 }}>
          <Show above="lg">
            <Surface variant="pressed" level={3} padding={8}>
              <Stack gap={6}>
                <Heading level={3} size="xl">Marola</Heading>
                <Text size="lg">A agenda da sua escola de surfe.</Text>
                {benefits.map((b) => (
                  <Flex key={b.text} gap={4} align="center">
                    <Surface level={2} radius="small" style={{ display: "grid", placeItems: "center", flex: "none", width: 44, height: 44 }}>{b.icon}</Surface>
                    <Text size="sm">{b.text}</Text>
                  </Flex>
                ))}
              </Stack>
            </Surface>
          </Show>
          <div style={{ padding: "clamp(8px, 3vw, 22px)" }}><Access /></div>
        </Grid>
      </Card>
    </RelevoProvider>
  );
}
